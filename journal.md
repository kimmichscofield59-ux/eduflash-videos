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
  2. **Crédits** : forfait Fish Audio gratuit (≈ 3 600 crédits). Pour tenir dans le budget, le cours dure 1 min 46 (cible 3–5 min) et l'exercice 1 min 11 (cible 2–4 min). Un forfait payant est nécessaire pour les durées visées et pour les jours suivants.
  3. e04 : après la régénération unique, Whisper entend encore « deux fois moins un » au lieu de « deux x moins un » (probable ambiguïté de transcription ; e05 est bien transcrit « 2x moins 1 »). Gardée.
  4. Metricool renvoie `timezone: Africa/Casablanca` dans la réponse de création, mais la relecture en Africa/Conakry affiche bien 07:00 et 19:00 (l'heure de création 18:01 correspond à l'heure GMT réelle) : horaires corrects.
  5. TikTok exige `tiktokData.title` (1er essai refusé « TikTok title is required »).
  6. Fin de l'exercice : 0,55 s de silence final (carton de fin), légèrement au-dessus de 0,5 s ; à réduire dans `build_day.py` (TAIL) à l'avenir.

## Jour 002 — lundi 14 décembre 2026 — PC1 · Cinématique du point (Terminale SM/SE)

- **Exécution** : dimanche 13/12/2026 vers 12 h 07 – 12 h 50 (Conakry).
- **Statut** : ✅ **programmé** dans Metricool (6 publications, statut PENDING, relues en Africa/Conakry : 07:00 et 19:00).
- **Dossier** : `jours/002-PC1/` (`narration.json`, `video.json`, `voix/*.timings.json`, `voix/report.json`, `voix/el_sessions.txt`, `build_summary.json`).
- **Voix** : **ElevenLabs** (Fish Audio insuffisant : 524 crédits pour ≈ 3 300 nécessaires). Voix « Adam - Instructor » (affichée ainsi par l'API ; c'est bien la voix de la consigne), `voice_id` `TGAegA0zNRi8I6nUdq3i`, modèle `eleven_multilingual_v2`, `generations_count` = 1, flow `bJkL2Pjexow3jyzXTbnd`. 29 phrases, 1 appel par phrase.
- **Crédits** : ElevenLabs 3 268 caractères utilisés → reste **6 732 / 10 000** (remise à zéro le 12/01/2027). Fish Audio inchangé : **524**.
- **Vidéos** : cours 16:9 1 min 50 s (50,8 Mo) · cours 9:16 59 s (27,6 Mo) · exercice 16:9 1 min 01 s (29,1 Mo) · exercice 9:16 49 s (23,5 Mo). ffprobe : 1920×1080 / 1080×1920, 30 i/s, h264 + aac ; aucun silence > 0,5 s (silencedetect −45 dB).
- **Exercice** : x = 2t, y = t² − 4t → trajectoire y = x²/4 − 2x ; v(2 ; 2t − 4), à t = 1 s ‖v‖ = √8 = 2√2 ≈ 2,8 m/s ; a(0 ; 2), 2 m/s² constant ; a·v = 4t − 8 → retardé avant 2 s, accéléré après (sommet (4 ; −4) à t = 2 s). Exemples du cours : ½·2·3² = 9 m ; d = 20²/(2·4) = 50 m. Vérifiés.
- **Hébergement** : branche orpheline `media-jour-002`, vérifiée `curl -sIL` (HTTP 200, tailles identiques) :
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-002/jour-002-cours-16x9.mp4
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-002/jour-002-cours-9x16.mp4
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-002/jour-002-exercice-16x9.mp4
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-002/jour-002-exercice-9x16.mp4
- **Metricool** (marque 8189322, 14/12/2026, Africa/Conakry) :
  - 07:00 cours · YouTube (id 466194863) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-5861491568720328248
  - 07:00 cours · TikTok (id 466194893) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=4733155533249269166
  - 07:00 cours · Facebook Reel (id 466194919) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=1936472526072070519
  - 19:00 exercice · YouTube (id 466194990) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-2597554391673713349
  - 19:00 exercice · TikTok (id 466195043) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=8606130121920237029
  - 19:00 exercice · Facebook Reel (id 466195085) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=4315147004537488807
- **Branches media** : aucune de plus de 7 jours à supprimer (`media-jour-001` gardée).
- **Problèmes** :
  1. Crédits Fish Audio épuisés (524) → bascule ElevenLabs pour toute la journée. Il reste ≈ 2 journées ElevenLabs ; **recharger Fish Audio** (ou passer ElevenLabs en payant) avant le jour 005.
  2. ElevenLabs gratuit : limite de générations **par minute**. 1 appel refusé (non facturé, « per-minute generation limit ») en lançant ~10 appels d'un coup ; relancé une minute plus tard. Leçon : lancer par lots de ≤ 8 puis attendre ~1 min.
  3. e10 : la voix a dit « il **était** négatif » au lieu de « il est négatif » (sens inchangé) ; sous-titres alignés sur l'audio (`spoken` dans narration.json), non régénéré.
  4. Whisper medium transcrit mal les lettres isolées (« deux t » → « de t », « v y » → « v10 à y », Frenet → « freiné », centripète → « sans tripette ») ; vérifié avec une invite de contexte (`initial_prompt`) : audio conforme.
  5. Durées encore sous la cible (cours 1 min 50, exercice 1 min 01) pour ménager le quota ElevenLabs gratuit.
- **Améliorations du modèle (poussées)** :
  - `build_day.py` : en 9:16, un élément dont la phrase n'est pas gardée n'est plus affiché (avant, il apparaissait dès le début de la scène sans narration) ; TAIL 0,35 → 0,25 s.
  - `Main.tsx` : espace entre mots des sous-titres 0,25 em et zoom du mot actif 1,04 (les mots se collaient).
  - `scenes.tsx` : cartes en `minHeight` + marge intérieure (titres collés au bord en 9:16).
- **Leçons** : télécharger l'audio ElevenLabs depuis `elevenlabsusercontent.com` fonctionne (pas `storage.elevenlabsusercontent.com`, bloqué mais inutile). `creative_get_flow_run_status` accepte jusqu'à 20 session_ids : récupérer `media[].url` + `words` en 2 appels. Chapitres YouTube : chaque chapitre doit durer ≥ 10 s (fusionner les courts).

## Jour 003 — mardi 15 décembre 2026 — B1 · Le tissu nerveux et le message nerveux (Terminale SE)

- **Exécution** : lundi 14/12/2026 vers 12 h 01 – 12 h 35 (Conakry).
- **Statut** : ✅ **programmé** dans Metricool (6 publications, statut PENDING, relues en Africa/Conakry : 07:00 et 19:00).
- **Dossier** : `jours/003-B1/` (`narration.json`, `video.json`, `voix/*.timings.json`, `voix/report.json`, `voix/el_sessions.txt`, `build_summary.json`).
- **Voix** : **ElevenLabs** (Fish Audio toujours à 524 crédits). « Adam - Instructor », `voice_id` `TGAegA0zNRi8I6nUdq3i`, `eleven_multilingual_v2`, `generations_count` = 1, flow `4pWslcyQSKtac7RTgx2M`. 23 phrases, 1 appel par phrase, aucune régénération.
- **Crédits** : ElevenLabs 2 881 caractères utilisés → reste **3 851 / 10 000** (remise à zéro le 12/01/2027). Fish Audio : **524**.
- **Vidéos** : cours 16:9 1 min 24 s (40,6 Mo) · cours 9:16 1 min 06 s (31,3 Mo) · exercice 16:9 56 s (27,6 Mo) · exercice 9:16 56 s (27,0 Mo). ffprobe : 1920×1080 / 1080×1920, 30 i/s, h264 + aac ; aucun silence > 0,5 s (silencedetect −45 dB).
- **Contenu** : neurone (corps cellulaire, dendrites, axone, myéline) ; potentiel de repos ≈ −70 mV (K⁺ dedans, Na⁺ dehors, pompe Na⁺/K⁺) ; potentiel d'action (dépolarisation Na⁺ → +30 mV, repolarisation K⁺, hyperpolarisation), courbe animée ; tout ou rien, codage en fréquence ; propagation de proche en proche / saltatoire.
- **Exercice** : R1 à 2 cm (2 ms), R2 à 6 cm (4 ms), −70 → +30 mV. A = 100 mV ; v = 0,04 m / 0,002 s = 20 m/s ; fibre sans doute myélinisée ; stimulus ×2 → même amplitude (tout ou rien, fibre isolée). Vérifié.
- **Hébergement** : branche orpheline `media-jour-003`, vérifiée `curl -sIL` (HTTP 200, tailles identiques) :
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-003/jour-003-cours-16x9.mp4
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-003/jour-003-cours-9x16.mp4
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-003/jour-003-exercice-16x9.mp4
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-003/jour-003-exercice-9x16.mp4
- **Metricool** (marque 8189322, 15/12/2026, Africa/Conakry) :
  - 07:00 cours · YouTube (id 467602457) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-1224448012553404054
  - 07:00 cours · TikTok (id 467602521) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-1309211889525243140
  - 07:00 cours · Facebook Reel (id 467602549) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-1913783796640824484
  - 19:00 exercice · YouTube (id 467602730) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-3033888378649884139
  - 19:00 exercice · TikTok (id 467602832) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=7971922228097467691
  - 19:00 exercice · Facebook Reel (id 467602871) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-945789094073120776
- **Branches media** : aucune de plus de 7 jours (001 et 002 gardées).
- **Problèmes** :
  1. ⚠️ **Crédits** : il reste 3 851 caractères ElevenLabs ≈ **une seule journée** (jour 004). Sans recharge Fish Audio ou ElevenLabs payant, le **jour 005 (AL 1.1, jeudi 17/12)** ne pourra pas être produit.
  2. Durées encore sous la cible (cours 1 min 24, exercice 56 s) pour ménager le quota gratuit.
  3. Contrôle visuel : en 9:16, les étiquettes « −70 mV » / « +30 mV » de l'accroche se chevauchaient, et les étapes trop longues débordaient ; corrigé (positions en quinconce, textes raccourcis) avant rendu.
- **Améliorations du modèle (poussées)** : scène `graph` : étiquettes d'axes configurables (`xlabel`, `ylabel`, ex. « t (ms) », « V (mV) ») — utile hors maths (biologie, physique).
- **Leçons** : 3 lots de ≤ 8 appels ElevenLabs espacés de ~30 s : aucun refus « per-minute limit ». En 9:16, garder les textes KaTeX `\text{}` sous ~30 caractères. Les fonctions par morceaux (`a if x<… else b`) marchent dans `fn` pour tracer une courbe de potentiel d'action. Le dépôt démarre en HEAD détaché : pousser avec `git push origin HEAD:main` (et non `main`, branche locale en retard).

## Jour 004 — mercredi 16 décembre 2026 — AN 1.1 · L'ensemble des nombres rationnels Q (Université, 1re année)

- **Exécution** : mardi 15/12/2026 vers 12 h 01 – 12 h 40 (Conakry).
- **Statut** : ✅ **programmé** dans Metricool (6 publications, statut PENDING, relues en Africa/Conakry : 07:00 et 19:00).
- **Dossier** : `jours/004-AN1.1/` (`narration.json`, `video.json`, `voix/*.timings.json`, `voix/report.json`, `voix/el_sessions.txt`, `build_summary.json`).
- **Voix** : **ElevenLabs** (Fish Audio toujours à 524 crédits). « Adam - Instructor », `voice_id` `TGAegA0zNRi8I6nUdq3i`, `eleven_multilingual_v2`, `generations_count` = 1, flow `VDnXW3hrJepQUcA85eZf`. 23 phrases, 1 appel par phrase, aucune régénération, aucun refus « per-minute limit » (lots de 8, 8, 7 espacés de ~30 s).
- **Crédits** : ElevenLabs 2 598 caractères utilisés → reste **1 253 / 10 000** (remise à zéro le 12/01/2027). Fish Audio : **524**.
- **Vidéos** : cours 16:9 1 min 21 s (37,6 Mo) · cours 9:16 53 s (24,6 Mo) · exercice 16:9 56 s (26,5 Mo) · exercice 9:16 33 s (15,9 Mo). ffprobe : 1920×1080 / 1080×1920, 30 i/s, h264 + aac ; aucun silence > 0,5 s (silencedetect −45 dB).
- **Contenu** (d'après Exo7, Analyse, ch. 1) : définition de ℚ (p/q, p ∈ ℤ, q ∈ ℕ*), ℕ ⊂ ℤ ⊂ ℚ ; écriture décimale finie (1/4 = 0,25) ou périodique (1/3 = 0,333…) ⇔ rationnel ; méthode 0,1212… → 99x = 12 → 4/33 ; 0,999… = 1 ; √2 irrationnel (absurde, parité).
- **Exercice** : x = 1,2454545… → 1000x − 10x = 990x = 1233 → x = 1233/990 = 137/110 (vérifié numériquement) ; √3 ∉ ℚ (p = 3k+1 ou 3k+2 ⇒ p² ≡ 1 mod 3, donc p = 3k, puis q² = 3k², contradiction). Vérifié.
- **Hébergement** : branche orpheline `media-jour-004`, vérifiée `curl -sIL` (HTTP 200, tailles identiques) :
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-004/jour-004-cours-16x9.mp4
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-004/jour-004-cours-9x16.mp4
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-004/jour-004-exercice-16x9.mp4
  - https://raw.githubusercontent.com/kimmichscofield59-ux/eduflash-videos/media-jour-004/jour-004-exercice-9x16.mp4
- **Metricool** (marque 8189322, 16/12/2026, Africa/Conakry) :
  - 07:00 cours · YouTube (id 469374112) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-4935870746927347888
  - 07:00 cours · TikTok (id 469374173) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-8131831527859925513
  - 07:00 cours · Facebook Reel (id 469374217) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-8232816964674434497
  - 19:00 exercice · YouTube (id 469374366) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-4769031030562992821
  - 19:00 exercice · TikTok (id 469374415) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=1540023385886836533
  - 19:00 exercice · Facebook Reel (id 469374460) https://app.metricool.com/planner/calendar?blogId=8189322&openWithPostUuid=-4513233206445191339
- **Branches media** : aucune de plus de 7 jours (001 à 003 gardées ; `media-jour-001` sera supprimable à partir du 21/12).
- **Problèmes** :
  1. ⛔ **Crédits épuisés pour la suite** : ElevenLabs 1 253 caractères + Fish Audio 524 crédits, alors qu'une journée demande ≈ 2 600 au minimum. **Le jour 005 (AL 1.1 Notions de logique, jeudi 17/12) ne pourra pas être produit** sans recharge Fish Audio (https://fish.audio/go-premium/) ou ElevenLabs payant (ou attendre la remise à zéro ElevenLabs du 12/01/2027).
  2. Durées encore sous la cible (cours 1 min 21, exercice 56 s) pour tenir dans le quota gratuit.
  3. Contrôle visuel : l'accroche « ERREUR CLASSIQUE ! » apparaissait sur le dernier mot et restait en plein effet de zoom (texte hors cadre) à la fin de la scène ; déclenchée plus tôt (« non ») et corrigée avant rendu.
  4. Whisper n'entend pas « un demi » au début de c04 (vérifié par transcription d'un extrait : présent dans l'audio nettoyé) ; « neuf cent quatre-vingt-dix » transcrit « 980 g10 » sans invite, correct avec invite de contexte.
  5. `README.md` contenait « Terminale Guinée » : retiré (règle « public international »).
- **Leçons** : un élément d'accroche calé sur le **dernier mot** d'une phrase est encore en animation d'entrée quand la scène se termine : caler les textes « qui claquent » au moins ~1 s avant la fin de la scène. `git push` d'une branche orpheline peut afficher « push negotiation failed » mais réussir : vérifier avec `curl -sIL`.

## Changement de rythme (décision du propriétaire, 15/12/2026)

- **Publication uniquement le vendredi, le samedi et le dimanche** (7 h cours, 19 h exercice, heure de Conakry). La tâche tourne le jeudi, le vendredi et le samedi vers 12 h.
- Le numéro « Jour » du tableau devient le **numéro d'épisode** ; la colonne Date du tableau est obsolète.
- **Épisode 4 (AN 1.1) déplacé au vendredi 18/12/2026** : relu dans Metricool le 17/12 (6 publications PENDING, 07:00 et 19:00, nouveaux ids 470006295, 470006322, 470006354, 470006373, 470006402, 470006434 ; créées le 15/12 à 19 h 12).
- Suite prévue : 5 (AL 1.1) sam 19/12, 6 (M2) dim 20/12, 7 (PC2) ven 25/12, etc.

## Épisode 005 — samedi 19 décembre 2026 — AL 1.1 · Notions de logique (Université, 1re année) — ⛔ NON programmé

- **Exécution** : jeudi 17/12/2026 vers 12 h 08 (Conakry).
- **Date cible** : samedi 19/12/2026 (vendredi 18/12 déjà pris par l'épisode 4).
- **Statut** : ⛔ **rien produit, rien programmé**, faute de crédits voix.
- **Crédits** : Fish Audio **524** (forfait gratuit, inchangé) ; ElevenLabs **1 253 / 10 000** caractères restants (8 747 utilisés, remise à zéro le **12/01/2027**). Une journée demande ≈ 2 600 au minimum (≈ 3 000 à 4 000 pour les durées visées). Aucun des deux services ne suffit, et la consigne interdit de mélanger les deux voix dans une même journée.
- **Branches media** : aucune à supprimer (`media-jour-001`, publiée le 13/12, devient supprimable à partir du 21/12 ; `media-jour-004` à garder jusqu'au 25/12 au moins, publication déplacée au 18/12).
- **Conséquence** : l'exercice de l'épisode 4 (ven 18/12, 19 h) annonce « Demain à 7 h : Algèbre 1, les notions de logique ». Si les crédits sont rechargés avant l'exécution du vendredi 18/12 (≈ 12 h), cette exécution produira l'épisode 5 pour le samedi 19/12 et l'annonce restera vraie.
- **Action du propriétaire** : recharger Fish Audio (https://fish.audio/go-premium/) ou passer ElevenLabs à une offre payante.
