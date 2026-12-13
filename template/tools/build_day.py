#!/usr/bin/env python3
"""EduFlash : prépare les données Remotion d'un jour.
Usage : python3 build_day.py <jour_dir> <clean_dir> <template_public_dir>
Entrées : jour_dir/video.json, jour_dir/narration.json, clean_dir/<part>.wav + <part>.timings.json
Sorties : public/day/<part>-h.json|wav, <part>-v.json|wav  (h = 16:9 complet, v = 9:16 ≤ 90 s)
Chaque élément animé reçoit un temps absolu calé sur le DÉBUT d'une phrase ou d'un mot (horodatages Whisper).
"""
import json, sys, os, re, unicodedata, math
import numpy as np, soundfile as sf

jour, clean, pub = sys.argv[1:4]
os.makedirs(os.path.join(pub, 'day'), exist_ok=True)
video = json.load(open(os.path.join(jour, 'video.json')))
narr = json.load(open(os.path.join(jour, 'narration.json')))
FPS = 30
TAIL = 0.25  # fin de vidéo (< 0,5 s de silence, fondu 60 ms inclus)
GAP = 0.12

def norm(w):
    w = unicodedata.normalize('NFD', w.lower())
    w = ''.join(c for c in w if unicodedata.category(c) != 'Mn')
    return re.sub(r"[^a-z0-9]", '', w)

def make_resolver(sentences):
    by = {s['id']: s for s in sentences}
    def res(cue, default=None):
        if cue is None:
            return default
        parts = cue.split(':')
        s = by.get(parts[0])
        if s is None:
            return default  # phrase absente (version verticale)
        if len(parts) == 1:
            return s['start']
        key = parts[1]
        if key.isdigit():
            return s['words'][int(key)]['s']
        occ = int(parts[2]) if len(parts) > 2 else 1
        k = norm(key)
        n = 0
        for w in s['words']:
            cands = [norm(w['w']), norm(re.split(r"['’]", w['w'])[-1])]
            if any(c.startswith(k) for c in cands):
                n += 1
                if n == occ:
                    return w['s']
        raise SystemExit(f'Repère introuvable : {cue}')
    return res

def points(fn, a, b, n=240):
    pts = []
    for i in range(n + 1):
        x = a + (b - a) * i / n
        y = eval(fn, {'math': math, '__builtins__': {}}, {'x': x})
        pts.append([round(x, 4), round(y, 4)])
    return pts

def envelope(y, sr, dur):
    nf = int(math.ceil(dur * FPS))
    env = []
    hop = sr / FPS
    for i in range(nf):
        a, b = int(i * hop), int((i + 1) * hop)
        seg = y[a:b]
        env.append(float(np.sqrt((seg ** 2).mean())) if len(seg) else 0.0)
    m = max(env) or 1
    return [round(min(1, v / m * 1.4), 3) for v in env]

def build(part, fmt):
    tim = json.load(open(os.path.join(clean, part + '.timings.json')))
    y, sr = sf.read(os.path.join(clean, part + '.wav'))
    spec = video[part]
    sents = tim['sentences']
    if fmt == 'v':
        keep = spec['vertical']
        chunks, new, t = [], [], 0.0
        for s in sents:
            if s['id'] not in keep:
                continue
            a, b = int(s['start'] * sr), int(s['end'] * sr)
            seg = y[a:b]
            off = t - s['start']
            ns = dict(s, start=round(t, 3), end=round(t + len(seg) / sr, 3),
                      words=[{'w': w['w'], 's': round(w['s'] + off, 3), 'e': round(w['e'] + off, 3)} for w in s['words']])
            new.append(ns)
            chunks += [seg, np.zeros(int(GAP * sr))]
            t += len(seg) / sr + GAP
        y = np.concatenate(chunks[:-1])
        sents = new
    speech_end = sents[-1]['end']
    dur = speech_end + TAIL
    y = np.concatenate([y, np.zeros(int((dur - len(y) / sr) * sr) + 1)])
    sf.write(os.path.join(pub, 'day', f'{part}-{fmt}.wav'), y, sr)
    res = make_resolver(sents)
    present = {s['id'] for s in sents}
    scenes = []
    for sc in spec['scenes']:
        sc_sents = [s for s in sents if s['scene'] == sc['id']]
        if not sc_sents:
            continue
        st = sc_sents[0]['start'] if not scenes else sc_sents[0]['start'] - 0.06
        out = json.loads(json.dumps(sc))
        out['start'] = round(max(0, st), 3)
        def fix(obj):
            if isinstance(obj, dict):
                for k, v in list(obj.items()):
                    if k in ('at', 'fillAt', 'subscribeAt') and isinstance(v, str):
                        tt = res(v, None)
                        # phrase absente (version 9:16) : l'élément n'est pas affiché (jamais d'élément sans sa narration)
                        obj[k] = round(tt, 3) if tt is not None else (out['start'] if k == 'at' and obj is out else 1e6)
                    elif isinstance(v, (dict, list)):
                        fix(v)
            elif isinstance(obj, list):
                for v in obj:
                    fix(v)
        fix(out)
        if sc['type'] == 'graph':
            vw = sc['view']
            for c in out['curves']:
                c['pts'] = points(c['fn'], c.get('from', vw['xmin']), c.get('to', vw['xmax']))
            for p in out.get('points', []):
                if 'y' not in p:
                    p['y'] = round(eval(p['fn'], {'__builtins__': {}}, {'x': p['x']}), 4)
        scenes.append(out)
    for i, sc in enumerate(scenes):
        sc['end'] = scenes[i + 1]['start'] if i + 1 < len(scenes) else dur
    # parties (barre de progression)
    parts = []
    for p in spec['parts']:
        ss = [s for s in scenes if s['id'] in p['scenes']]
        if ss:
            parts.append({'label': p['label'], 'start': ss[0]['start'], 'end': ss[-1]['end']})
    data = {
        'format': fmt, 'part': part, 'fps': FPS,
        'width': 1920 if fmt == 'h' else 1080, 'height': 1080 if fmt == 'h' else 1920,
        'duration': round(dur, 3), 'frames': int(math.ceil(dur * FPS)),
        'audio': f'day/{part}-{fmt}.wav', 'kicker': video.get('kicker', ''),
        'parts': parts, 'scenes': scenes,
        'sentences': [{'id': s['id'], 'start': s['start'], 'end': s['end'], 'words': s['words']} for s in sents],
        'env': envelope(y, sr, dur),
    }
    json.dump(data, open(os.path.join(pub, 'day', f'{part}-{fmt}.json'), 'w'), ensure_ascii=False)
    print(part, fmt, 'durée', round(dur, 2), 's,', len(scenes), 'scènes')
    return data

summary = {}
for part in ('cours', 'exercice'):
    for fmt in ('h', 'v'):
        d = build(part, fmt)
        summary[f'{part}-{fmt}'] = {'duration': d['duration'],
                                    'chapters': [{'label': p['label'], 'start': p['start']} for p in d['parts']]}
json.dump(summary, open(os.path.join(jour, 'build_summary.json'), 'w'), ensure_ascii=False, indent=1)
