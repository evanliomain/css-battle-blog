---
title: "La bordure grandit avec la police : deux blocs reliés par un U en 162 caractères"
ref: 2025-07-19
permalink: /fr/2025/07/19/la-bordure-grandit-avec-la-police/
description: "Comment une bordure de 5ch partagée par html, body et p, et une police plus grande sur p, dessinent les blocs et le U de la cible CSS Battle du 19 juillet 2025."
target: /assets/targets/2025-07-19.png
target_url: https://cssbattle.dev/play/jMQhLYgZgAqjEBG95Ea0
colors: ["#b6ebe7", "#5f2bb7", "#9382e4"]
player: h_blierzt
chars: 162
score: 685.41
match: 100
code: |
  .<p> <stylE>&{box-shadow:0 5ch}*{margin:70 120;color:#9382E4;border-inline:solid 5ch;*{background:#B6EBE7;margin:0-135;*{color:5F2BB7;margin:8%-40 0;font:3lh/5pc'
---

La cible du 19 juillet montre deux blocs violet foncé sur un fond turquoise pâle. Des carrés d'un violet plus clair dépassent au-dessus et en dessous de chacun, et une forme en U relie les deux blocs par le bas. H_Bliertz donne les mêmes bordures latérales à html, body et p. Elles font 5ch de large, elles suivent donc la police : 40px sur html et body, 135px sur p, qui a une police plus grande. L'ombre de html ferme le U.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes et l'ombre.

{% include animations/2025-07-19.html lang=page.lang %}

## Le code, aéré

```css
.<p>&nbsp;                      /* un point dans body, un espace insécable dans p */
<stylE>
& {                             /* html */
  box-shadow: 0 5ch             /* la même boîte, 40px plus bas */
}
* {                             /* html, body et p */
  margin: 70 120;               /* html : 160 × 160px */
  color: #9382E4;               /* pour le texte, les bordures et l'ombre */
  border-inline: solid 5ch;     /* à gauche et à droite : 40px, 135px sur p */
  * {                           /* body et p */
    background: #B6EBE7;
    margin: 0-135;              /* body : 350 × 160px */
    * {                         /* p */
      color: 5F2BB7;            /* #5f2bb7, pour ses bordures aussi */
      margin: 8%-40 0;          /* 350px de large, à y = 109,6 */
      font: 3lh/5pc'            /* police de 54px, ligne de 80px */
```

## Comment ça marche

### 1. Trois boîtes, trois niveaux

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

Les règles sont imbriquées de la même façon. Le premier `*` vise tous les éléments. Le deuxième vise ce qui est dans un autre élément, donc body et p. Le troisième descend encore d'un niveau : parmi les trois boîtes, il ne vise que p.

Dans mon Chrome, je mesure :

| | x | y | taille | bordures latérales |
| --- | --- | --- | --- | --- |
| html | 120 à 280 | 70 à 230 | 160 × 160px | 40px |
| body | 25 à 375 | 70 à 230 | 350 × 160px | 40px |
| p | 25 à 375 | 109,6 à 189,6 | 350 × 80px | 135px |

p est peint de y = 110 à y = 190.

### 2. html fait les branches du U

120px de chaque côté laissent 400 − 2 × 120 = 160px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 70 = 160px.

`border-inline` ne règle que les bordures gauche et droite. `5ch` fait cinq fois la largeur d'un 0. Dans la police par défaut, Times à 16px dans mon Chrome, un 0 fait 8px de large : les bordures font 40px. Aucune couleur n'est donnée, elles prennent donc celle du texte, `color`.

### 3. L'ombre fait le bas du U

`box-shadow:0 5ch` descend l'ombre de 40px, sans flou et sans couleur : elle prend aussi `color`. L'ombre est la même boîte de 160 × 160px, de y = 110 à y = 270.

Une ombre n'est jamais peinte sous sa propre boîte, même quand la boîte est transparente. Rien ne se voit donc entre les deux branches. Il ne reste que les 40px du bas, de y = 230 à y = 270, sur les 160px de large. Ils relient les deux bordures.

### 4. body fait les barres extérieures

Il reste 80px entre les bordures de html. Avec -135px de chaque côté, body fait 80 + 2 × 135 = 350px de large. En mode quirks, il remplit aussi la hauteur de html. Ses bordures de 40px sont les deux barres extérieures.

body a un fond, mais html n'en a pas. Dans ce cas, le fond de body va à tout le canevas, derrière html, et body lui-même reste transparent. Les branches du U restent visibles.

### 5. Le point pousse p vers le bas

Le point est du texte dans body. Il occupe une ligne en haut, de 18px de haut dans mon Chrome. La marge du haut de p fait 8 % de l'intérieur de body, large de 270px : 21,6px. p commence à 70 + 18 + 21,6 = 109,6.

Le point a un deuxième rôle : il sépare la marge de p de celle de body. Sans lui, les deux marges fusionnent, et body commence lui aussi à y = 91,6.

Sur les côtés, les -40px rendent p aussi large que body : 270 + 2 × 40 = 350px.

### 6. La police plus grande élargit la bordure

`font:3lh/5pc'` ne s'applique qu'à p. `lh` est une hauteur de ligne. Dans une taille de police, c'est celle du parent : 18px dans body. La police de p fait donc 3 × 18 = 54px. Un 0 fait maintenant 27px de large, et le même `5ch` donne 5 × 27 = 135px.

p a sa propre couleur, ses bordures sont donc violet foncé. Elles couvrent au passage celles de body et de html.

### 7. Une ligne de 80px, grâce à l'espace insécable

`5pc` fait 5 × 16 = 80px : la hauteur d'une ligne de p. Mais un p vide n'a pas de ligne. Entre `<p>` et la balise style, il y a un espace insécable (U+00A0). Il compte comme du texte, p a donc sa ligne, et il fait 80px de haut.

`font` demande aussi le nom d'une police. Le `'` à la fin ouvre une chaîne qui n'est jamais fermée, le nom est donc vide. Aucune police ne porte ce nom, et mon Chrome revient à sa police par défaut, Times. C'est important, car la police fixe la largeur du 0 : avec Arial, les bordures font 150px de large.

### 8. Sur la cible

| | x | y | couleur |
| --- | --- | --- | --- |
| blocs foncés | 25 à 160, 240 à 375 | 110 à 190 | violet foncé |
| carrés du haut | 25 à 65, 120 à 160, 240 à 280, 335 à 375 | 70 à 110 | violet clair |
| carrés du bas | les quatre mêmes | 190 à 230 | violet clair |
| bas du U | 120 à 280 | 230 à 270 | violet clair |

Le vide turquoise entre les deux blocs foncés est l'intérieur de p, large de 350 − 2 × 135 = 80px.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Sans la police (148 caractères), p a les bordures de 40px et la ligne de 18px des autres boîtes, et 20 160 pixels changent.
- `font` règle la bordure et la hauteur de p d'un seul coup. Avec `height:80;border-width:0 135` et sans l'espace insécable, la même image prend 176 caractères. Avec `font-size:3lh;line-height:5pc`, elle en prend 178.
- Sans le `'` (161 caractères), `font` n'a pas de nom et elle est ignorée : les mêmes 20 160 pixels changent. Avec une lettre comme nom, il faut un espace devant, et `3lh/5pc a` donne la même image en 163 caractères.
- Le `'` n'est pas fermé, `font` doit donc venir en dernier. Si elle passe avant `margin`, il faut fermer la chaîne, et la même image prend 163 caractères.
- `5ch` doit être une unité de police. Avec `solid 40px` (163 caractères), p a lui aussi des bordures de 40px, et 15 200 pixels changent.
- Les couleurs passent par `color`. Avec `#9382E4` dans l'ombre et dans la bordure, et `border-color:5F2BB7` sur p, il faut 169 caractères, et seul le point change : il devient noir.
- `5F2BB7` n'a pas de `#`, le mode quirks l'accepte dans `color`. Avec le `#`, la même image prend 163 caractères. `#9382E4` garde le sien : CSS lit `9382E4` comme un nombre, 9382 suivi de quatre zéros. Sans le `#` (161 caractères), la déclaration est ignorée, et tout le violet clair devient noir.
- L'espace insécable ne peut pas être un espace ordinaire. Avec un espace ordinaire (162 caractères aussi), p fait 0px de haut, body perd 21,6px, et 23 360 pixels changent. Écrit `&nbsp;`, il donne la même image en 167 caractères.
- Sans le point (161 caractères), body et p commencent à y = 91,6, et 11 487 pixels changent.
- Le dernier 0 de `margin:8%-40 0` retire la marge du bas de p. Sans lui (160 caractères), body s'arrête 21,6px plus haut, et 1 760 pixels changent.
- L'ombre reste sur html seulement. Sur `*` (160 caractères), body et p en ont une aussi, et 22 100 pixels changent.
- Le fond est dans la deuxième règle. S'il passe dans le premier `*` (162 caractères aussi), html a un fond, body garde le sien et cache les deux branches : 6 400 pixels changent.
- Les règles sont imbriquées. Avec `*{`, `* *{` et `p{` écrites côte à côte, la même image prend 164 caractères.
- `3lh` prend un caractère de moins que `54px`, et `5pc` un de moins que `80px`. Chacune de ces deux valeurs donne la même image en 163 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 171 caractères.
- Rien n'est fermé à la fin. Avec `'}}}</style>` en plus, la même image prend 173 caractères.

## Si vous l'essayez chez vous

Copiez le code avec son espace insécable : certains éditeurs le remplacent par un espace ordinaire.

Dans mon Chrome (version 159 au moment d'écrire), les formes sont au pixel près. Il y a deux petites différences. Le point est visible : il peint 7 pixels, vers x = 67 et y = 83, que la cible n'a pas. Et le violet foncé de la cible est `#5e2bb7`, à un cran du `#5f2bb7` du code.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 66 066 pixels changent. Ajouter les `px` et le `#` ne suffit pas : html et body ne font que 119,6px de haut, et 12 800 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
