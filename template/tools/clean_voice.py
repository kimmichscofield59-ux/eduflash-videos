#!/usr/bin/env python3
"""EduFlash : nettoyage de la voix off.
Usage : python3 clean_voice.py narration.json raw_dir out_dir
Pour chaque partie (cours, exercice) :
 1. passe-haut 70 Hz + réduction de bruit (ffmpeg afftdn)
 2. Whisper mot à mot, alignement avec le texte prévu -> coupe avant le 1er mot / après le dernier
    (fin prolongée jusqu'à extinction réelle de l'énergie : jamais de fin coupée net)
 3. silences > 0,16 s ramenés à 0,08 s
 4. normalisation du volume, fondus 10 ms / 60 ms
 5. 0,12 s entre phrases -> <partie>.wav + <partie>.timings.json (horodatages par phrase et par mot)
"""
import json, sys, os, subprocess, re, unicodedata, difflib
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel

SR = 44100
narr, raw, out = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
data = json.load(open(narr))
model = WhisperModel('medium', device='cpu', compute_type='int8')

def norm(w):
    w = unicodedata.normalize('NFD', w.lower())
    w = ''.join(c for c in w if unicodedata.category(c) != 'Mn')
    return re.sub(r"[^a-z0-9]", '', w)

def words_of(text):
    return [w for w in re.split(r"[\s]+", text) if norm(w)]

def transcribe(path, prompt):
    from scipy.signal import resample_poly
    a, sr = sf.read(path)
    a = resample_poly(a, 160, 441).astype(np.float32)
    segs, _ = model.transcribe(a, language='fr', word_timestamps=True, beam_size=5)
    ws = []
    for s in segs:
        for w in s.words:
            if norm(w.word):
                ws.append({'w': w.word.strip(), 'n': norm(w.word), 's': w.start, 'e': w.end, 'p': w.probability})
    return ws

def rms_frames(x, hop):
    n = len(x) // hop
    f = x[:n * hop].reshape(n, hop)
    return np.sqrt((f ** 2).mean(axis=1) + 1e-12)

def align(expected, got):
    """Renvoie pour chaque mot prévu (start,end) estimés, et les mots insérés."""
    en = [norm(w) for w in expected]
    gn = [g['n'] for g in got]
    sm = difflib.SequenceMatcher(None, en, gn, autojunk=False)
    times = [None] * len(en)
    inserted = []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal':
            for k in range(i2 - i1):
                times[i1 + k] = (got[j1 + k]['s'], got[j1 + k]['e'])
        elif tag == 'replace':
            # mots prévus mal transcrits : on répartit l'intervalle (jamais supprimés)
            s, e = got[j1]['s'], got[j2 - 1]['e']
            n = i2 - i1
            for k in range(n):
                times[i1 + k] = (s + (e - s) * k / n, s + (e - s) * (k + 1) / n)
        elif tag == 'insert':
            for g in got[j1:j2]:
                inserted.append(g)
    # interpolation des trous (mots supprimés par whisper)
    for i in range(len(times)):
        if times[i] is None:
            prev = next((times[j][1] for j in range(i - 1, -1, -1) if times[j]), 0.0)
            nxt = next((times[j][0] for j in range(i + 1, len(times)) if times[j]), prev + 0.25)
            times[i] = (prev, max(prev + 0.05, nxt))
    return times, inserted

def process_sentence(sid, text):
    src = os.path.join(raw, sid + '.mp3')
    filt = os.path.join(out, sid + '.f.wav')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-af',
                    'highpass=f=70,afftdn=nf=-25', '-ac', '1', '-ar', str(SR), filt], check=True)
    x, _ = sf.read(filt)
    exp = words_of(text)
    got = transcribe(filt, text)
    times, inserted = align(exp, got)
    report = {'id': sid, 'whisper': ' '.join(g['w'] for g in got), 'inserted': [g['w'] for g in inserted]}
    hop = int(0.01 * SR)
    r = rms_frames(x, hop)
    thr = max(r.max() * 0.02, 1e-4)  # ~ -34 dB sous le pic
    # début : un peu avant le premier mot prévu, recalé sur l'énergie
    st = max(0.0, times[0][0] - 0.06)
    # fin : après le dernier mot prévu, prolongée tant qu'il reste de l'énergie (max +0,5 s)
    en = times[-1][1]
    fi = int(en / 0.01)
    lim = min(len(r), fi + 50)
    while fi < lim and r[fi] > thr:
        fi += 1
    en = min(len(x) / SR, fi * 0.01 + 0.04)
    # suppression des mots ajoutés au milieu (seulement s'ils sont nettement hors du texte)
    cuts = []
    for g in inserted:
        if st < g['s'] and g['e'] < en and g['p'] > 0.6 and len(g['n']) > 2:
            cuts.append((g['s'], g['e']))
    report['cut_inserted'] = cuts
    # construction du masque de conservation (temps original)
    keep = np.zeros(len(x), bool)
    keep[int(st * SR):int(en * SR)] = True
    for a, b in cuts:
        keep[int(a * SR):int(b * SR)] = False
    # compression des silences internes > 0,16 s -> 0,08 s
    rr = rms_frames(x, hop)
    sil = rr < thr * 1.5
    i = int(st / 0.01)
    endf = int(en / 0.01)
    while i < endf:
        if sil[i]:
            j = i
            while j < endf and sil[j]:
                j += 1
            dur = (j - i) * 0.01
            if dur > 0.16:
                rm = dur - 0.08
                a = (i * 0.01) + 0.04
                keep[int(a * SR):int((a + rm) * SR)] = False
            i = j
        else:
            i += 1
    # carte temps original -> temps nettoyé
    cum = np.cumsum(keep)
    def mapt(t):
        k = min(len(cum) - 1, max(0, int(t * SR)))
        return float(cum[k]) / SR
    y = x[keep]
    # normalisation crête/RMS simple (loudnorm global ensuite)
    y = y / (np.abs(y).max() + 1e-9) * 0.89
    nin, nout = int(0.010 * SR), int(0.060 * SR)
    y[:nin] *= np.linspace(0, 1, nin)
    y[-nout:] *= np.linspace(1, 0, nout)
    wt = [{'w': w, 's': round(mapt(a), 3), 'e': round(mapt(b), 3)} for w, (a, b) in zip(exp, times)]
    # vérification : silences résiduels
    r2 = rms_frames(y, hop)
    s2 = r2 < thr * 1.5
    longest = 0; c = 0
    for v in s2:
        c = c + 1 if v else 0
        longest = max(longest, c)
    report['longest_silence'] = round(longest * 0.01, 2)
    report['dur'] = round(len(y) / SR, 2)
    # fin coupée net ? énergie des 30 dernières ms avant fondu
    tail = r[min(len(r) - 1, int(en / 0.01) - 1)]
    report['tail_energy_ratio'] = round(float(tail / r.max()), 3)
    os.remove(filt)
    return y, wt, report

GAP = np.zeros(int(0.12 * SR))
reports = []
for part in ('cours', 'exercice'):
    chunks, timings, t = [], [], 0.0
    for s in data[part]:
        y, wt, rep = process_sentence(s['id'], s['text'])
        reports.append(rep)
        print(json.dumps(rep, ensure_ascii=False), flush=True)
        timings.append({'id': s['id'], 'scene': s['scene'], 'text': s['text'], 'start': round(t, 3),
                        'end': round(t + len(y) / SR, 3),
                        'words': [{'w': w['w'], 's': round(t + w['s'], 3), 'e': round(t + w['e'], 3)} for w in wt]})
        chunks += [y, GAP]
        t += len(y) / SR + len(GAP) / SR
    full = np.concatenate(chunks[:-1])
    tmp = os.path.join(out, part + '.tmp.wav')
    sf.write(tmp, full, SR)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tmp, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=7',
                    '-ar', str(SR), '-ac', '1', os.path.join(out, part + '.wav')], check=True)
    os.remove(tmp)
    json.dump({'duration': round(len(full) / SR, 3), 'sentences': timings},
              open(os.path.join(out, part + '.timings.json'), 'w'), ensure_ascii=False, indent=1)
json.dump(reports, open(os.path.join(out, 'report.json'), 'w'), ensure_ascii=False, indent=1)
