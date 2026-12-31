# SportMind AI

SportMind AI est un prototype universitaire de tableau de bord football entièrement en français. Il rassemble les clubs, les matchs, les classements, les statistiques et un assistant conversationnel dans une interface adaptée aux ordinateurs et aux téléphones.

Le design conserve un fond bleu nuit, des accents violets et verts, ainsi que les polices Sora et Manrope.

**Application publiée :** https://sportmind-football-companion.lovable.app

## Données de démonstration et limites

Tous les matchs, scores, classements et statistiques sont des **données de démonstration fictives**, sans lien avec des résultats réels et **sans mise à jour en direct**. Les noms de clubs sont réels, mais les performances présentées ne décrivent pas une saison réelle. Les fiches générales ne constituent pas une source officielle sur les clubs.

L’« Assistant IA » fonctionne avec des règles simples et des mots-clés. **Aucun modèle d’intelligence artificielle, aucune API de résultats sportifs et aucun modèle de pronostics ne sont connectés.** Les exemples de buteurs utilisent des libellés fictifs. Le prototype ne nécessite ni compte utilisateur, ni base de données, ni clé d’API.

## Fonctionnalités

| Page | Fonctionnalités |
| --- | --- |
| Accueil (`/`) | Présentation, résumés de démonstration et accès aux sections et aux clubs. |
| Équipes (`/equipes`) | Sélection parmi Real Madrid, FC Barcelona, Manchester City, PSG et MC Alger ; fiches et performances fictives. |
| Matchs (`/matchs`) | Filtres par statut et équipe ; détails, possession et tirs pour les exemples terminés. |
| Classements (`/classements`) | Ligue fictive de 12 clubs ; tri des colonnes et surlignage d’une équipe. |
| Statistiques (`/statistiques`) | Cinq graphiques : comparaison, profil de jeu, buts par journée, origine des buts et meilleurs buteurs ; indicateurs et légende interactifs. |
| Assistant IA (`/assistant`) | Questions suggérées, messages libres, réponses à mots-clés et effacement de la conversation. |
| À propos (`/a-propos`) | Objectif pédagogique, fonctionnalités, technologies et limites du prototype. |

La navigation principale est disponible sur ordinateur et dans un menu sur téléphone. Les tableaux et certaines listes se consultent par défilement horizontal sur les petits écrans.

## Technologies

- **React 19 et TypeScript** : interface interactive et typage strict.
- **TanStack Start et TanStack Router** : rendu côté serveur et navigation par fichiers.
- **TanStack Query** : fournisseur de gestion des requêtes présent dans l’application.
- **Vite 8** : développement et compilation.
- **Tailwind CSS 4** : styles et adaptation aux tailles d’écran.
- **Recharts** : graphiques interactifs.
- **Lucide React et composants Radix UI** : icônes et composants d’interface.
- **Vitest et Testing Library** : tests automatisés.
- **Bun** : gestion des dépendances, avec le fichier `bun.lock` du projet.

## Installation locale

### Prérequis

- Git.
- Bun installé et disponible dans le terminal.
- Node.js 22.12 ou plus récent si les outils sont exécutés avec Node.js (compatibilité Vite 8).

### Étapes

1. Clonez le dépôt avec son URL depuis votre hébergeur Git, puis ouvrez son dossier. Remplacez les valeurs entre chevrons :

   ```sh
   git clone <URL_DU_DEPOT>
   cd <DOSSIER_DU_PROJET>
   ```

2. Installez les dépendances en conservant le verrouillage du projet :

   ```sh
   bun install --frozen-lockfile
   ```

3. Démarrez l’application :

   ```sh
   bun run dev
   ```

4. Ouvrez l’adresse affichée dans le terminal. Pour demander explicitement le port 8080 :

   ```sh
   bun run dev -- --port 8080
   ```

Aucun secret n’est nécessaire pour les fonctionnalités de démonstration. Le fichier `.env.example` est fourni à titre de référence ; ne placez jamais de secrets réels dans le dépôt.

## Commandes utiles

```sh
bun run test -- --maxWorkers=2  # Tests automatisés
bun run build                 # Compilation de production
bun run preview               # Prévisualisation de la compilation
bun run lint                  # Analyse du code
```

## Organisation du projet

```text
src/routes/           Pages et disposition commune
src/components/site/  Logo, navigation, pied de page et éléments partagés
src/components/ui/    Composants d’interface
src/data/demo.ts      Données de démonstration centralisées
src/lib/assistant.ts  Réponses à mots-clés, sans modèle IA
src/lib/standings.ts  Calcul des points et classement
src/styles.css        Couleurs, polices et styles communs
src/test/             Tests automatisés
```

Le fichier `src/routeTree.gen.ts` est généré automatiquement : ne le modifiez pas manuellement.

## Développement avec Lovable

Projet créé avec [Lovable](https://lovable.dev). Vous pouvez poursuivre les améliorations dans [l’éditeur du projet](https://lovable.dev/projects/c4d2d4af-8b13-4d0d-9702-8b0a68b0f934). La publication de l’application reste une étape distincte de l’enregistrement du code.
