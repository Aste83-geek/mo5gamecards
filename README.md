# MO5 Game Cards
Ouvrir index.html dans un navigateur. Pour GitHub Pages, publier la racine du dépôt.

## Ajouter une carte
Exporter les deux PNG Canva dans images/cartes/recto et verso. Modifier data/cards.js en dupliquant une entrée et en renseignant les chemins front/back. Garder un slug unique et stable. Supprimer la carte fictive. La première carte alimente la couverture.

## Jeu
Les boutons Jouer sont activés pour les jeux configurés. Lors de l’intégration, prévoir une URL permanente par slug pour les QR codes. Ne pas générer les QR définitifs avant de fixer le domaine et le chemin.


## Jouer avec YAME
Les cinq jeux répertoriés sont chargés depuis https://scemino.github.io/yame_wp/ dans une iframe. Une connexion Internet est nécessaire. Le lien de secours ouvre le lecteur dans un nouvel onglet. Mandragore reste désactivé tant qu'une source autorisée et une commande de chargement ne sont pas définies. Aucun fichier de jeu n'est ajouté au dépôt. Tester le chargement, le clavier et le plein écran dans le navigateur après déploiement.

## Remerciements
YAME par scemino : https://github.com/scemino/yame — https://scemino.github.io/yame_wp/ .
