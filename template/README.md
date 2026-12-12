# Modèle vidéo EduFlash (Remotion)

Identité visuelle commune à toutes les vidéos : fond bleu nuit animé, jaune/cyan/rose, polices locales Poppins + Inter (`public/fonts`), photo `public/prof.jpg` en cercle en bas à gauche avec anneaux pilotés par l'enveloppe de la voix, sous-titres karaoké, barre de progression par partie, logo ⚡EduFlash.

## Chaîne de production d'un jour
1. `jours/NNN-code/narration.json` : phrases lues (maths écrites en toutes lettres), une par appel Fish Audio (≤ 500 octets), voix Adam `7702ee8c18f84b20904200ba426e2e56`, modèle `s3-pro`, langue `fr`.
2. MP3 téléchargés dans `raw/<id>.mp3`, puis `python3 tools/clean_voice.py narration.json raw clean`
   (passe-haut 70 Hz + débruitage, Whisper *medium* mot à mot, coupe avant/après le texte prévu, silences > 0,16 s → 0,08 s, 0,12 s entre phrases, loudnorm, fondus 10/60 ms).
3. `jours/NNN-code/video.json` : scènes (`hook`, `title`, `cards`, `steps`, `statement`, `graph`, `outro`). Chaque élément a un repère `at` :
   `"c07"` (début de phrase), `"c07:quotient"` (1er mot commençant par…), `"c13:f:2"` (2e occurrence), `"c07:3"` (index du mot).
   `vertical` = liste des phrases gardées pour la version 9:16 (≤ 90 s).
4. `python3 tools/build_day.py ../jours/NNN-code <clean> public` → `public/day/{cours,exercice}-{h,v}.json|wav` + `build_summary.json` (chapitres).
5. `node tools/render.mjs stills` (images de contrôle dans `out/stills`) puis `node tools/render.mjs video` → `out/*.mp4`.
   Navigateur : `/opt/pw-browsers/chromium_headless_shell` (ne jamais lancer `playwright install`).

Prérequis : `npm install` dans `template/`, `pip install faster-whisper soundfile scipy`.
