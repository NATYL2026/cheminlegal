# Vidéos Chemin Légal

Transforme une liste de scènes (un fichier `.json`) en vidéo MP4, aux couleurs et polices du site.

```
node render.js scenes/loterie-dv-2027.json both
```

`both` produit deux fichiers : `-landscape.mp4` (1920×1080, YouTube) et `-portrait.mp4` (1080×1920, Shorts, WhatsApp, TikTok). On peut aussi écrire `landscape` ou `portrait`.

Il faut Node, Playwright (avec Chromium) et ffmpeg.

## Les types de scènes

Chaque scène a un `type` et une durée `dur` en secondes. Dans les textes, `*mots*` sont surlignés en jaune, et `\n` va à la ligne.

| Type | Champs | Usage |
| --- | --- | --- |
| `question` | `message`, `from`, `question`, `choices`, `note` | Ouverture « vrai ou faux » avec un faux message sur un téléphone |
| `statement` | `text`, `label` | Une phrase forte en grand |
| `fact` | `label`, `date`, `text`, `sub`, `source` | Un fait officiel daté, avec sa source |
| `list` | `label`, `title`, `items` (`text`, `ok`), `source` | Faux contre vrai : adresses, documents, signes d'arnaque |
| `photo` | `commons` (ou `image`), `chapter`, `text`, `credit` | Photo plein écran avec texte et crédit obligatoire |
| `end` | `text` (facultatif) | Écran de fin vert : « Nous ne demandons jamais d'argent. » |

## Images : choisies à la main, jamais cherchées au hasard

Une scène `photo` nomme **le fichier exact** sur Wikimedia Commons :

```json
{"type": "photo", "commons": "File:Exterior of the United States Department of State Harry S. Truman Building, Washington, D.C., spring 2024 - 15.jpg", "text": "..."}
```

Au rendu, `image.js` télécharge ce fichier, vérifie sa licence (domaine public, CC0, CC BY, CC BY-SA ; refuse NC, ND et l'absence de licence) et écrit le crédit à l'écran. Tous les crédits sont aussi enregistrés dans `<nom>-credits.txt`, à coller dans la description YouTube.

Chaque image est choisie et regardée avant d'être utilisée : elle doit montrer ce que dit la phrase. Pas de visage identifiable, jamais de vraies victimes.

Derrière un proxy, lancer Node avec `NODE_USE_ENV_PROXY=1`. Si Wikimedia répond « trop de requêtes », l'outil attend et réessaie tout seul.

## Règles (comme sur le site)

- Chaque fait a une date et une source officielle à l'écran.
- Un faux message d'arnaque porte toujours la mention « Message d'exemple, inventé pour la vidéo. »
- Photos : domaine public, CC0 ou CC BY/BY-SA uniquement, avec `credit` rempli (auteur · licence · source). Une image sans licence affichée est interdite.
- La scène `end` garde « Information générale, pas un conseil juridique. »

## Son

Ajoutez `"audio": "voix.mp3"` au fichier pour poser une voix off. La vidéo s'arrête à la fin du plus court des deux : ajustez les `dur` à la voix.

## Polices

Le dossier `fonts/` contient Bricolage Grotesque, Atkinson Hyperlegible et IBM Plex Mono, les polices du site, téléchargées depuis Google Fonts (licence SIL Open Font License).

Les vidéos produites (`*.mp4`) ne sont pas versionnées : elles se publient sur YouTube.
