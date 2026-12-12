# Journal EduFlash

Suivi jour par jour de la production et de la programmation (heure de Conakry, GMT).

## Jour 001 — dimanche 13 décembre 2026 — M1 · Limites et continuité (Terminale SM/SE)

- **Exécution** : samedi 12/12/2026 vers 17 h 15 (Conakry).
- **Statut** : vidéos produites, **NON PROGRAMMÉES** (pas de lien public, voir « Problèmes »).
- **Dossier** : `jours/001-M1/` (`narration.json`, `video.json`, `voix/*.timings.json`, `voix/report.json`, `build_summary.json`).
- **Modèle** : `template/` créé ce jour (Remotion 4.0.290, polices locales, photo, rendu 16:9 et 9:16, outils `clean_voice.py`, `build_day.py`, `render.mjs`).
- **Vidéos** (non versionnées) :
  - cours 16:9 : 1 min 46 s · cours 9:16 : 53 s
  - exercice 16:9 : 1 min 11 s · exercice 9:16 : 45 s
- **Exercice** : f(x) = (2x² − 3x + 1)/(x − 1) → limite en 1 = 1 (factorisation (2x − 1)(x − 1)), prolongement f(1) = 1 ; h(x) = x³ + x − 1 → α unique dans ]0 ; 1[ (TVI), h(0,5) = −0,375 < 0 ⇒ α ∈ ]0,5 ; 1[ (α ≈ 0,682). Vérifié.
- **Crédits Fish Audio** : 3 611 au départ → 3 087 utilisés (2 844 + 243 pour 2 phrases régénérées : e02 « f » entendu « h », e04 « x » entendu « fois »). Reste ≈ 524.
- **Liens publics** : aucun. **Liens Metricool** : aucun.
- **Problèmes** :
  1. **Release GitHub refusée** : `POST /repos/.../releases` → HTTP 403 « Creating, editing, or deleting releases is not permitted for this session type » (via `gh api` et via l'API avec le jeton de l'environnement). Pas de lien public ⇒ rien programmé dans Metricool, conformément aux consignes.
  2. **Crédits** : forfait Fish Audio gratuit (≈ 3 600 crédits). Pour tenir dans le budget, le cours dure 1 min 46 (cible 3–5 min) et l'exercice 1 min 11 (cible 2–4 min). Un forfait payant est nécessaire pour les durées visées et pour les jours suivants.
  3. e04 : après la régénération unique, Whisper entend encore « deux fois moins un » au lieu de « deux x moins un » (probable ambiguïté de transcription ; e05 est bien transcrit « 2x moins 1 »). Gardée.
