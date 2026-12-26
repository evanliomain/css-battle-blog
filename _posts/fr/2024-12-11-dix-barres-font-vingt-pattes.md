---
title: "Dix barres font vingt pattes : une puce électronique en 201 caractères"
ref: 2024-12-11
permalink: /fr/2024/12/11/dix-barres-font-vingt-pattes/
description: "Comment deux boîtes faites d'une seule barre, leurs ombres et un titre vide dessinent la puce et les vingt pattes de la cible CSS Battle du 11 décembre 2024."
target: /assets/targets/2024-12-11.png
target_url: https://cssbattle.dev/play/0hBcceIGrY0kjBSv8BK6
colors: ["#fff6d2", "#e88933", "#67645e"]
player: jrojko
chars: 201
score: 658.89
match: 100
code: |
  <h1><style>&,&>*{box-shadow:0-32q,0-60px,0 32q,0 60px}*{margin:143 90;background:#FFF6D2;border-radius:5vw;color:E88933;border:solid 1ex;*{margin:-7;rotate:90deg;*{margin:-90 13;height:152;color:67645E
---

La cible du 11 décembre montre une puce électronique sur un fond crème : un carré gris aux coins arrondis, vide au milieu, et cinq pattes orange aux bouts ronds sur chaque côté. Juraj Rojko ne dessine pas vingt pattes, mais dix longues barres : html et quatre ombres, puis body et les quatre mêmes ombres, à un quart de tour. Un titre vide, posé au milieu, cache le centre des barres. Seuls leurs bouts dépassent.

Les **Couleurs pédagogiques** permettent de distinguer les barres de html de celles de body.

{% include animations/2024-12-11.html lang=page.lang %}

## Le code, aéré

```css
<h1>                            /* body > h1, vide : la puce */
<style>
&, & > * {                      /* html et body, pas le h1 */
  box-shadow:
    0-32q, 0-60px,              /* deux copies vers le haut : 30,24px et 60px */
    0 32q, 0 60px               /* deux copies vers le bas */
}
* {                             /* tous les éléments */
  margin: 143 90;               /* html : 220 × 14px */
  background: #FFF6D2;          /* le canevas, et l'intérieur de la puce */
  border-radius: 5vw;           /* 20px sur le h1, 7px sur les barres */
  color: E88933;                /* les bordures et les ombres */
  border: solid 1ex;            /* 7px, mais 14px sur le h1 */
  * {                           /* body, et le h1 */
    margin: -7;                 /* par-dessus les bordures de html */
    rotate: 90deg;
    * {                         /* le h1 */
      margin: -90 13;           /* 180px de large, au centre */
      height: 152;              /* 180px de haut avec les bordures */
      color: 67645E
```

## Comment ça marche

### 1. Trois boîtes, une règle par niveau

Le navigateur ajoute html, head et body. `<h1>` va dans body, et la balise `<style>` se retrouve dedans. head et style ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre : html, body et le h1.

Les trois `*` sont imbriqués. Le premier vise les trois boîtes, le deuxième vise body et le h1, et le troisième ne vise que le h1. Quand une propriété est donnée deux fois, c'est la règle la plus profonde qui gagne.

La toute première règle marche autrement. En dehors de toute autre règle, `&` vise html, et `&>*` vise ses enfants, head et body. Le h1 est un niveau trop bas : il n'a pas d'ombre.

Dans mon Chrome, je mesure, avant toute rotation :

| | marges | bordure | taille | x | y |
| --- | --- | --- | --- | --- | --- |
| html | 143px 90px | 7px | 220 × 14px | 90 à 310 | 143 à 157 |
| body | -7px | 7px | 220 × 14px | 90 à 310 | 143 à 157 |
| h1 | -90px 13px | 14px | 180 × 180px | 110 à 290 | 60 à 240 |

### 2. html n'est qu'une bordure

90px de chaque côté laissent 400 − 2 × 90 = 220px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 143 = 14px.

Un `ex` est la hauteur d'un x minuscule dans la police de la boîte. Dans mon Chrome, avec sa police par défaut en 16px, cela donne 7,18px, et une bordure est arrondie vers le bas : 7px. La bordure du haut et celle du bas prennent les 14px à elles deux. Il ne reste rien pour l'intérieur, et la boîte est une barre orange pleine.

### 3. Cinq barres avec quatre ombres

Une ombre est une copie de la boîte. `0-32q` et `0-60px` la déplacent vers le haut, `0 32q` et `0 60px` vers le bas. 1q est un quart de millimètre, soit 0,945px : 32q font donc 30,24px. Avec la boîte elle-même, cela fait cinq barres, espacées d'environ 30px.

Les ombres n'ont pas de couleur à elles. Elles prennent celle du texte, comme les bordures.

### 4. Les mêmes barres, à un quart de tour

body devrait commencer à l'intérieur des bordures de html. Sa marge de -7px le fait passer par-dessus, d'exactement leur épaisseur. Il a donc la même taille et la même place que html, avec les mêmes ombres. Sans rotation, il cacherait les cinq barres de html.

`rotate:90deg` fait tourner body autour de son centre, en (200 ; 150), qui est aussi le centre du canevas. Les ombres tournent avec lui. Cinq barres sont debout, les cinq de html sont toujours couchées, et cela fait dix.

### 5. Le h1 coupe les barres

body fait 206px de large entre ses bordures. Avec 13px de chaque côté, il reste au h1 206 − 2 × 13 = 180px. La police par défaut d'un h1 est deux fois plus grande, 32px, et `1ex` suit : 14,73px, arrondis à 14px. Pour la hauteur, cela fait aussi 14 + 152 + 14 = 180px.

Les -90px du haut remontent le carré de la moitié de sa hauteur : son centre est au centre du canevas. Les -90px du bas annulent l'autre moitié : body garde 14px de haut, même avec une boîte de 180px dedans.

Le h1 tourne avec body, puis encore une fois tout seul. Comme c'est un carré autour du même centre, cela ne se voit pas.

Il est peint en dernier, devant les barres. Son intérieur est crème, comme le canevas. Sur les 220px de chaque barre, il en cache 180. Il reste 20px à chaque bout : une barre fait deux pattes.

### 6. Le même arrondi partout

`5vw` fait 5 % des 400px de la fenêtre : 20px. Le h1 a la place pour cet arrondi. Sa bordure fait 14px d'épaisseur, les coins intérieurs ont donc un rayon de 20 − 14 = 6px.

Les barres ne font que 14px d'épaisseur. Deux rayons de 20px n'y tiennent pas, le navigateur les réduit donc jusqu'à ce qu'ils tiennent : 7px, la moitié de l'épaisseur. Les bouts des barres sont des demi-disques.

### 7. Face à la cible

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| puce | 110 à 290 | 60 à 240 |
| intérieur de la puce | 124 à 276 | 74 à 226 |
| pattes de gauche et de droite | 90 à 110, 290 à 310 | 83 à 97, puis tous les 30px |
| pattes du haut et du bas | 133 à 147, puis tous les 30px | 40 à 60, 240 à 260 |

Dans mon rendu, les pattes faites par les ombres en 32q sont 0,24px plus loin du milieu. Toutes les autres sont à la bonne place.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `&,&>*` garde les ombres loin du h1. Avec les ombres dans la règle `*` (195 caractères), le h1 a aussi des copies grises. Elles cachent les pattes du haut et du bas, et 21 736 pixels changent. Avec `box-shadow:0 0` en plus sur le h1 pour les retirer, la même image prend 210 caractères.
- `&,&>*` est plus court que les noms des deux balises : avec `html,body`, la même image prend 205 caractères.
- Avec les ombres sur `&` seulement (197 caractères), body n'est qu'une seule barre. Il manque huit pattes en haut et en bas, et 2 198 pixels changent.
- `32q` prend un caractère de moins que `30px`, et il est là deux fois. Avec `30px`, le code prend 203 caractères, et 430 pixels changent.
- `1ex` donne deux épaisseurs avec une seule bordure. Avec un `<p>` à la place du h1, `8q` pour la bordure et `border-width:15q` sur le p, la même image prend 216 caractères.
- `<h1>` apporte la police de 32px. Avec `<p>` (200 caractères), la bordure de la puce ne fait que 7px, et 6 927 pixels changent. Avec `<p>` et `font:2em'` à la fin, la même image prend 210 caractères.
- `color` sert aux bordures et aux ombres. Avec `#E88933` sur la bordure et sur chacune des quatre ombres, et `border-color:#67645E` sur le h1, la même image prend 231 caractères.
- `color` se passe de son `#`, deux fois : le mode quirks l'accepte. Avec les deux `#`, la même image prend 203 caractères. `background` a besoin du sien : sans lui (200 caractères), plus rien n'est crème, et 106 302 pixels changent.
- Le fond doit aller jusqu'au h1. Avec `background` dans la toute première règle (201 caractères aussi), les barres se voient à travers la puce, et 16 704 pixels changent.
- Les -7px comptent. Avec `margin:0` sur body (200 caractères), body ne se pose plus sur html, qui passe à 28px de haut, et 13 170 pixels changent.
- Sans `rotate:90deg;` (188 caractères), body cache les barres de html, il n'y a de pattes qu'à gauche et à droite, et 3 078 pixels changent.
- `5vw` prend un caractère de moins que `20px`, qui donne la même image en 202 caractères. Sans l'arrondi (183 caractères), tous les coins sont carrés, et 1 425 pixels changent.
- `0-32q` et `0-60px` n'ont pas besoin d'espace : le signe moins commence un nouveau nombre. Avec les deux espaces, la même image prend 203 caractères.
- Les règles sont imbriquées. Avec `}&>*{` à la place du premier `;*{`, et `}h1{` à la place du second, la même image prend 204 caractères.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 213 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 212 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 872 pixels diffèrent de la cible. 208 sont sur les longs bords des pattes faites par les ombres en 32q, à cause des 0,24px. Les 664 autres sont sur les bouts ronds des pattes (489) et sur les coins de la puce (175), à moins de 1px de la courbe. Avec `30px` à la place de `32q`, 655 pixels diffèrent, tous sur les courbes.

La police par défaut compte, à cause du `ex`. Avec la police par défaut en 18px, les bordures font 8px et 16px d'épaisseur, et 8 199 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les couleurs sans `#`, les marges et la hauteur sont ignorées, et 57 991 pixels changent. Avec `px` et les deux `#` en plus, le doctype ne change plus rien. Le juge de CSS Battle donne 100 % au code officiel.
