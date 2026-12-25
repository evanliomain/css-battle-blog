---
title: "Chaque ombre dessine une barre et son bras : HNY en 131 caractères"
ref: 2025-01-01
permalink: /fr/2025/01/01/chaque-ombre-dessine-une-barre-et-son-bras/
description: "Comment une seule liste de quatre ombres, sur deux boîtes vides au même bord gauche, dessine les lettres de la cible CSS Battle du 1er janvier 2025."
target: /assets/targets/2025-01-01.png
target_url: https://cssbattle.dev/play/ET4DvCn6RpYnP3VBgRlS
colors: ["#3f9461", "#ffffff"]
player: beo
chars: 131
score: 714.77
match: 100
code: |
  <style>*{color:fff;margin:130 160;box-shadow:-30vw 0,30vw 0,-40px -4.4em,40px 4.4em;*{background:#3F9461;margin:-70 40-70 0;font:0'
---

La cible du 1er janvier montre des lettres blanches en blocs sur un fond vert, reliées en une seule forme. J'y lis HNY, pour Happy New Year (bonne année). Il y a quatre barres verticales, et chacune a un petit bras sur sa droite : les trois premiers bras touchent la barre suivante, le dernier finit dans le vide. Beo la dessine avec une seule liste de quatre ombres, donnée à html et à body. html est une petite boîte couchée, body une grande boîte debout, et elles commencent au même endroit à gauche. Chaque ombre de la liste donne donc une barre, et le bras qui va avec.

Les **Couleurs pédagogiques** permettent de distinguer les copies de html et celles de body.

{% include animations/2025-01-01.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                            /* html, et body aussi */
  color: fff;                  /* blanc, pour les ombres */
  margin: 130 160;             /* html : 80 × 40px, couché */
  box-shadow:
    -30vw 0,                   /* première barre et son bras */
    30vw 0,                    /* dernière barre et son bras */
    -40px -4.4em,              /* deuxième barre, bras en haut */
    40px 4.4em;                /* troisième barre, bras en bas */
  * {                          /* body */
    background: #3F9461;       /* va à tout le canevas */
    margin: -70 40-70 0;       /* 40 × 180px, debout */
    font: 0'                   /* sur body, 4.4em = 0 */
```

## Comment ça marche

### 1. Deux boîtes, le même bord gauche

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le `*` imbriqué ne vise que ce qui est dans html, donc body.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge peut se passer d'unité, et html et body remplissent la hauteur qu'on leur laisse.

- html : 400 − 2 × 160 = 80px de large, 300 − 2 × 130 = 40px de haut.
- body : `-70 40-70 0` se lit comme quatre valeurs, -70 en haut, 40 à droite, -70 en bas et 0 à gauche. Cela fait 80 − 40 = 40px de large, et 40 + 2 × 70 = 180px de haut.

Le 0 à gauche place les deux boîtes à x = 160.

| | html | body |
| --- | --- | --- |
| x | 160 à 240 | 160 à 200 |
| y | 130 à 170 | 60 à 240 |
| taille | 80 × 40px | 40 × 180px |
| taille de police | 16px | 0 |
| fond | aucun | vert |
| couleur du texte | blanc | blanc |

### 2. La même liste, lue deux fois

Chaque ombre est une copie de sa boîte, déplacée de deux longueurs. Les longueurs horizontales sont en `vw` et en `px` : elles sont les mêmes sur les deux boîtes. Les verticales sont en `em` : 4,4 × 16 = 70,4px sur html. Sur body, `font:0'` met la taille de police à 0, elles valent donc 0.

| ombre | copie de body | copie de html |
| --- | --- | --- |
| `-30vw 0` | x 40 à 80 | x 40 à 120 ; y 130 à 170 |
| `-40px -4.4em` | x 120 à 160 | x 120 à 200 ; y 59,6 à 99,6 |
| `40px 4.4em` | x 200 à 240 | x 200 à 280 ; y 200,4 à 240,4 |
| `30vw 0` | x 280 à 320 | x 280 à 360 ; y 130 à 170 |

Les quatre copies de body vont toutes de y = 60 à y = 240 : ce sont les quatre barres. Celles de html sont à trois hauteurs différentes.

### 3. Une barre et son bras

Sur chaque ligne de ce tableau, les deux copies commencent au même x. html est deux fois plus large que body. La première moitié de sa copie est donc sur la barre, et la seconde dépasse de 40px à droite.

Si je retire une ombre de la liste, une barre disparaît avec son bras.

Le premier bras forme le H avec la deuxième barre. Le deuxième et le troisième relient les barres en haut, puis en bas : c'est le N. Le dernier n'a rien à rejoindre.

### 4. Deux boîtes qui ne montrent rien

html n'a pas de fond, celui de body va donc à tout le canevas, et il n'est pas peint une seconde fois dans la boîte de body. Les deux boîtes sont transparentes.

Une ombre n'est jamais peinte sous sa propre boîte, mais elle l'est sous celle d'un autre élément. Cela arrive deux fois ici :

- le deuxième bras est dans la boîte de body, de y = 60 à y = 100. C'est une ombre de html, on la voit donc ;
- la troisième barre traverse la moitié droite de html. C'est une ombre de body, on la voit aussi.

Le reste de la boîte de body, sous le deuxième bras, est le vide vert au milieu du N.

### 5. Quatre ombres sans couleur

Une ombre sans couleur prend celle du texte. `color:fff` suffit pour toutes, sur les deux boîtes. Pour vérifier qui dessine quoi, j'ai donné à body un texte bleu : les quatre barres deviennent bleues, soit 28 800 pixels, et les quatre bras restent blancs.

### 6. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| barres, x | 40, 120, 200 et 280, sur 40px de large | pareil |
| barres, y | 60 à 240 | 60 à 240 |
| premier et dernier bras, y | 130 à 170 | 130 à 170 |
| deuxième bras, y | 59,6 à 99,6 | 60 à 100 |
| troisième bras, y | 200,4 à 240,4 | 200 à 240 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une liste pour deux boîtes. Avec une seconde liste sur body à la place de `font:0'`, et `5ch` à la place de `40px` dans les deux, la même image prend 160 caractères.
- Sans `font:0'` et son point-virgule (123 caractères), la deuxième barre monte de 70,4px, la troisième descend, et 10 480 pixels changent.
- Les longueurs verticales doivent suivre la police. Avec `70px` (129 caractères), elles restent présentes sur body, et 10 560 pixels changent.
- Les longueurs horizontales ne doivent pas la suivre. Avec `5ch` à la place de `40px` (129 caractères), elles tombent à 0 sur body, elles aussi. Ses deux copies du milieu restent sous leur propre boîte, il manque deux barres, et 11 280 pixels changent.
- `4.4em` est une valeur arrondie : 70px font 4.375em. Avec `4.375em`, le code prend 135 caractères, et 240 pixels changent. Avec `4em` (127 caractères), les bras sont décalés de 6px, et 1 200 pixels changent.
- `30vw` prend un caractère de moins que `120px`, et il est écrit deux fois. Avec `120px`, la même image prend 133 caractères.
- L'apostrophe est nécessaire. Avec `font:0` seul (130 caractères), il n'y a pas de nom de police, la déclaration est ignorée, et les mêmes 10 480 pixels changent que sans elle. L'apostrophe ouvre un nom vide, et la fin du fichier le ferme. Avec `font:0 a`, la même image prend 132 caractères, et avec `font-size:0`, 135.
- L'apostrophe ouverte doit venir en dernier. Avec `font:0'` avant le fond (131 caractères aussi), elle avale le reste du code, et le canevas est blanc. Fermée à cet endroit, `font:0'';`, la même image prend 132 caractères.
- Le 0 à gauche est nécessaire. Avec `-70 40-70` (129 caractères), le 40 compte des deux côtés, body fait 0px de large, et les quatre barres disparaissent : 22 480 pixels changent.
- Ce 0 doit être à gauche. Avec `-70 0-70 40` (131 caractères aussi), body est la moitié droite de html, et les bras dépassent à gauche des barres. J'obtiens l'image officielle à l'envers, tournée d'un demi-tour.
- Une largeur est plus longue. Avec `width:40;margin:-70 0`, la même image prend 134 caractères.
- Le fond est dans la règle imbriquée, et ce n'est pas un hasard. Dans la première (131 caractères aussi), html colore le canevas, et body peint sa propre boîte en vert, par-dessus le deuxième bras : 1 600 pixels changent.
- `color` sert aux huit copies. Avec `#fff` dans chaque ombre à la place, la même image prend 137 caractères. Sans aucune couleur (121 caractères), les lettres sont noires.
- En mode quirks, `color` accepte une valeur sans son `#`. Avec `#fff`, la même image prend 132 caractères, et avec `white`, 133. `background` garde son `#` : sans lui (130 caractères), le canevas est blanc.
- `40-70` se passe d'espace avant le signe moins. Avec cet espace, la même image prend 132 caractères. Celui de `-40px -4.4em` doit rester : sans lui (130 caractères), le navigateur ignore toute la liste, et le canevas est tout vert.
- Les règles sont imbriquées. Avec `}*>*{` à la place de `;*{`, la même image prend 133 caractères.
- Les marges n'ont pas d'unité. Avec `px`, qui demande aussi un espace avant le second `-70px`, la même image prend 142 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 142 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG. Ses couleurs varient un peu près des bords, de 16 niveaux sur 255 au plus, et son vert est `#409462`, à un niveau de celui du code. Dans mon Chrome (version 159 au moment d'écrire), 240 pixels diffèrent de la cible de plus de 20 niveaux. Ils sont sur quatre lignes, aux bords haut et bas du deuxième et du troisième bras : avec 70,4px, Chrome y mélange le blanc et le vert. Avec `4.375em`, aucun pixel ne diffère de plus de 20 niveaux. L'animation montre les formes là où la cible les place.

L'image dépend de la taille de police par défaut. Avec 20px sur html à la place de 16px, 4.4em font 88px, le deuxième bras monte au-dessus des barres, le troisième descend au-dessous, et 4 320 pixels changent. Avec Arial en 16px, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sont ignorées. Il ne reste qu'une fine bande noire, 70px sous le haut de la page, et 36 800 pixels changent. Avec `px` et le `#` en plus, html et body font 0px de haut, et il ne reste que le vert. Avec en plus des hauteurs de 40px et 180px, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
