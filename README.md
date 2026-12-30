# TOI, MON SEMBLABLE — Jeu web

## Lancer le jeu
1. Décompressez le dossier.
2. Ouvrez `index.html` dans un navigateur récent (Chrome, Firefox, Edge).
3. Aucune installation ni serveur n'est nécessaire.

## Fichiers
- `index.html` : structure des écrans.
- `style.css` : design responsive et animations.
- `game.js` : scénarios, choix, points, badges, quiz et sauvegarde.

## Fonctionnalités
- Profil local avec prénom/pseudo et avatar.
- 4 mondes, 3 missions par monde (12 situations).
- Choix multiples avec retour pédagogique.
- Progression et points sauvegardés dans le navigateur (`localStorage`).
- Badges, quiz final de 5 questions et bilan.
- Interface responsive pour ordinateur, tablette et téléphone.

## Personnalisation
Les scénarios et les questions sont regroupés au début de `game.js`, dans les tableaux `worlds` et `quiz`.
Les couleurs et la mise en page sont définies dans `style.css`.

## Note
Les progrès sont enregistrés uniquement dans le navigateur et sur l'appareil utilisé. Effacer les données du navigateur peut effacer la progression. Le bouton « Réinitialiser la partie » efface la sauvegarde du jeu.
