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
ici je choisis le titre de la page: "achats en ligne". Je le met dans `<head>` car il n'apparaît pas sur la page, il ne vas pas dans le `<body>`.
### Squelettes d'une page HTML
dans une page html, on commence par `<!DOCTYPE html>` pour préciser que le document est html, puis `<html lang="fr">` pour préciser la langue de la page et pour finir, il y a `<head>` et `<body>`
### Balises de base
html sert a structurer et désigner la page, il se met dès le début. head, sert pour se qui ne doit pas être visible sur la page, comme le titre et les styles. Le body est le contraire de head, lui on y met tout ce qui doit apparaître sur la page web, les paragraphes, les images... ensuite de h1 à h6 définit les titres de la page, h1 est le plus grand (plus fort hiérarchiquement) tandis que h6 est le plus petiti (le plus faible). Et pour finir, il y a hr sert a changer de section sur la page.
### Balises d'organisation du contenu
#### Listes
ul (unorganized list) est pour créer une liste à puce qui n'est pas classée. ol (organized list) est pour une liste numérotée, 1,2,3...Et li (list item) se met dans les listes et contient les éléments voulus. Exemple:
```html
<body>
     <ul>
        <li>Lundi</li>
        <li>Mardi</li>
        <li>Mercredi</li>
        <li>Jeudi</li>
        <li>Vendredi</li>
        <li>Samedi</li>
        <li>Dimanche</li>
    </ul>
</body>
```
#### Tableau
table sert à structurer et afficher des données tabulaires donc organiser le tableau, tr sert a définir une ligne horizontal dans un tabeau, td sert a inserer une cellule de données standard dans un tableau, th définir une cellule d'en tête dans un tableau pour les tableau. Le tableau est divisé en 2 partie, thead qui est "le titre" du tableau qui fait tout la longueure et tbody qui et le corps. Exemple:
```html
<body>
    <table>
        <thead>
        <tbody>
            <tr>
                <td>16:30-19h00</td>
                <td>16:30-19h00</td>
                <td>16:30-19h00</td>
                <td>16:30-19h00</td>
                <td>16:30-19h00</td>
                <td>13:15-15:15</td>
                <td>10:00-12:00</td>
            </tr>
            <tr>
                <td>Nathalie</td>
                <td>Nathalie</td>
                <td>Nathalie</td>
                <td>Nathalie</td>
                <td>Nathalie</td>
                <td>Pascal</td>
                <td>Laurent</td>
            </tr>
        </tbody>
        </thead>
    </table>
</body>
```

On peux utiliser `border-collapse` pour coller les cases du tableau. On peux aussi utiliser `margin` pour chosir la marge autour du tableau, `border` pour augmenter l'épaisseur des cases et pour finir, `padding` pour choisir l'espace entre le contenu et les bords des cases. Il y a aussi thead qui regroupe les lignes qui forment l'en-tête d'un tableau, et tbody qui contient les cases qui ne font pas parties de l'en-tête. Exemple:
```html
<head>
    <style>
        body {
            background-color: #93bbfa;
            font-family: Arial, Helvetica, sans-serif;
            text-align: center;
        }

        table {
            margin: 5px auto;
            width: 60%;
        }

        td,
        th {
            border: 2px solid #808080;
            text-align: center;
        }
    </style>
</head>
```
### Balises de structuration de page
nav sert à aller vers d'autres pages ou vers des parties de la page elle-même via des liens. div n'a pas de réel signification, il peut être utilisé avec `class`, `lang` et `title`. header représente le contenu introductif associé à l'élément de structuration ou à l'élément racine de structuration qui lui est le plus proche. footer est le pied de page, il est utilisé a mettre des infos sur l'auteur... main execute le header, le footer et les potentiels aside. section représente une section générique d'un document, regroupe des éléments du même thême. p définit un paragraphe de texte. article représente un contenu autonome et indépendant qui pourrait être distribué ou réutilisé séparément. aside sert à afficher des notes complémentaire des encadrés ou des barres latérales. blockquote définit une citation longue venant d'une source externe.
![schéma](schéma_structure.png)
### Balises de liens et médias
a sert a créer des liens hypertextes en html, on peut l'associer à une photo ou un texte exemple:
```html
<body>
    <a href="https://fr.wikipedia.org/wiki/Water-polo" target="_blank">Waterpolo</a>
</body>
```
ici il sera affiché Waterpolo mais si l'on clique dessus cela nous redirige sur le site. On peut rajouter `target="_blank"` pour ouvrir le lien sur un autre onglet et rajouter `rel="noopener"` pour la sécurité.

img sert a ajouter une image soit par un lien internet soit par un parcour dans un dossier, pour parcourrir il faut faire `../` pour revenir dans le dossier précédent et `/leDossierQuonVeux` pour avancer, alt est la description de l'image pour si elle n'apparaît pas. Exemple:
```html
<body>
    <img src="img/canape/chat2.webp" alt="Chat sur un canapé" id="img2">
</body>
```
 
audio sert à inserer un son. On peut ajouter `controls` affiche le lecteur audio par défaut, `autoplay` fait qu'il se lance automatiquement dès le chargement de la page, `loop` rejoue l'audio en boucle, `muted` coupe le son par défaut. Exemple:
```html
<body>
    <audio controls> <source src="musique.mp3" type="audio/mpeg"> </source>
</body>
```
video est exactement la même chose mais pour les vidéos. `controls` affiche les boutons de lecture, `width` fixe les dimentions en pixel, `poster` affiche une image d'aperçu de la vidéo. Exemple:
```html
<body>
    <video controls width="640" poster="miniature.jpg"> <source src="film.mp4" type="video/mp4"> </source>
</body>
```
## CSS
### Présentation du langage CSS et des concepts clés
### Où déclarer le CSS
pour activer un fichier CSS à un fichier htmls, il faut alles dans le head du html et mettre:
```html
<head>
    <link href="style.css" rel="stylesheet">
</head>
```
#### Inline
les éléments inline se place sur la même ligne, il n'y a pas de retoure à la ligne, comme a, img, audio... Cela peut être changé dans le fichier CSS en faisant:
```css
a{
    display: inline-block;
}
```
block est le contraire et inline-block est un mélange des 2
#### En-tête 
#### Fichier 
### Sélecteurs
#### Balises
pour appliquer un sytle sur une balise via CSS il faut faire pour exemple:
```CSS
h1 {
    color: aqua;
}
```
Là, je choisis tout les h1 et je leurs applique la couleur aqua.
span est un peut comme classe il permet de d'appliquer des styles à un éléments mais cette fois directement dans un texte il s'utilise comme classe en css et se déclare comme ça pour exemple:
```html
<body>
    <p>
        Le prix est de <span class="promo">19.90 CHF</span> au lieu de 29.90 CHF.
    </p>
</body>
```
em et strong sont pour mettre en italique (em) et en gras (strong) dans un bout du texte, il se met comme span dans un texte(p, h1...)
#### Identifiants
les identifiant servent pour choisir qu'une seule balise  et qui la plupart du temps sur un élément unique comme une image. il ne peux être utilisé qu'une fois et se déclare comme ça dans le html:
```html
<body>
    <img id="img1" src="../defisHTML/Défi 1/image1.webp">
</body>
```
puis il est utilisé comme ça dans le CSS:
```css
#img1 {
    width: 100px;
}
```
#### Classes
class est très proche de id mais il peut y en avoir plusieurs différents et est plus utiliser pour des p ou h1 par exemple. Il se déclare comme ça dans le html:
```html
<body>
    <p class="p2">et encore un pour finir</p>
</body>
```
et il est utilisé comme ça dans le CSS:
```css
.p2 {
    text-align: center;
}
```
#### Autres
hover fait que un style s'applique quand l'utilisateur survole l'élément avec sa souris. active sert à appliquer style lorsque l'utilisateur clique sur un élément. focus fait la même chose mais quand un élément est séléctioné. visited est aussi la même chose mais la c'est une fois que l'utilisateur a visité un lien pour exemple. Ils 'appliquent comme ça:
```css
h1:hover{
    border-right: 3px darkcyan solid;
}

p:active{
    text-align: center;
}

p:focus{
    color: gold;
}

a:visited{
    font-style: italic;
}
```
ensuite il y a le sélécteur universel (*) qui sert à tout séléctionner.
```css
* {
    color: blue;
}
```
a b permet de par exemple appliquer le style que sur un élément dans p et dans em, on écrirat donc:
```css
p em {
    text-align: right;
}
```
a + b sert à par exemple appliquer le style à la première balise p après h3, on notera alors:
```css
h3 + p {
    color: black;
}
```
### Polices
pour choisir la police d'écriture il faut farie dans le css (sans sérif désigne qu'il n'y a pas de barres aux éxtrémité des caractères, on peut aussi mettre sérif):
```css
body {
    font-family: arial, Helvetica, sans-serif;
}
```
### Unités et tailles
pour déclarer la taille d'un élément il faut faire:
```css
body {
    font-size: 3px;
}
```
Pour la taille, il est possible de choisir des px (pixels), rem (root em), em (relatif à la taille de police de l'élément parent) et avec des unités réels comme cm.
#### Unités relatives
il y a rem (taille de la police de la page), em (taille de police du parent), ch (largeur d'un caractère), % (pourcentage de la largeur ou hauteur du bloc parent), vw (largeur de la fenêtre), vh / dvh (hauteur de la fenêtre)
#### Unités absolues
px (pixels), cm / mm / in (pouces), pt (points), pc (picas)
### Codification des couleurs
hexadécimal (#RRVVBB), RGB / GVB ex: rgb(255, 0, 0), HSL / TSL (0 à 360°, avec saturation en % et luminosité en %) ou alors les noms de couleures. On déclare comme ça et on peut faire des dégradés
```css
body {
    background: linear-gradient(90deg, #8360c3, aqua);
}

h1 {
    color: #9370DB
}
```
### Flexbox
pour que les flex marche il faut commencer par:
```css
body {
    display: flex;
}
```
ensuite il y a flex-direction qui peut être suivi de row pour aller de gauche à droite, row-reverse pour aller de droite à gauche, column pour aller de haut en bas et column-reverse pour aller de bas en haut:
```css
body {
    display: flex;
    flex-direction: row;
}
```
il y a flex-wrap qui peux être suivi de nowrap pour ne pas passer à la prochaine ligne, wrap pour passer à la prochaine ligne et wrap-reverse pour faire l'inverse:
```css
body {
    display: flex;
    flex-wrap: nowrap;
}
```

### Mediaqueries
### Variables CSS
## Javascript
### Présentation du langage JS et des concepts clés
## Validation / W3C
### Présentation du W3C
W3C sert à définir les standards ouverts du Web pour qu'il reste compatible, accessible et interopérable sur tous les appareils et navigateurs. Il a été fondé par Tim Berners-Lee. La vision de W3C est basée sur 4 valeurs fondamentales du Web. Son statut est organisme international de standardisation à but non lucratif et qui est tout simplement une organisation indépenante dont le but est d'élaborer et de publier des normes techniques, industrielles ou commerciales.

Les 7 membres choisis:
Google LLC: car ils ont développer chrome
Apple Inc: car ils ont développer safari
Microsoft Corporation: car ils sont en charge d'éditer edge
Mozilla: s'occupe de Firefox et Gecko
Inra: membre fondateur de W3C
Igalia: qui s'occupe de logiciel libre
Fraunhofer Gesellschaft: plus grande organisation de recherches appliquées en Europe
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
https://openclassrooms.edu/fr/courses/1603881-creez-votre-site-web-avec-html5-et-css3/8061278-integrez-le-css-dans-la-page-html
