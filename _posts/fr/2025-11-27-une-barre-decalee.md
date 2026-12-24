---
title: "Une barre décalée : une croix entre quatre barres en 156 caractères"
ref: 2025-11-27
permalink: /fr/2025/11/27/une-barre-decalee/
description: "Comment une seule liste de quatre ombres, peinte par quatre boîtes à un quart de tour d'écart, dessine la croix et les quatre barres de la cible CSS Battle du 27 novembre 2025, et comment une police de taille 0 décale une seule barre."
target: /assets/targets/2025-11-27.png
target_url: https://cssbattle.dev/play/rMqWQMFMSfq1MNPY4dgG
colors: ["#3f4869", "#70b7a5"]
player: emohdaziz
chars: 156
score: 690.43
match: 100
code: |
  <dl><p><stYle>*{background:#3f4869;margin:37.5%50%;color:70B7A5;box-shadow:52Q 0 0 26Q,69Q 0 0 26Q,239Q 0 0 1in#3f4869,50vw.6ch 0 95q;rotate:90deg;*{font:0"
---

La cible du 27 novembre montre une croix verte sur un fond bleu ardoise. Elle est faite de quatre blocs autour d'un carré vide. Une barre verte longe chaque côté. Celle du bas n'est pas centrée : elle est 5px plus à gauche que celle du haut. Mohamed Ali dessine un bloc et une barre avec quatre ombres. Quatre boîtes imbriquées reçoivent les mêmes ombres, chacune un quart de tour plus loin que son parent. Un `ch` qui vaut 0 partout sauf sur html décale la barre du bas, et elle seule.

Les **Couleurs pédagogiques** montrent quelle boîte peint quoi, et la **Vue large** montre les ombres de la couleur du fond, qui dépassent du canevas.

{% include animations/2025-11-27.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>                   /* html > body > dl > p : quatre boîtes imbriquées */
<stYle>
* {
  background: #3f4869;    /* le canevas */
  margin: 37.5% 50%;      /* html est un point de 0 × 0 au centre */
  color: 70B7A5;          /* la couleur des ombres qui n'en citent pas */
  box-shadow:
    52Q 0 0 26Q,          /* un carré de 49,13px */
    69Q 0 0 26Q,          /* le même, un peu plus loin : un bloc */
    239Q 0 0 1in#3f4869,  /* un cache, de la couleur du fond */
    50vw .6ch 0 95q;      /* un grand carré, presque tout caché : une barre */
  rotate: 90deg;          /* s'ajoute à la rotation du parent */
  * {                     /* tout ce qui est dans html */
    font: 0"              /* .6ch y vaut 0 */
```

## Comment ça marche

### 1. Quatre points au même endroit

La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc quatre boîtes, l'une dans l'autre : html, body, dl et p.

Une marge en % est une part de la largeur du parent, même en haut et en bas. Pour html, ce sont les 400px du canevas : 50 % font 200px et 37,5 % font 150px. Il ne reste rien pour html, ni en largeur ni en hauteur. C'est un point de 0 × 0 en (200 ; 150), le centre du canevas.

Pour body, le parent est html, large de 0px. 50 % de 0 font 0, body n'a donc pas de marge. Même chose pour dl et p. J'ai mesuré les quatre boîtes : toutes font 0 × 0, en (200 ; 150).

### 2. Deux carrés font un bloc

Sur une boîte de 0 × 0, une ombre avec un étalement est un carré, deux fois plus large que l'étalement. `Q` est un quart de millimètre : 0,945px. Une unité s'écrit en majuscule ou en minuscule, au choix.

Les deux premières ombres ont un étalement de `26Q`, soit 24,57px. Ce sont des carrés de 49,13px. L'un est centré 52Q à droite de la boîte, l'autre 69Q. Ils se chevauchent, et vont ensemble de 24,57px à 89,76px : un bloc de 65,20 × 49,13px.

Le bloc commence à 26Q du centre, et il fait aussi 26Q de haut de chaque côté de l'axe. C'est pour cela que les quatre blocs se touchent par les coins une fois tournés, et laissent un trou carré entre eux.

### 3. Un grand carré et un cache font une barre

La dernière ombre est centrée `50vw` plus à droite, soit 200px. Avec un étalement de `95q`, c'est un carré de 179,53px. Il commence à 110,24px du centre.

La troisième ombre, `239Q 0 0 1in#3f4869`, a la couleur du fond. Son étalement fait 96px et elle commence à 129,83px du centre. Dans une liste d'ombres, la première est au-dessus. Le cache vient avant le grand carré, il le recouvre donc. Il ne reste qu'une barre de 19,59px.

Le cache est un peu plus large que le grand carré, 192px contre 179,53px. Il le cache en entier au-delà de la barre, même quand le carré est décalé de 4,8px.

### 4. Les rotations s'ajoutent

`rotate:90deg` s'applique à chaque boîte, et une boîte tourne aussi avec son parent. html est donc tourné de 90°, body de 180°, dl de 270°, et p de 360°, un tour complet. Les quatre tournent autour du même point, et leurs ombres tournent avec :

| | rotation | côté |
| --- | --- | --- |
| html | 90° | bas |
| body | 180° | gauche |
| dl | 270° | haut |
| p | 360° | droite |

J'ai donné une couleur à chaque boîte pour le vérifier. Le cache d'une boîte ne touche jamais le bloc ni la barre d'une autre.

### 5. Une barre décalée

Le grand carré a aussi un décalage vertical : `.6ch`. `ch` est la largeur d'un 0 dans la police de la boîte. Sur html, dans mon Chrome, la police fait 16px et `.6ch` fait 4,8px. Avant la rotation, c'est un décalage vers le bas. Après un quart de tour, le bas devient la gauche. La barre du bas part vers la gauche.

`*{font:0"` est imbriqué dans la première règle, il vise donc tout ce qui est dans html, mais pas html. Dans body, dl et p, la police fait 0, `.6ch` vaut 0, et les barres restent centrées.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barre du haut | 110 à 290 | 20 à 40 | 180 × 20px |
| barre du bas | 105 à 285 | 260 à 280 | 180 × 20px |
| barre de gauche | 70 à 90 | 60 à 240 | 20 × 180px |
| barre de droite | 310 à 330 | 60 à 240 | 20 × 180px |
| blocs du haut et du bas | 175 à 225 | 60 à 125, 175 à 240 | 50 × 65px chacun |
| blocs de gauche et de droite | 110 à 175, 225 à 290 | 125 à 175 | 65 × 50px chacun |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `<dl><p>` ajoute deux boîtes imbriquées en 7 caractères. Avec `<p>` seul (152 caractères), il y a trois boîtes, le bloc et la barre de droite manquent, et 6 912 pixels changent. Avec `<p><p>` (155 caractères), le second p ferme le premier. Ils sont côte à côte dans body, tous les deux à 270°, et la partie droite manque toujours.
- Un seul `rotate:90deg` suffit pour quatre directions. Sans lui (143 caractères), les quatre copies s'empilent à droite, et 21 285 pixels changent.
- Les marges sont en %, elles tombent donc à 0 dans html. Avec `margin:150 200` (155 caractères), chaque boîte les reçoit de nouveau, et 33 161 pixels changent. Avec `margin:0` en plus dans la règle imbriquée, la même image prend 164 caractères.
- La règle imbriquée ne sert qu'à décaler une seule barre. Sans elle (146 caractères), les quatre barres glissent de 4,8px, et 720 pixels changent. Avec `0` à la place de `.6ch` et sans règle imbriquée (144 caractères), aucune ne bouge, et 240 pixels changent.
- `font:0"` a besoin d'un nom de police pour être valide. Le guillemet ouvre un nom vide, et la fin du fichier le ferme. Avec `font:0 a`, la même image prend 157 caractères. Avec une variable, `var(--a,.6ch)0` dans la liste et `--a:0` dans la règle imbriquée, elle en prend 163.
- L'ordre des ombres compte. Avec le cache à la fin de la liste (156 caractères aussi), il ne cache rien, et 33 120 pixels changent.
- `1in` prend un caractère de moins que `96px`, et `50vw` un de moins que `200px`. Chacune de ces deux valeurs donne la même image en 157 caractères.
- Avec `95q` pour l'étalement du cache (156 caractères aussi), les barres sont plus épaisses et une partie du carré du bas se voit sous sa barre. 6 182 pixels changent.
- Le vert est écrit une seule fois, dans `color`. Avec `#70B7A5` dans les trois ombres et sans `color`, la même image prend 164 caractères.
- `color:70B7A5` n'a pas de `#`. La page n'a pas de doctype, elle est donc en mode quirks, qui l'accepte pour `color`. Cela ne marche pas partout : avec `background:3f4869` (155 caractères), le fond est ignoré, le canevas est blanc, et 59 624 pixels changent.
- Pas d'espace dans `50vw.6ch`, dans `37.5%50%` ni dans `1in#3f4869`. Chaque espace donne la même image en 157 caractères.
- Rien n'est fermé à la fin. Avec `"}}</style>` en plus, la même image prend 167 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 732 pixels diffèrent de la cible. 2 500 d'entre eux touchent le bord d'une forme. Mon rendu y a des demi-teintes : les bords tombent entre deux pixels, à moins d'un demi-pixel de ceux de la cible. Par exemple, le bloc de droite commence à x = 224,57, et à 225 sur la cible. Les 232 autres diffèrent d'un seul niveau sur 255.

La page ne doit pas avoir de doctype. Avec un doctype, `color:70B7A5` est ignoré et les formes deviennent noires : 27 596 pixels changent. Avec le `#` en plus, l'image est la même avec un doctype. Le juge de CSS Battle donne 100 % au code officiel.
