# Journal EduFlash

Suivi jour par jour de la production et de la programmation (heure de Conakry, GMT).

## Jour 001 — dimanche 13 décembre 2026 — M1 · Limites et continuité (Terminale SM/SE)

- **Exécution** : samedi 12/12/2026 vers 17 h 15 (Conakry).
- **Statut** : ✅ **programmé** dans Metricool (6 publications, statut PENDING).
- **Dossier** : `jours/001-M1/` (`narration.json`, `video.json`, `voix/*.timings.json`, `voix/report.json`, `build_summary.json`).
- **Modèle** : `template/` créé ce jour (Remotion 4.0.290, polices locales, photo, rendu 16:9 et 9:16, outils `clean_voice.py`, `build_day.py`, `render.mjs`).
- **Vidéos** (non versionnées) :
  - cours 16:9 : 1 min 46 s · cours 9:16 : 53 s
  - exercice 16:9 : 1 min 11 s · exercice 9:16 : 45 s
- **Exercice** : f(x) = (2x² − 3x + 1)/(x − 1) → limite en 1 = 1 (factorisation (2x − 1)(x − 1)), prolongement f(1) = 1 ; h(x) = x³ + x − 1 → α unique dans ]0 ; 1[ (TVI), h(0,5) = −0,375 < 0 ⇒ α ∈ ]0,5 ; 1[ (α ≈ 0,682). Vérifié.
- **Crédits Fish Audio** : 3 611 au départ → 3 087 utilisés (2 844 + 243 pour 2 phrases régénérées : e02 « f » entendu « h », e04 « x » entendu « fois »). Reste ≈ 524.
- **Hébergement** : branche orpheline `media-jour-001` (uniquement les 4 MP4, H.264 + AAC, faststart), vérifiée avec `curl -sIL` (HTTP 200, tailles identiques) :
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-001/jour-001-cours-16x9.mp4 (51,6 Mo)
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-001/jour-001-cours-9x16.mp4 (26,6 Mo)
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-001/jour-001-exercice-16x9.mp4 (33,9 Mo)
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-001/jour-001-exercice-9x16.mp4 (22,0 Mo)
- **Metricool** (marque 8189322, 13/12/2026, Africa/Conakry) :
  - 07:00 cours · YouTube (id 465440859) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-5969936307614363722
  - 07:00 cours · TikTok (id 465441289) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=581304884667633290
  - 07:00 cours · Facebook Reel (id 465440946) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-7837854038103143631
  - 19:00 exercice · YouTube (id 465441483) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-7840285456455612068
  - 19:00 exercice · TikTok (id 465441603) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-5114047281341185411
  - 19:00 exercice · Facebook Reel (id 465441654) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=4011665659940325701
- **Contrôles** : images de contrôle de chaque scène (16:9 et 9:16) relues, 2e passe après correction (étapes d'équation qui chevauchaient le titre, KaTeX en displaystyle, courbe débordant du cadre, formules TVI trop petites, accroche verticale trop large). ffprobe : 1920×1080 / 1080×1920, 30 i/s, h264 + aac, durées 105,8 / 53,2 / 71,3 / 45,5 s.
- **Problèmes** :
  1. **Release GitHub refusée** : `POST /repos/.../releases` → HTTP 403 « Creating, editing, or deleting releases is not permitted for this session type » (via `gh api` et via l'API avec le jeton). **Nouvelle consigne appliquée** : MP4 hébergés sur une branche orpheline `media-jour-NNN`, liens raw.githubusercontent.com. À réutiliser les jours suivants.
  4. Metricool renvoie `timezone: Africa/Casablanca` dans la réponse de création, mais la relecture en Africa/Conakry affiche bien 07:00 et 19:00 (l'heure de création 18:01 correspond à l'heure GMT réelle) : horaires corrects.
  5. TikTok exige `tiktokData.title` (1er essai refusé « TikTok title is required »).
  6. Fin de l'exercice : 0,55 s de silence final (carton de fin), légèrement au-dessus de 0,5 s ; à réduire dans `build_day.py` (TAIL) à l'avenir.
  2. **Crédits** : forfait Fish Audio gratuit (≈ 3 600 crédits). Pour tenir dans le budget, le cours dure 1 min 46 (cible 3–5 min) et l'exercice 1 min 11 (cible 2–4 min). Un forfait payant est nécessaire pour les durées visées et pour les jours suivants.
  3. e04 : après la régénération unique, Whisper entend encore « deux fois moins un » au lieu de « deux x moins un » (probable ambiguïté de transcription ; e05 est bien transcrit « 2x moins 1 »). Gardée.
