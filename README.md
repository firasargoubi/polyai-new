## processus de développement chez PolyAI
Bienvenue dans l'équipe! 

## Dépendances
Il faut que vous installiez tout ça sur votre ordinateur avant de commencer!

- node.js: https://nodejs.org/en/ (12.18)
- nodemon: https://www.npmjs.com/package/nodemon
- typescript: https://www.typescriptlang.org/#download-links
- vscode: https://code.visualstudio.com/Download
- git bash: https://git-scm.com/downloads
- tslint (il faut vs code avant): https://marketplace.visualstudio.com/items?itemName=ms-vscode.vscode-typescript-tslint-plugin

## Étapes avant de partir le serveur pour la première fois (sinon skippez)
navigez dans la racine du projet (où il y a le fichier package.json) et exécutez cette commande dans un terminal:
`npm install`

## Partir le serveur
executez cette commande dans un terminal (dans le répertoire du projet):
`npm start`

une page s'ouvrira automatiquement à `http://localhost:3000/`

## Run les tests
Exécutez
`npm test`
pour rouler les tests!

## TSLint
Exécuter 
`npm run lint` 
pour lancer TSLint.

Exécuter 
`npm run lint-fix` 
pour régler automatiquement certaines erreurs de lint.

## Convention de nommage
Utilisez le ALL_CAPS pour les constantes.

Utilisez le PascalCase pour les noms de types, les noms de vos composants React et les valeurs d'énumérations.

Utilisez le camelCase pour les noms de fonctions (ceci inclut les hooks), de propriétés et de variables.

Pour créer vos propres hooks utilisez toujours le mot clé use devant. Exemple: useCustomHook

Utilisez le kebab-case pour les noms de fichiers des composants React et vos classes css.

Évitez les abbréviations dans les noms de variables ou de fonctions.

Un tableau/list/dictionnaire devrait avoir un nom indiquant qu'il contient plusieurs objets, par exemple "cars".

On évite de mettre le type de l'objet dans le noms, par exemple on préfère "cars" à "listOfCars" lorsqu'on déclare une liste.

Un objet ne devrait pas avoir un nom qui porte à croire qu'il s'agit d'un tableau.

Vous devez coder dans une langue et une seule. Nous vous recommandons d'écrire votre code en anglais.

Les pull requests et les commits se font aussi en anglais!

## Autres standards

Priorisez le plus possible l'utilisation de [composants fonctionnels](https://fr.reactjs.org/docs/hooks-state.html) et les [hooks](https://fr.reactjs.org/docs/hooks-overview.html)

Préférer utiliser la [composition](https://fr.reactjs.org/docs/composition-vs-inheritance.html) au lieu de l'héritage pour réutiliser du code, sinon, factoriser en plus petits composants

N'utilisez jamais var. Utilisez let et const.

N'utilisez jamais any, que ce soit implicitement ou explicitement.

N'utilisez pas le mot-clé function, utilisez les fonctions anonymes: () => {...}.

Déclarez tous les types de retour des fonctions (incluant void).

Évitez les fonctions qui ont plus d'une responsabilité.

N'utilisez pas de nombres magiques.

N'utilisez pas de chaînes de caractères magiques. Créez vos propres constantes avec des noms explicites.

Une fonction devrait avoir 3 paramètres ou moins.

Évitez la duplication de code.

## Guidelines pour Git
Une seule fonctionnalité par branche.

Une branche fonctionnalité devrait se nommer feature/nom-du-feature.

Une branche correction de bogue devrait se nommer outfix/nom-du-bug.

Les messages de commit doivent être concis et significatifs. Ne mettez pas des messages trop long ou trop courts. On devrait être capable de comprendre ce que le commit fait sans lire les changements.

Vous devez garder le même courriel, peu importe l'ordinateur que vous utilisez.

Nous vous recommandons fortement de suivre le [Github-Flow](https://guides.github.com/introduction/flow/). [Lecture suggérée](http://scottchacon.com/2011/08/31/github-flow.html)

Si vous n'êtes pas familiers avec Git et le fonctionnement des branches, nous vous recommandons fortement d'explorer ce guide intéractif.

## Lecture suggéré
[article sur composants fonctionnels et différentes utilisations](https://www.robinwieruch.de/react-function-component)