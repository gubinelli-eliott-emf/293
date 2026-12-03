# Module 293 - Connaissances professionnelles
Gubinelli Eliott
_Dans ce rapport, privilégiez des exemples concrets sous forme d'extraits de code formattés, accompagnés d'explications concises_
_Les éléments en italiques ne font pas partie de la table des matières, ils sont là uniquement à titre informatifs!_

## Introduction
### Introduction au module
Ce module parle de la création, la publication et l'observation de site web et de l'utilisation de l'html, css et js. Il contiendra aussi un projet.
### Objectifs du module
1. Vérifier la maquette ou le prototype d'interface.
2. Développer un stie web exécutable comme preuve de concept en vue de procéder à une première vérification.
3. Poursuivre le développement de la PoC afin de réaliser un site web finalisé et vérifier que celui-ci respecte les consignes et les directives données.
4. Publier un site sur un serveur web.
## HTML
### Présentation du langage et des concepts clés
### En-têtes des fichiers
```html
<head>
    <title>Achats en ligne</title>
</head>
```
### Commentaires
ici je choisis le titre de la page: "2achats en ligne". Je le met dans `<head>` car il n'apparaît pas sur la page, il ne vas pas dans le `<body>`.
### Squelettes d'une page HTML
dans une page html, on commence par `<!DOCTYPE html>` pour préciser que le document est html, puis `<html lang="fr">` pour préciser la langue de la page et pour finir, il y a `<head>` et `<body>`
### Balises de base
html sert a structurer et désigner la page, il se met dès le début. head, sert pour se qui ne doit pas être visible sur la page, comme le titre et les styles. Le body est le contraire de head, lui on y met tout ce qui doit apparaître sur la page web, les paragraphes, les images... ensuite de h1 à h6 définit les titres de la page, h1 est le plus grand (plus fort hiérarchiquement) tandis que h6 est le plus petiti (le plus faible). Et pour finir, il y a hr sert a changer de section sur la page.
### Balises d'organisation du contenu
#### Listes
ul (unorganized list) est pour créer une liste à puce qui n'est pas classée. ol (organized list) est pour une liste numérotée, 1,2,3...Et li (list item) se met dans les listes et contient les éléments voulus.
#### Tableau
table sert à structurer et afficher des données tabulaires donc organiser le tableau, tr sert a définir une ligne horizontal dans un tabeau, td sert a inserer une cellule de données standard dans un tableau, th définir une cellule d'en tête dans un tableau pour les tableau.

On peux utiliser `border-collapse` pour coller les cases du tableau. On peux aussi utiliser `margin` pour chosir la marge autour du tableau, `border` pour augmenter l'épaisseur des cases et pour finir, `padding` pour choisir l'espace entre le contenu et les bords des cases. Il y a aussi thead qui regroupe les lignes qui forment l'en-tête d'un tableau, et tbody qui contient les cases qui ne font pas parties de l'en-tête.
### Balises de structuration de page
nav sert à aller vers d'autres pages ou vers des parties de la page elle-même via des liens. div n'a pas de réel signification, il peut être utilisé avec `class`, `lang` et `title`. headerreprésente le contenu introductif associé à l'élément de structuration ou à l'élément racine de structuration qui lui est le plus proche. footer, main, section, p, article, aside, blockquote
### Balises de liens et médias
a sert a créer des liens hypertextes en html, on peut l'associer à une photo ou un texte ex: `<a href="https://fr.wikipedia.org/wiki/Water-polo" target="_blank">Waterpolo</a>` ici il sera affiché Waterpolo mais si l'on clique dessus cela nous redirige sur le site, On peux rajouter `target="_blank"` pour ouvrir le lien sur un autre onglet et rajouter `rel="noopener"` pour la sécurité.

 img sert a ajouter une image soit par un lien internet soit par un parcour dans un dossier, pour parcourrir il faut faire `../` pour revenir dans le dossier précédent et `/leDossierQuonVeux` pour avancer, il faut faire ça pour exemple: `<img src="image2.webp" alt="Image 2">` alt est la description de l'image pour si elle n'apparaît pas.
 
  audio sert à inserer un son, il s'écrit comme ça: `<audio controls> <source src="musique.mp3" type="audio/mpeg"> </source>`, `controls` affiche le lecteur audio par défaut, `autoplay` fait qu'il se lance automatiquement dès le chargement de la page. video est exactement la même chose mais pour les vidéos, il s'écrit comme ça: `<video controls width="640" poster="miniature.jpg"> <source src="film.mp4" type="video/mp4"> </source>`, de nouveau c'est vraiment presque la même chose que `<audio>`
## CSS
### Présentation du langage CSS et des concepts clés
### Où déclarer le CSS
#### Inline
#### En-tête <head>
#### Fichier 
### Sélecteurs
#### Balises
#### Identifiants
#### Classes
#### Autres
### Polices
### Unités et tailles
#### Unités relatives
#### Unités absolues
### Codification des couleurs
### Flexbox
### Mediaqueries
### Variables CSS
## Javascript
### Présentation du langage JS et des concepts clés
## Validation / W3C
### Présentation du W3C
_Exemple : sa mission / le fondateur / principes de base / statut de l'organisation / quelques membres_
### Outil de validation
_validateur W3C_
## Publication
### Protocole
### Serveur Web
### Outils de publication
## Conclusion
## Lexique
_élément, balise, attribut, propriété, valeur,..._
## Sources
