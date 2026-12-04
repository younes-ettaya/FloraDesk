# 🌿 FloraDesk — Gestion de pépinière et météo agricole

Application web Front-End développée dans le cadre d'un projet individuel YouCode — UM6P.

## Présentation

FloraDesk facilite la gestion quotidienne de l'inventaire d'une pépinière. L'application centralise les références de plantes, les quantités disponibles, les prix et les conditions météorologiques locales afin d'aider le responsable à organiser son stock et son entretien.

## Liens du projet

- [Dépôt GitHub](https://github.com/younes-ettaya/FloraDesk)
- [Application — GitHub Pages](https://younes-ettaya.github.io/FloraDesk/)
- [Tableau Jira](https://younesettaya77-1793028290335.atlassian.net/jira/software/projects/FLOR/boards/38)

## Fonctionnalités

- Chargement initial des plantes depuis `data/plants.json` avec Fetch API.
- Affichage dynamique des plantes sous forme de cartes responsives.
- Ajout, modification et suppression avec confirmation (CRUD).
- Contrôles de saisie par expressions régulières (Regex).
- Tableau de bord : références en stock, quantité totale, valeur du stock en DH et nombre de stocks critiques.
- Alerte de stock critique lorsque la quantité est inférieure ou égale à 5.
- Recherche par nom commun ou scientifique, filtre par catégorie et tri par nom, prix ou quantité.
- Consultation de la météo actuelle par ville : température, vent et précipitations via Open-Meteo.
- Sauvegarde de l'inventaire dans le `localStorage` du navigateur.
- Interface responsive adaptée aux différentes tailles d'écran.

## Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| HTML5 | Structure de l'interface |
| Tailwind CSS | Mise en page et styles responsives |
| JavaScript Vanilla (ES6+) | DOM, CRUD, calculs, événements et validation |
| JSON | Données initiales de l'inventaire |
| Fetch API / async / await | Requêtes asynchrones |
| Open-Meteo | Géocodage et météo actuelle |
| LocalStorage | Persistance locale de l'inventaire |
| Font Awesome | Icônes |
| Git / GitHub / Jira | Versionnement et gestion du projet |

## Installation et lancement

Prérequis : Git, un navigateur moderne, une connexion Internet pour les CDN et l'API météo, et un serveur HTTP local (par exemple Live Server dans VS Code).

```bash
git clone https://github.com/younes-ettaya/FloraDesk.git
cd FloraDesk
```

Ouvrir le dossier dans VS Code, puis lancer le fichier HTML principal avec Live Server. Ne pas ouvrir directement le fichier via `file://`, car le chargement JSON peut être bloqué.

Alternative, si Python 3 est installé :

```bash
python -m http.server 8000
```

Ouvrir `http://localhost:8000/`. Le fichier principal doit être nommé `index.html` et le chemin JSON doit être `./data/plants.json` pour ce lancement depuis la racine.

## Structure du projet

```text
FloraDesk/
├── asset/              # Images et ressources visuelles
├── data/
│   └── plants.json     # Inventaire initial
├── screenshots/        # Captures de la documentation
├── index.html          # Page principale (nom recommandé)
├── script.js           # Logique de l'application
├── tailwind.config.js  # Configuration Tailwind
├── .gitignore
└── README.md
```

## Captures d'écran

Les captures illustrent un état de démonstration de l'application ; les valeurs évoluent selon l'inventaire et la météo.

### Tableau de bord — Desktop

![Tableau de bord desktop](screenshots/descktop.webp)

### Tableau de bord — Tablette

![Tableau de bord tablette](screenshots/tablet.webp)

### Météo de la pépinière

![Widget météo](screenshots/meteo.webp)

### Recherche, filtrage et tri

![Catalogue des plantes](screenshots/recherche.webp)

### Ajout d'une plante

![Formulaire d'ajout](screenshots/ajouter.webp)

### Modification d'une plante

![Formulaire de modification](screenshots/modification.webp)

### Confirmation de suppression

![Confirmation de suppression](screenshots/suppression.webp)

## Fonctionnement technique

Le tableau JavaScript conserve les données de l'inventaire. Les opérations CRUD modifient ce tableau puis actualisent le DOM et les indicateurs. `filter()` sélectionne les plantes, `sort()` ordonne les résultats, `find()` retrouve une référence et `reduce()` calcule les totaux.

La météo utilise deux services : Open-Meteo Geocoding transforme le nom de ville en coordonnées géographiques ; Open-Meteo Forecast récupère les conditions actuelles à partir de ces coordonnées. Le widget présente également une zone de conseil d'entretien.

Les données sauvegardées dans `localStorage` restent propres au navigateur et à l'origine du site. Elles ne sont pas synchronisées entre appareils.

## Vérifications avant livraison


- Tester le responsive à 375, 768 et 1440 px et la navigation clavier.
- Tester la validation à la saisie et à l'enregistrement (nom invalide, prix négatif, quantité non entière).
- Tester les opérations CRUD, les KPIs et le seuil de stock critique.
- Tester les recherches sans résultat et la combinaison filtre/tri.
- Tester une ville inconnue, le chargement et la coupure réseau.
- Vérifier les conseils météo dynamiques et la conservation des données après actualisation.
- Vérifier le chargement du JSON sur GitHub Pages.

Cette liste est un plan de vérification, et non un procès-verbal de tests exécutés.

## Auteur

**Younes ET-TAYA** — Développeur Full-Stack JavaScript en formation à YouCode.

[Profil GitHub](https://github.com/younes-ettaya)
