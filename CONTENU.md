# Contenu du site cheminlegal.com

Inventaire de tout ce que le site publie, page par page, au **12 décembre 2026**.
Il sert à comprendre le site sans ouvrir chaque fichier. La source de vérité reste le code (`index.html`, `actualites/*.html`) : si vous changez le contenu, mettez aussi ce fichier à jour.

## Plan du site

| URL | Fichier | Contenu |
|---|---|---|
| [/](https://cheminlegal.com/) | `index.html` | Page d'accueil : voies, bourses, voies fermées, règle de l'OMS, arnaques, actualités, sites officiels |
| [/actualites/](https://cheminlegal.com/actualites/) | `actualites/index.html` | Liste de tous les articles, du plus récent au plus ancien |
| [/actualites/ebola-voyages-canada-rdc](https://cheminlegal.com/actualites/ebola-voyages-canada-rdc) | `actualites/ebola-voyages-canada-rdc.html` | Ebola : blocage des visas canadiens (7 déc. 2026) |
| [/actualites/royaume-uni-visa-graduate-18-mois](https://cheminlegal.com/actualites/royaume-uni-visa-graduate-18-mois) | `actualites/royaume-uni-visa-graduate-18-mois.html` | Visa Graduate britannique réduit à 18 mois (7 déc. 2026) |
| [/actualites/canada-francophones-2027](https://cheminlegal.com/actualites/canada-francophones-2027) | `actualites/canada-francophones-2027.html` | Canada 2027, avantage francophone (2 déc. 2026) |
| [/actualites/caution-visa-americain](https://cheminlegal.com/actualites/caution-visa-americain) | `actualites/caution-visa-americain.html` | Caution pour le visa américain (2 déc. 2026) |
| [/actualites/eu-talent-pool](https://cheminlegal.com/actualites/eu-talent-pool) | `actualites/eu-talent-pool.html` | EU Talent Pool pas encore ouvert (2 déc. 2026) |
| [/actualites/loterie-dv-2027](https://cheminlegal.com/actualites/loterie-dv-2027) | `actualites/loterie-dv-2027.html` | Loterie DV-2027 fermée (2 déc. 2026) |

Toutes les pages ont le même pied de page : avertissement « informations générales, pas un conseil juridique, nous ne vendons ni visa ni contrat », contact WhatsApp (+49 160 9587 4195, à remplacer par contact@cheminlegal.com, PR #10), « Nous ne demandons jamais d'argent ».

---

## Page d'accueil (`index.html`)

### Hero
- Titre : **« Partir à l'étranger légalement, sans payer d'arnaqueur. »**
- Sous-titre : les voies officielles pour étudier, se former et travailler en Europe et au Canada, expliquées simplement en français. Gratuit.
- Boutons : « Trouver ma voie » (`#voies`), « Voir les bourses » (`#bourses`), « Poser une question sur WhatsApp ».
- Mention : « Fiches vérifiées le 24 octobre 2026 · revérifiées tous les 3 mois ».
- Carte d'exemple : bachelière de 23 ans à Douala → formation d'infirmière en Allemagne → allemand B1 à B2 (12–18 mois) → 1 490 € brut/mois en formation → 0 € de frais d'agence.

### `#voies` — Les voies ouvertes en 2026
Sélecteur de profil (`PROFILES`) : tous, bachelier(ère), infirmier(ère)/aide-soignant(e), diplômé(e) du supérieur, métier technique, futur(e) étudiant(e). Le choix est gardé dans `localStorage` (`cl-profile`).

Les 12 voies (`ROUTES`, triées par `rank`). Statut `ok` = ouvert et réaliste, `warn` = difficile ou coûteux.

| # | Pays | Voie | Statut | Profils | Points clés |
|---|---|---|---|---|---|
| 1 | Allemagne | Formation d'infirmier payée (Ausbildung) | Ouvert | bac | Allemand B1–B2, 1 490 € brut/mois dès la 1re année, 3 ans. Postuler soi-même : aucune agence n'a le droit de recruter. |
| 2 | Allemagne | Reconnaissance du diplôme d'infirmier | Ouvert | soin | Allemand B1–B2, examen ou stage d'adaptation, salaire d'assistant pendant la procédure. |
| 3 | Allemagne | Autres formations payées (électricien, logistique, hôtellerie…) | Ouvert | bac, tech | Allemand B1 ; ici des agences peuvent légalement aider. |
| 4 | Belgique | Permis unique, métiers en pénurie (Wallonie, Bruxelles) | Difficile | soin, tech | Infirmier sur la liste wallonne oct. 2026 – sept. 2027 ; l'employeur fait la demande. |
| 5 | Luxembourg | Salarié dans un métier très en pénurie | Difficile | soin | Infirmier et aide-soignant sur la liste ADEM 2026. |
| 6 | Allemagne | Carte d'opportunité (Chancenkarte) | Coûteux | sup, tech | 13 092 € sur un compte bloqué, un an pour chercher un emploi ; risqué si l'argent est emprunté. |
| 7 | France | Travailler dans un métier en tension | Difficile | soin, tech, bac | Français A2 + examen civique ; il faut d'abord une vraie offre. |
| 8 | France | Études (Campus France) | Coûteux | etu, bac | 2 895 €/an en licence, 3 941 €/an en master ; 964 h de travail/an. |
| 9 | Canada | Mobilité francophone (hors Québec) | Difficile | sup, tech | Français NCLC 5 + offre d'emploi hors Québec. |
| 10 | Canada | Entrée express, catégorie français | Difficile | sup | Français NCLC 7+, tirages réservés aux francophones. |
| 11 | Royaume-Uni | Infirmier diplômé (inscription NMC) | Difficile | soin | IELTS 7 ou OET B ; fermé aux aides à domicile. |
| 12 | France | Carte de séjour « talent » | Difficile | sup | Ingénieurs, informaticiens, médecins avec un master. |

### `#bourses` — Bourses d'études 2026–2027
Sélecteur de niveau (`LEVELS`) : licence, master, doctorat. Message clé : « Une vraie bourse ne vous demande jamais d'argent pour postuler. »

Les 16 bourses (`SCHOLARSHIPS`). Statut `ok` = ouvert, `warn` = à venir, `stop` = clos pour ce cycle.

| Bourse | Pays | Niveaux | Statut | Prochaine date |
|---|---|---|---|---|
| Erasmus Mundus | Europe | M | Ouvert | Déc. 2026 – févr. 2027 |
| France Excellence Eiffel | France | M, D | Ouvert | Université dépose avant le 6 janv. 2027 |
| Bourses d'excellence de la Confédération | Suisse | D | Ouvert | Nov.–déc. 2026 selon le pays |
| Mastercard Foundation Scholars | Afrique et monde | L, M | Ouvert | Selon l'université (ALU : 30 nov. 2026) |
| VLIR-UOS ICP Connect | Belgique (Flandre) | L, M | Mi-nov. | Dates limites janv.–mars 2027 (pas la Côte d'Ivoire) |
| Stipendium Hungaricum | Hongrie | L, M, D | Mi-nov. | 15 janv. 2027 |
| Université panafricaine | Afrique (UA) | M, D | À venir | Mi-nov. – mi-déc. 2026 |
| Türkiye Bursları | Turquie | L, M, D | 10 janv. | 10 janv. – 20 févr. 2027 |
| Bourse du gouvernement chinois (CSC) | Chine | L, M, D | À venir | Nov. 2026 – avril 2027 |
| Bourses IsDB | Banque islamique de développement | L, M, D | À venir | ~31 janv. 2027 |
| Fondation Heinrich Böll | Allemagne | M, D | 15 janv. | 15 janv. – 1er mars 2027 |
| AMCI | Maroc | L, M, D | Mai 2027 | Mai – juil. 2027, via le ministère du pays |
| DAAD EPOS | Allemagne | M, D | Clos | Août – oct. 2027 |
| ARES | Belgique | M | Clos | Août – sept. 2027 |
| Chevening | Royaume-Uni | M | Clos | Août – oct. 2027 |
| MEXT | Japon | L, D | Clos | Avril – mai 2027 |

`DEADLINES` : calendrier de 14 dates limites, du 15 nov. 2026 (Eiffel, dates internes) à mai–juil. 2027 (AMCI). **Plusieurs dates de nov.–déc. 2026 sont déjà passées ou proches : à mettre à jour.**

### `#fermees` — Voies fermées (« toute offre est une arnaque »)
- **Royaume-Uni, visa « care worker »** (aide à domicile) : fermé depuis le 22 juillet 2025. Seuls les infirmiers diplômés et certaines professions de santé peuvent encore postuler.
- **Canada, programmes pour aides familiaux** : suspendus depuis le 19 décembre 2025, pas rouverts en 2026.
- **États-Unis, loterie DV et carte verte d'infirmier** : depuis le 1er janvier 2026, visas d'immigrant suspendus pour la Côte d'Ivoire, le Sénégal, le Bénin, le Togo, le Gabon et d'autres. DV-2027 toujours fermée (décision suspendue en appel le 29 octobre). Seul site : dvprogram.state.gov (1 $).

### `#oms` — Infirmiers et soignants : la règle de l'OMS
Le Cameroun, la Côte d'Ivoire, le Sénégal, la RDC et presque toute l'Afrique francophone sont sur la liste OMS des pays en pénurie de soignants. **Vous avez le droit** de postuler directement à un hôpital, une maison de retraite ou une école. **Une agence n'a pas le droit** de vous recruter pour la santé en Allemagne : seule l'Agence fédérale pour l'emploi (ZAV) le peut. Liens : liste OMS 2023, FAQ OMS, note de l'Agence fédérale (PDF), agences labellisées « Faire Anwerbung ».

### `#arnaques` — Les 6 arnaques les plus fréquentes
1. Le « contrat garanti » payant (1 000 à 10 000 €).
2. Le programme qui n'existe plus (care worker UK, aides familiaux Canada).
3. La fausse loterie américaine (50 à 300 $, « gain » par WhatsApp).
4. Les faux certificats de langue (« B1 sans examen », « TCF garanti »).
5. La fausse bourse (« payez 50 000 FCFA pour valider ») ; aucune bourse ne se paie par Orange Money, Wave ou Western Union.
6. La fausse ambassade sur WhatsApp ou Facebook (« rendez-vous VIP » payé par Mobile Money).

Signaux d'alerte : « Plus que 3 places », paiement sur un compte personnel, « 100 % de réussite », on garde votre passeport, pas d'adresse vérifiable, frais retenus sur le salaire.

### `#actualites` — Ce qui vient de changer
Les 5 derniers articles (voir ci-dessous) + lien « Toutes les actualités ».

### `#sources` — Sites officiels
Domaines à reconnaître : `.gouv.fr`, `.diplo.de`, `make-it-in-germany.com`, `.gc.ca` / `canada.ca`, `.be`, `.public.lu`, `.gov.uk`, `.state.gov`.
- **Allemagne :** Make it in Germany, Carte d'opportunité, reconnaissance des diplômes, Agence fédérale pour l'emploi (ZAV), service volontaire fédéral, demande de visa en ligne.
- **France :** France-Visas, Service-Public (étrangers), liste des métiers en tension, Campus France, examen civique, OFII.
- **Belgique et Luxembourg :** métiers en pénurie Wallonie et Bruxelles, Office des étrangers, Luxembourg salarié, ADEM (PDF).
- **Canada, États-Unis, Royaume-Uni :** IRCC, immigration francophone hors Québec, Immigration Québec, Département d'État, loterie DV, visa Health and Care, NMC.

---

## Articles d'actualité (`actualites/`)

Chaque article suit le même plan : réponse en une ligne → ce qui s'est passé → ce que ça veut dire pour vous → comment reconnaître une arnaque → sources officielles.

### Ebola : le Canada bloque les visas pour la RD Congo, l'Ouganda et le Soudan du Sud (7 déc. 2026)
Les résidents de ces trois pays n'obtiennent aucun visa ni permis canadien jusqu'au **25 février 2027** au moins (prolongation IRCC du 27 nov.). C'est le pays de résidence qui compte. Les visas déjà délivrés sont suspendus ; ne pas envoyer son passeport au centre de visa. Les États-Unis interdisent l'entrée après un séjour de 21 jours dans ces pays (ordre CDC du 10 nov., 30 jours, à revérifier). Arnaques : « visa débloqué, payez 300 000 FC », faux certificat médical, mentir sur sa résidence (interdiction de 5 ans). Sources : canada.ca, cdc.gov.

### Royaume-Uni : le visa « Graduate » passe de 2 ans à 18 mois (7 déc. 2026)
Demande au plus tard le **31 décembre 2026** = 2 ans ; à partir du 1er janvier 2027 = 18 mois ; doctorat = 3 ans. C'est la date de la demande qui compte. Coût : 937 £ + surtaxe santé (1 035 £/an). Arnaques : « dépôt en urgence payant », « Graduate avec emploi garanti ». Source : gov.uk. **À mettre à jour après le 1er janvier 2027.**

### Canada 2027 : pourquoi parler français est un vrai avantage (2 déc. 2026)
Plan 2027–2029 : 380 000 résidents permanents/an ; francophones hors Québec 9,5 % (2027), 10,5 % (2028), 12 % (2029). Plafond des permis d'études 2027 : 403 000, master et doctorat en établissement public hors plafond. Voies : Entrée express catégorie français, programmes provinciaux, projet pilote communautés francophones, projet pilote étudiants francophones en milieu minoritaire, Québec à part. TEF/TCF Canada obligatoires, consultants seulement s'ils sont inscrits au CICC. Source : canada.ca.

### Visa américain : la caution et l'arnaque qui va avec (2 déc. 2026)
Caution de 5 000 à 15 000 $ (maximum 20 000 $, système permanent depuis août 2026) pour un visa B1/B2. Pays francophones concernés : Côte d'Ivoire, Sénégal, Bénin, Togo, Gabon, Burundi, Guinée, Centrafrique, Mauritanie, Algérie (pas le Cameroun, le Mali, le Burkina Faso, le Niger, le Tchad ni les deux Congo à cette date). Le consul la demande après l'entretien, paiement uniquement sur Pay.gov, entrée et sortie par Boston, JFK ou Dulles. Arnaque : « payez la caution chez nous ». Source : travel.state.gov.

### « EU Talent Pool » : pas encore ouvert (2 déc. 2026)
Règlement (UE) 2026/1047 adopté le 29 avril 2026 ; plateforme gratuite visée pour fin 2027 ; chaque pays choisit d'y participer ; aucune garantie d'emploi ni de visa. Arnaque : « inscription au Talent Pool, 100 000 FCFA ». L'adresse officielle se terminera par europa.eu. Source : EUR-Lex.

### Loterie DV-2027 : est-elle ouverte ? (2 déc. 2026)
Non. Le 14 oct. 2026 un tribunal a ordonné l'ouverture avant le 1er nov. ; le 29 oct. la cour d'appel a suspendu cette décision. Inscription future uniquement sur dvprogram.state.gov (1 $), passeport valide exigé depuis avril 2026, visas d'immigrant suspendus pour plusieurs pays. Arnaques : « payez 50 000 FCFA », « vous avez gagné » par WhatsApp, site hors `.state.gov`. **À mettre à jour dès qu'une date officielle est annoncée.**

---

## Brouillons et recherches (hors dépôt)

Ces fichiers sont dans l'espace de projet Claude, pas dans ce dépôt :
- `blog/2026-12-dv-2027-loterie-fermee.md` : brouillon Markdown de l'article DV-2027 (déjà publié en HTML).
- `recherche-mises-a-jour-2026-12.md` : mises à jour à intégrer et sujets à couvrir (résumés dans `CLAUDE.md`, section 9).
- `monetisation-affiliation-financement.md` : programmes d'affiliation (Fintiba, Expatrio, Wise, Travelpayouts) et financements (GIZ Diaspora2030, OIM, AMIF).
- `youtube/cas-reels-video-1.md` : cas réels d'arnaques documentés pour une future vidéo.
