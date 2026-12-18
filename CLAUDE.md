# CLAUDE.md — Chemin Légal

Contexte pour Claude Code (et tout autre assistant) qui travaille sur ce dépôt.
Le site est **cheminlegal.com**. Le propriétaire est Willy (GitHub `NATYL2026`), qui écrit en français ou en anglais.

**Tout le contenu du site** (chaque page, chaque section, les 12 voies, les 16 bourses, les voies fermées, les arnaques, les 6 articles d'actualité, avec liens) est décrit dans [`CONTENU.md`](CONTENU.md). Lisez-le avant de modifier le contenu, et mettez-le à jour quand vous le changez.

## 1. Le projet en bref

- **Mission :** guide gratuit, en français, pour les Africains francophones (Cameroun, Côte d'Ivoire, Sénégal, RDC, etc.) qui veulent **étudier, se former ou travailler légalement** en Europe (Allemagne, France, Belgique, Royaume-Uni…) et au Canada. Il couvre les voies ouvertes, les bourses, les voies fermées, les arnaques et les sites officiels.
- **Promesse :** « Nous ne vendons ni visa ni contrat » et « Nous ne demandons jamais d'argent ». Chaque information est datée et renvoie à sa source officielle. Cette promesse doit rester vraie dans tout changement.
- **Lancement :** 26 octobre 2026. Contenu de la page d'accueil vérifié le 24 octobre 2026, à revérifier tous les 3 mois.

## 2. Stack et structure

Site statique, **sans build, sans framework, sans dépendance npm**.

```
index.html              Page d'accueil unique (HTML + CSS + JS inline, ~50 Ko)
actualites/index.html   Liste des actualités
actualites/<slug>.html  Un article par fichier (servi à /actualites/<slug>, sans .html)
actualites/style.css    Style commun des articles
favicon.svg, partage.png  Icône et image d'aperçu (Facebook / WhatsApp)
robots.txt, sitemap.xml
.github/workflows/link-check.yml  Vérifie les liens officiels chaque lundi (lychee) et ouvre une issue si cassés
README.md               Comment c'est construit + comment ajouter une actualité
CLAUDE.md, CONTENU.md   Contexte du projet et inventaire du contenu (pour Claude Code)
```

Dans `index.html` :
- Les données sont dans le script en bas de page : tableaux **`ROUTES`** (voies), **`SCHOLARSHIPS`** (bourses) et **`DEADLINES`** (dates limites). Modifier ces tableaux pour changer le contenu. Attention : ces sections sont rendues en JavaScript (vides sans JS).
- Sections : `#voies`, `#bourses`, `#fermees`, `#oms`, `#arnaques`, `#actualites` (bloc « Ce qui vient de changer », 5 articles max), `#sources`.
- Date de vérification affichée dans le hero et dans le pied de page (« Dernière vérification : … »).
- `track()` envoie des événements à GoatCounter, mais la balise a un code factice (`CODE.goatcounter.com`) et n'a jamais compté. La PR #11 la retire ; le plan est Cloudflare Web Analytics (activé depuis le projet Pages).
- Polices : Bricolage Grotesque, Atkinson Hyperlegible, IBM Plex Mono (Google Fonts). Couleur principale `#0d6a4c`.

Pour tester en local : `python3 -m http.server` à la racine, puis ouvrir http://localhost:8000.

## 3. Déploiement

- **Cloudflare Pages**, déploiement automatique à chaque push sur `main`.
- Un déploiement de production peut prendre **environ 10 minutes** après le merge, et le check GitHub apparaît tard. Attendre avant de conclure qu'il a échoué (une PR de deploy hook, #9, a été fermée car inutile).
- Aperçus de branche : `https://<branche>.cheminlegal.pages.dev`.
- Cloudflare sert `page.html` à `/page` (URLs propres). Les liens internes s'écrivent sans `.html`.
- Toujours passer par une **branche + pull request**, jamais de push direct sur `main`.

## 4. Ajouter ou mettre à jour une actualité

1. Copier un article existant dans `actualites/`, le renommer (slug court, sans accents, ex. `loterie-dv-2027.html`).
2. Changer : `<title>`, `description`, `canonical`, `og:*`, `article:published_time`, `article:modified_time`, le JSON-LD (`datePublished`, `dateModified`, `headline`) et les dates visibles.
3. L'ajouter **en haut** de la liste dans `actualites/index.html`.
4. Le mettre dans le bloc « Ce qui vient de changer » de `index.html` (garder **5** articles, retirer le plus ancien).
5. Ajouter l'URL dans `sitemap.xml` et mettre à jour les `lastmod` de `/` et `/actualites/`.
6. Ajouter un résumé de l'article dans `CONTENU.md`.

**Format d'un article :** titre daté → réponse en une ligne (« En bref : … ») → ce qui s'est passé → ce que ça veut dire pour vous → comment reconnaître l'arnaque → sources officielles → « Information générale, pas un conseil juridique. » Chaque mise à jour change la date « Mis à jour le … ».

**Articles en ligne (12 décembre 2026, détail dans `CONTENU.md`) :** `loterie-dv-2027`, `canada-francophones-2027`, `caution-visa-americain`, `eu-talent-pool` (2 déc.) ; `ebola-voyages-canada-rdc`, `royaume-uni-visa-graduate-18-mois` (7 déc.).

**À suivre :** le visa Graduate britannique (passe à 18 mois le 1er janvier 2027 : mettre l'article à jour) ; les dates de bourses de nov.–déc. 2026 dans `DEADLINES`, déjà passées ; la loterie DV-2027 (toujours fermée au 7 déc., affaire en appel) ; les mesures Ebola du Canada (jusqu'au 25 février 2027) et l'ordre du CDC américain du 10 novembre (30 jours, peut être prolongé).

## 5. Ligne éditoriale et ton

- **Français simple et clair**, phrases courtes, vouvoiement. Lecteurs souvent sur mobile, parfois avec une connexion lente.
- **Factuel et vérifiable :** chaque fait renvoie à un site officiel (`.gouv.fr`, `canada.ca`, `make-it-in-germany.com`, `gov.uk`, `.state.gov`…). Une source secondaire (presse, cabinet d'avocats) doit être signalée comme telle et confirmée sur le site officiel avant publication.
- **Daté :** chaque information a une date ; un contenu périmé sur les visas peut induire en erreur.
- **Anti-arnaque partout :** expliquer comment reconnaître la fraude (paiement en FCFA pour une « inscription », message WhatsApp « vous avez gagné », domaine non officiel, contrat payant…).
- **Pas de conseil juridique** et pas de promesse de résultat.
- Ton bienveillant envers les victimes ; l'ironie vise les escrocs, jamais les personnes trompées.
- Actualités : sujets de **changements réels** sur les voies couvertes (pas de conseils génériques), 2 à 4 articles par mois au maximum.

## 6. Monétisation (règles à respecter dans le code et le contenu)

- **Autorisé :** liens d'affiliation **clairement signalés** sur des services utiles (compte bloqué allemand, assurance, billets d'avion, transfert d'argent, tests de langue). Chaque lien porte la mention : « Ce lien nous rapporte une petite commission, sans frais pour vous. »
- **Interdit, toujours :** argent, publicité ou partenariat venant d'**agences de recrutement, de consultants visa** ou de tout intermédiaire qui vend des visas ou des contrats.
- Pistes : Fintiba et Wise en premier ; financements anti-arnaque (GIZ, OIM) plus tard, ce qui demandera probablement une association (e.V.) en Allemagne. Produits numériques payants : plus tard.
- Page prévue : « Préparer son départ », une fois les liens d'affiliation obtenus.

## 7. Contact

- Le site affiche aujourd'hui un numéro WhatsApp. Il sera remplacé par **contact@cheminlegal.com** (Cloudflare Email Routing, redirigé vers la boîte de Willy). La **PR #10** fait ce changement ; la fusionner seulement après confirmation qu'un e-mail de test est bien arrivé.

## 8. Routines en place

- **Chaque lundi** : vérification des liens officiels (GitHub Actions, `link-check.yml`, 6 h 17 UTC).
- **Chaque lundi** (vers 8 h 35, heure de Berlin) : une tâche Claude programmée cherche les nouveautés (DV-2027, Canada, caution visa US, Allemagne, France, Belgique, Royaume-Uni…), publie les articles par PR + merge (publication automatique approuvée par Willy le 2 décembre 2026), puis vérifie le site en ligne.

## 9. Chantiers connus

- PR ouvertes : #10 (e-mail de contact), #11 (retrait de la balise GoatCounter).
- Pas encore de page mentions légales / confidentialité.
- Bourses et sélecteur de profil rendus uniquement en JavaScript (mauvais pour le référencement et sans JS).
- Sujets à couvrir (recherche du 2 décembre 2026) : pause des visas d'immigrant américains (75 pays), EES / faux sites ETIAS, calendrier des bourses (Eiffel, DAAD, Chevening), études en français au Canada hors Québec, mises à jour France (titres de séjour étudiants pluriannuels, délais en préfecture) et Belgique (permis de travail en ligne, permis unique en 90 jours), seuils Carte bleue européenne 2026 en Allemagne.
- Idée en attente (« pas maintenant ») : une chaîne YouTube de vidéos animées sur des cas réels d'arnaque documentés (noms changés, avertissement en début de vidéo, sources en description).
