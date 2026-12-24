---
title: "Une fenêtre poussée hors de vue : une pellicule et un carré en 148 caractères"
ref: 2026-02-27
permalink: /fr/2026/02/27/une-fenetre-poussee-hors-de-vue/
description: "Comment un seul dégradé conique, donné à html et à body, dessine une pellicule à fenêtres roses sur l'un et un carré bleu uni sur l'autre : la cible CSS Battle du 27 février 2026."
target: /assets/targets/2026-02-27.png
target_url: https://cssbattle.dev/play/Nb1gqRH1J6nX4A3kTDLQ
colors: ["#db5ead", "#112299"]
player: h_blierzt
chars: 148
score: 697.6
match: 100
code: |
   <style>*{margin:5%70;outline:solid 89q#DB5EAD;background:conic-gradient(at 33%5ch,#DB5EAD,25%,#129 0)0-50%/23.1%60px;*{margin:50%-700%0 50%;zoom:.6
---

La cible du 27 février montre une pellicule bleu foncé sur du rose, pliée en L le long du haut et de la gauche, avec sept fenêtres carrées roses. Un carré bleu plein est posé en bas à droite. H_Bliertz dessine les deux avec le même dégradé en tuiles. Sur html, la tuile est petite, et ses quarts roses sont les fenêtres. body fait 1950px de large, donc sa tuile est large aussi : la partie rose commence après le bord droit de l'image, et on ne voit que du bleu uni.

Avec la **Vue large**, on voit les fenêtres roses de body, à droite du canevas. Avec les **Couleurs pédagogiques**, chaque fond et chaque contour a sa propre couleur.

{% include animations/2026-02-27.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;<style>                      /* un vrai espace insécable : 1 caractère */
* {                                /* html, head, body, style */
  margin: 5% 70;                   /* html : 260 × 260px en (70 ; 20) */
  outline: solid 89q #DB5EAD;      /* html : 84px, body : 50px */
  background:
    conic-gradient(
      at 33% 5ch,                  /* le centre, dans la tuile */
      #DB5EAD, 25%,                /* rose pour le premier quart de tour */
      #129 0                       /* puis bleu foncé, avec un bord net */
    )
    0 -50%                         /* position */
    / 23.1% 60px;                  /* tuile : 60,06 × 60px sur html */
  * {                              /* head, body, style */
    margin: 50% -700% 0 50%;       /* body : 1950 × 130px en (200 ; 150) */
    zoom: .6                       /* body : les px, q et ch rétrécissent, pas les % */
```

## Comment ça marche

### 1. Un carré et une très longue bande

Il n'y a pas de doctype, donc la page est en mode quirks. Un `70` tout seul dans une marge est lu en px, et html et body s'étirent sur la hauteur de la fenêtre.

`margin:5%70`, c'est 5 % des 400px de largeur en haut et en bas, soit 20px, et 70px sur les côtés. html fait 260 × 260px, en (70 ; 20). C'est la boîte qui entoure tout le dessin.

Le `*` imbriqué donne une autre marge à body. Tous ses pourcentages sont pris sur la largeur de html, 260px :

- **Haut et gauche**, `50%` : 130px. body commence en (200 ; 150), le coin du carré plein.
- **Droite**, `-700%` : -1820px. body fait 260 - 130 + 1820 = 1950px de large. Il sort du canevas et finit en x = 2150.
- **Bas**, `0` : body remplit le reste de html, 260 - 130 = 130px.

head et style reçoivent les mêmes règles, mais ils ne sont pas affichés.

### 2. À quoi sert l'espace insécable

Pour l'analyseur HTML, un espace insécable n'est pas un blanc. Il ouvre body et y reste comme du texte, et le `<style>` arrive dans body lui aussi.

Sans lui, le `<style>` va dans head et body est vide. body garde la même boîte, mais html grandit de la marge haute de body : il fait 260 + 130 = 390px de haut. Avec une marge haute de `20%`, il fait 260 + 52 = 312px. Les tuiles de html sont placées d'après sa hauteur, donc elles bougent.

Un seul espace insécable suffit : html fait de nouveau 260px de haut, et rien ne se voit.

### 3. Une tuile, un quart rose

Sur html, `23.1%60px` donne une tuile de 60,06 × 60px. Le dégradé tourne autour d'un point placé en `33%5ch`. 33 % de 60,06 font 19,82px. 1ch vaut 8px dans la police par défaut, donc 5ch font 40px.

Un dégradé conique part du haut et tourne dans le sens des aiguilles d'une montre. Ici, il se lit comme ça :

- `#DB5EAD` commence à 0.
- `25%` seul, entre deux couleurs, est une indication. Il place le milieu du fondu.
- `#129 0` ne peut pas revenir avant l'indication, donc il se cale à 25 %.

Il ne reste pas de place pour un fondu après l'indication. Le rose s'arrête net à 25 %, soit un quart de tour, et le reste est bleu. `#DB5EAD 25%,#129 0` donne la même image avec la même longueur.

Le quart rose va du centre jusqu'au coin en haut à droite de la tuile : 40,24 × 40px. C'est une fenêtre, avec 20px de bleu à sa gauche et en dessous.

### 4. Les rangées et les colonnes

La tuile se répète dans les deux sens. Le fond de html est peint sur tout le canevas, mais ses tuiles sont placées à partir de la boîte de html.

En largeur, la position est `0` : une tuile commence en x = 70. Les fenêtres commencent en x = 89,82, puis tous les 60,06px.

En hauteur, la position est `-50%` de la place restante, 260 - 60 = 200px. Cela fait -100px, donc une tuile commence en y = 20 - 100 = -80. Les suivantes sont en -20, 40, 100, 160 et 220. Les fenêtres sont en haut de leur tuile. Au-dessus de la première rangée entière, les 20px visibles dans html sont le bas bleu d'une tuile.

À ce stade, html est une grille complète de 4 × 4 fenêtres.

### 5. La même tuile, trop large

body a le même fond. `zoom:.6` réduit ses longueurs, mais pas ses pourcentages :

- `60px` donne 36px, et `5ch` donne 24px.
- `23.1%` est pris sur la largeur de body : 0,231 × 1950 = 450,45px.
- `33%` de cette tuile font 148,65px.

La tuile de body commence donc par 148,65px de bleu uni. Sa première fenêtre rose commence en x = 200 + 148,65 = 348,65, et le carré de la cible s'arrête en x = 330. Les fenêtres existent, mais 18,65px trop à droite pour être vues.

body est peint par-dessus html, donc son bleu cache aussi les fenêtres de html qui sont dessous.

### 6. Deux contours finissent l'image

Un contour se dessine à l'extérieur de sa boîte, et les contours sont peints après les fonds. `89q`, ce sont 89 quarts de millimètre, soit 84,09px. Chrome le dessine sur 84px.

**Le contour de html** va de x = -14 à 414 et de y = -64 à 364. Il couvre tout ce qui est hors de la boîte de html sur le canevas. Il passe aussi sur body, et le coupe en x = 330. Il reste un carré de 130 × 130px.

**Le contour de body** est réduit par le zoom : 0,6 × 84,09 = 50,46px, dessinés sur 50px. Il couvre le canevas à partir de x = 150 et de y = 100, tout autour de la boîte de body. Il y cache les fenêtres de html, et il fait l'espace rose entre la pellicule et le carré.

De html, il reste le L : 80px de haut en haut, 80px de large à gauche. Il reste quatre fenêtres dans la rangée, et trois de plus dans la colonne.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Un seul fond pour deux formes. Ce sont les `%` du centre et de la tuile qui le permettent. Avec `at 20px 5ch` (150 caractères), le rose de body commence à 12px de son bord gauche, et 10 030 pixels changent. Avec une tuile de `60px 60px` (148 caractères), des fenêtres apparaissent aussi dans le carré, et 7 530 pixels changent.
- `-700%` doit juste être assez grand. Avec `-600%`, body fait 1690px de large, sa partie bleue fait 128,83px, et 170 pixels changent sur le bord droit du carré. Sans la grande marge, `margin:50%0 0 50%` (145 caractères) donne à body des tuiles de 30px : des fenêtres remplissent le carré, et 7 310 pixels changent.
- Un seul contour pour deux épaisseurs. Sans `;zoom:.6` (140 caractères), le contour de body fait 84px lui aussi. La pellicule n'a plus que 46px d'épaisseur, et 9 840 pixels changent.
- `89q` est le nombre entier de `q` qui convient. `88q` donne 49px sur body, et 120 pixels changent. `90q` donne 51px, et 361 pixels changent. `84px` donne la même image en 149 caractères.
- L'espace insécable coûte un caractère. Sans lui (147 caractères), les rangées montent de 5px, et 4 580 pixels changent. Un espace simple (148 caractères) est ignoré par l'analyseur, et les mêmes 4 580 pixels changent. Une lettre `a` garde html à 260px, mais elle se voit : 18 pixels changent.
- `0-50%` prend 5 caractères. Avec `0 20px`, la même image en demande 149. Avec `0` seul (144 caractères), la position verticale est 50 %, les rangées sont décalées de 20px, et 15 120 pixels changent.
- La décimale de `23.1%` est nécessaire. Avec `23%` (146 caractères), la tuile fait 59,8px de large, et 680 pixels changent.
- `5ch` est plus court que `40px`, et `5%70` est plus court que `20 70`. Chacun de ces remplacements demande 149 caractères pour la même image.
- `#129`, c'est `#112299`. La forme longue demande 151 caractères.
- Un `%` termine un nombre, et un `#` commence une nouvelle valeur : il ne faut pas d'espace dans `5%70` ni dans `89q#DB5EAD`. Un espace à l'un de ces endroits donne 149 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 158 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome, mon rendu du code officiel diffère de la cible sur 560 pixels, avec la même règle que dans les notes de golf. Ils sont tous dans huit colonnes de 1px de large, le long des bords verticaux des fenêtres roses de html. La dernière colonne est en x = 329, à côté d'une fenêtre cachée par le contour de html. La tuile fait 60,06px de large et son centre est à 19,82px, donc ces bords tombent entre deux pixels, et Chrome y mélange les deux couleurs. Avec un centre à 20px, une tuile de 60px tout juste et un `#129` uni sur body, plus aucun pixel ne diffère. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
