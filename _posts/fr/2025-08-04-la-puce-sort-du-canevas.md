---
title: "La puce sort du canevas : un H jaune pâle coupé en deux en 168 caractères"
ref: 2025-08-04
permalink: /fr/2025/08/04/la-puce-sort-du-canevas/
description: "Comment trois boîtes encadrées et un élément de liste étiré dessinent le contour en H de la cible CSS Battle du 4 août 2025."
target: /assets/targets/2025-08-04.png
target_url: https://cssbattle.dev/play/XQCTM05gTxnoXXDMQ3rt
colors: ["#d94e4e", "#ebe780"]
player: jrojko
chars: 168
score: 680.66
match: 100
code: |
  <img><img><li><style>*{background:#D94E4E}&,img{margin:110;border:solid 5vw#EF8D}img{margin:-128-532-120%152;padding:120 30;border-radius:62q 52q 52q 62q}li{scale:4 2.2
---

La cible du 4 août montre le contour d'un grand H jaune pâle sur un fond rouge. Ses bouts sont ronds, et une bande rouge le coupe en deux sur toute la largeur. Juraj Rojko dessine trois cadres fermés avec la même bordure : un sur html, deux sur des images vides. Un élément de liste, rouge et vide, est ensuite étiré par-dessus. Il fait la coupure, et sa propre puce se retrouve hors du canevas.

Les **Couleurs pédagogiques** permettent de distinguer les trois cadres et l'élément de liste, et la **Vue large** montre où part la puce.

{% include animations/2025-08-04.html lang=page.lang %}

## Le code, aéré

```css
<img><img>                         /* deux images vides, un cadre chacune */
<li>                               /* une ligne vide, avec sa puce */
<style>
* { background: #D94E4E }          /* le canevas, et la couleur qui cache */
&, img {                           /* html et les deux images */
  margin: 110;                     /* html : 180 × 80px */
  border: solid 5vw#EF8D           /* 20px, jaune translucide */
}
img {
  margin: -128-532-120%152;        /* remplace les 110 */
  padding: 120 30;                 /* les images : 100 × 280px */
  border-radius: 62q 52q 52q 62q   /* plus rond à gauche */
}
li {
  scale: 4 2.2                     /* 124 × 18px devient 496 × 39,6px */
```

## Comment ça marche

### 1. Une bordure, trois cadres

En dehors de toute autre règle, `&` vise html. `&,img` donne donc la même bordure à html et aux deux images. `5vw` fait 5 % des 400px du canevas : 20px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 110 à 290 | 110 à 190 | 180 × 80px |
| première image | 290 à 390 | 10 à 290 | 100 × 280px |
| seconde image | 10 à 110 | 10 à 290 | 100 × 280px |

La taille de html vient de ses marges. En largeur, 400 − 2 × 110 = 180px. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit aussi la hauteur de la fenêtre : 300 − 2 × 110 = 80px.

Les images n'ont pas de fichier, donc pas de contenu. Toute leur taille vient du padding et de la bordure : 2 × 30 + 2 × 20 = 100px, et 2 × 120 + 2 × 20 = 280px.

Les trois cadres se touchent à x = 110 et x = 290, mais ne se superposent jamais. C'est important, car le jaune est translucide : `#EF8D` laisse passer un peu de rouge. Chaque bordure n'a que du rouge derrière elle, la couleur est donc la même partout. Dans mon Chrome, c'est `#ebe780`.

### 2. Une marge qui fait reculer l'image suivante

La marge des images se lit dans cet ordre : -128px en haut, -532px à droite, -120 % en bas, 152px à gauche.

body garde sa marge par défaut de 8px. Il commence à x = 138 et y = 138, à l'intérieur de la bordure de html, et fait 124px de large.

- À gauche, 138 + 152 = 290 : la première image commence là.
- En haut, 138 − 128 = 10.
- Sur une ligne, une image prend 152 + 100 − 532 = -280px. La suivante commence donc 280px plus à gauche, à x = 10.

C'est pour cela que -532 est si grand. Il doit annuler l'image, sa marge gauche, et les 280px entre les deux cadres.

### 3. Une marge du bas pour l'élément de liste

La marge du bas décide de la place de li. Un pourcentage dans une marge se compte sur la largeur du parent, ici body : 120 % de 124px font 148,8px. En hauteur, une image prend -128 + 280 − 148,8 = 3,2px. La ligne qui contient les deux images ne fait que 3,2px de haut.

li vient juste en dessous. Il fait 18px de haut, et mon Chrome le peint de y = 141 à y = 159. Son milieu est à y = 150, le milieu du canevas.

### 4. Des coins qui demandent trop

`62q` fait 58,6px et `52q` fait 49,1px. Ensemble, cela donne 107,7px, pour un côté de 100px. Le navigateur réduit alors tous les coins du même facteur, 100 / 107,7. Il reste 54,4px et 45,6px. Les deux courbes se rejoignent, sans partie plate entre elles.

Les grands coins sont à gauche dans les deux images. Celle de droite est une copie, pas un reflet.

### 5. La puce donne sa hauteur à la ligne

li ne contient pas de texte. Mais un élément de liste a une puce, et ici elle se place dans la ligne. Cela suffit pour faire une ligne de 18px. Avec un `<p>` à la place de li, la boîte n'a pas de hauteur, et rien ne coupe les cadres.

`scale:4 2.2` étire li depuis son centre, en (200 ; 150). Il passe de 124 × 18px à 496 × 39,6px, de x = -48 à x = 448. Il couvre tout ce qui est jaune entre les deux moitiés : quatre côtés des images et les deux côtés de html.

Ce `scale` fait deux autres choses :

- Il met li devant. Sans lui, le fond d'un bloc est peint avant les images de la ligne précédente. Avec un `<p>` et `margin:-10-188;height:40`, qui font une bande de 500px de large sans `scale`, les images restent devant et ne sont pas coupées.
- Il éloigne la puce. À sa taille normale, la puce est un point noir de 5px de large, à x = 138, bien à l'intérieur du canevas. Elle est au bout gauche de la ligne, elle se déplace donc avec lui. Pour voir où elle va, j'ai décalé toute la page de 70px : une fois étirée, elle est dessinée de x = -48 à x = -28.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| moitié haute | 10 à 390 | 10 à 130 |
| bande rouge | 0 à 400 | 130 à 170 |
| moitié basse | 10 à 390 | 170 à 290 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `&,img` partage la bordure. Écrite une fois pour html et une fois pour les images, la même image prend 186 caractères.
- `margin:110` est dans la règle partagée alors qu'il ne sert qu'à html : les images le remplacent par leur propre marge. Avec une règle à part, `&{margin:110}`, la même image prend 170 caractères.
- `5vw` prend un caractère de moins que `20px`. Avec `20px`, la même image prend 169 caractères.
- `#EF8D` est une couleur translucide courte. La couleur opaque qu'elle donne ici, `#EBE780`, prend deux caractères de plus.
- `<li>` arrive avec une hauteur. Un `<p>` avec le même `scale` prend 166 caractères, mais il ne coupe rien, et 5 434 pixels changent.
- 4 est la largeur qu'il faut à li. Avec `scale:3 2.2` (168 caractères aussi), li fait 372px de large : les côtés extérieurs ne sont pas coupés en entier, la puce apparaît dans le canevas, et 698 pixels changent.
- La seconde valeur est nécessaire aussi. Avec `scale:4` (164 caractères), la bande fait 72px de haut, et 9 120 pixels changent.
- `scale` est une propriété à part entière. Avec `transform:scale(4,2.2)`, la même image prend 179 caractères.
- La marge du bas garde li au milieu. Avec `0` (166 caractères), li descend et html devient plus haut : 12 986 pixels changent.
- Il faut les quatre rayons. Avec `62q` seul (156 caractères), les deux côtés sont aussi ronds l'un que l'autre, et 2 356 pixels changent. Avec `62q 52q` (160 caractères), les coins du bas sont inversés, et 1 762 pixels changent.
- Les signes moins et le `%` séparent les valeurs de la marge. Avec les trois espaces, `-128 -532 -120% 152`, la même image prend 171 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 182 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 177 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 29 810 pixels diffèrent de la cible, mais 28 552 d'entre eux de 3 niveaux sur 255 au plus. C'est le jaune : `#ebe780` ici, `#ebe77e` sur la cible. Parmi les 1 258 autres, 1 018 sont le long des coins ronds, à moins de 2px du bord. Les 240 derniers sont sur les rangées y = 130 et y = 169 : la bande fait 39,6px de haut ici et 40px sur la cible, il y reste donc un peu de jaune.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 39 313 pixels changent. Ajouter `px` ne suffit pas : 17 224 pixels changent encore. Le juge de CSS Battle donne 100 % au code officiel.
