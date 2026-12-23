# Site web d’Adeline Poirette

Site vitrine construit avec Docusaurus, React et TypeScript. Il est publié sur GitHub Pages avec le domaine `www.adelinepoirette-psychologue.fr`.

## Prérequis

- Node.js 26.15.1 ou supérieur, requis par la version Docusaurus canary utilisée
- npm

Avec NVM, la commande `nvm use` sélectionne la version indiquée dans `.nvmrc`.

## Installer et lancer le site

Depuis la racine du dépôt, installer les dépendances puis démarrer le serveur local.

```sh
npm ci
npm start
```

Le site est accessible à l’adresse `http://localhost:3000`. Le serveur reste actif jusqu’à son arrêt avec `Ctrl+C`.

## Vérifier et prévisualiser

Vérifier le typage et générer le site statique.

```sh
npm run typecheck
npm run build
```

Prévisualiser le résultat de compilation avec `npm run serve`. Le site généré se trouve dans le dossier `build/`.

## Nettoyer les fichiers générés

Pour supprimer les fichiers de compilation et les caches Docusaurus, lancer la commande suivante.

```sh
npm run clear
```

Cette commande supprime `build/`, `.docusaurus/` et `node_modules/.cache/`.

## Publier sur GitHub Pages

Après les vérifications, publier le site avec la commande suivante.

```sh
npm run deploy
```

La publication est manuelle. Le dépôt ne contient pas de workflow GitHub Actions pour compiler ou publier le site. Le fichier `static/CNAME` conserve le domaine personnalisé dans la version publiée.

## Dépendances et sécurité

Le bloc `overrides` de `package.json` épingle `parse5`, `css-select` et `css-what` sur des versions corrigées, car les plages de dépendances du canary Docusaurus utilisé ne les imposent pas encore. Le chargeur SVGR est désactivé dans `docusaurus.config.ts`, car le site n’importe pas de fichiers SVG comme composants React. Après une mise à jour de Docusaurus, vérifier si ces overrides sont toujours nécessaires.

## Fichiers techniques utiles

- `docusaurus.config.ts` configure le site, ses URL, sa navigation et son sitemap.
- `src/data/navigation.ts` regroupe les liens de navigation et les coordonnées utilisées dans plusieurs composants.
- `src/components/` contient les composants réutilisables et les données structurées.
- `src/theme/` contient les adaptations du thème Docusaurus, dont le pied de page.
- `src/css/` contient les styles globaux.
- `static/` contient les images, le fichier `robots.txt`, la configuration du domaine personnalisé et les redirections HTML des anciennes URL avec barre finale. À mettre à jour si une page change d’adresse.
