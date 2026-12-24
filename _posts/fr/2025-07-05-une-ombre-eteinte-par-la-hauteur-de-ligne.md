---
title: "Une ombre éteinte par la hauteur de ligne : une barre de recherche en 115 caractères"
ref: 2025-07-05
permalink: /fr/2025/07/05/une-ombre-eteinte-par-la-hauteur-de-ligne/
description: "Comment une seule liste de deux ombres, sur html et sur body, dessine la barre de recherche, son curseur et le fond jaune de la cible CSS Battle du 5 juillet 2025."
target: /assets/targets/2025-07-05.png
target_url: https://cssbattle.dev/play/9pmoNJO6U1Dl2415Kii0
colors: ["#394257", "#f0cd48", "#ffffff"]
player: h_blierzt
chars: 115
score: 733.67
match: 100
code: |
  <stylE>*{margin:30%30;box-shadow:0 0 0 .6em#394257,0 0 0 9lh#F0CD48;border-radius:9q;*{margin:13 99%4%19;font:9q/0'
---

La cible du 5 juillet montre une barre de recherche blanche sur un fond jaune. Sa bordure est bleu nuit, avec des coins arrondis. À l'intérieur, à gauche, un petit trait vertical bleu nuit ressemble à un curseur de texte. H_Bliertz donne les deux mêmes ombres à html et à body. Autour de html, elles font la bordure et le fond jaune. Autour de body, la première fait le curseur, et une hauteur de ligne de 0 réduit la seconde à rien.

Les **Couleurs pédagogiques** permettent de distinguer les quatre ombres, et la **Vue large** montre jusqu'où les jaunes dépassent du canevas.

{% include animations/2025-07-05.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                             /* html et body */
  margin: 30%30;                /* html : 340 × 60px */
  box-shadow:
    0 0 0 .6em#394257,          /* html : 9,6px, body : 5,1px */
    0 0 0 9lh#F0CD48;           /* html : 162px, body : 0 */
  border-radius: 9q;            /* 8,5px */
  * {                           /* body */
    margin: 13 99%4%19;         /* 0px de large, 33,4px de haut */
    font: 9q/0'                 /* petite police, hauteur de ligne de 0 */
```

## Comment ça marche

### 1. La boîte de html

`margin:30%30` donne deux marges. La première sert pour le haut et le bas. Une marge en % est une part de la largeur, même en haut : 30 % de 400px font 120px. La seconde fait 30px, à gauche et à droite.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, un nombre sans unité est lu en pixels, et html remplit la hauteur de la fenêtre, moins ses marges. Il fait 400 − 2 × 30 = 340px de large et 300 − 2 × 120 = 60px de haut.

### 2. Deux ombres autour de html

Les deux ombres n'ont ni décalage ni flou. Elles ont seulement une extension : elles dépassent de la boîte de la même distance de tous les côtés. Leur taille dépend de la police, et html garde celle du navigateur, 16px.

- `.6em` fait 0,6 × 16 = 9,6px. C'est la bordure de la barre.
- `lh` est la hauteur de ligne. Dans mon Chrome, elle fait ici 18px, donc `9lh` fait 162px. C'est le fond jaune. La boîte commence à 120px du haut et à 30px de la gauche : 162px suffisent pour dépasser du canevas de tous les côtés.

La première ombre de la liste est peinte au-dessus. L'ombre foncée reste donc visible par-dessus la jaune.

### 3. Le blanc est celui du canevas

Rien n'est blanc dans le code. Une ombre extérieure n'est pas peinte sous sa propre boîte, et html n'a pas de fond. Les 340 × 60px de la boîte restent donc vides, et le blanc de la page se voit. Avec `background:red` ajouté à `*`, l'intérieur de la barre devient rouge.

`border-radius:9q` fait 8,5px (1q est un quart de millimètre, 0,945px). Il arrondit la boîte, et les ombres suivent.

### 4. Un body sans largeur

`margin:13 99%4%19` se lit 13px en haut, 99 % à droite, 4 % en bas et 19px à gauche. Pour body, les % sont des parts de la largeur de html, 340px :

- 99 % font 336,6px. Avec les 19px de gauche, le total est de 355,6px, plus que les 340px disponibles. La largeur ne peut pas être négative : elle vaut 0 ;
- 4 % font 13,6px. body remplit la hauteur de html, moins ses marges : 60 − 13 − 13,6 = 33,4px.

body n'est donc qu'une ligne verticale, à x = 49, de y = 133 à y = 166,4.

### 5. Les mêmes ombres, d'autres tailles

Le sélecteur `*` donne aussi les deux ombres à body. Mais `em` et `lh` sont calculés pour chaque boîte, avec sa propre police. `font:9q/0'` change les deux pour body :

| | police | hauteur de ligne | `.6em` | `9lh` |
| --- | --- | --- | --- | --- |
| html | 16px | 18px | 9,6px | 162px |
| body | 8,5px | 0 | 5,1px | 0 |

L'ombre foncée dépasse de la ligne de 5,1px de tous les côtés. Elle fait un trait de 10,2 × 43,6px : le curseur. Ses coins ne sont pas arrondis, malgré le `border-radius` : sur une boîte sans largeur, il n'y a pas de place pour un arrondi.

L'ombre jaune de body a une extension de 0, autour d'une boîte sans largeur : il n'en reste rien. C'est à cela que sert le `/0`. Sans lui, la hauteur de ligne de body fait 9px dans mon Chrome, et `9lh` fait 81px. body est peint par-dessus html, un bloc jaune couvre donc la gauche de la barre, jusqu'à x = 130.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barre, avec sa bordure | 20 à 380 | 110 à 190 | 360 × 80px |
| partie blanche | 30 à 370 | 120 à 180 | 340 × 60px |
| curseur | 44 à 54 | 128 à 172 | 10 × 44px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres sert à deux boîtes. Avec un `box-shadow:0 0 0 5.1px#394257` pour body à la place de `font`, la même image prend 134 caractères.
- `lh` et `em` ont la même longueur, mais pas le même effet. Avec `9em` (115 caractères aussi), `/0` n'agit plus sur l'ombre jaune. Elle fait 76,5px autour de body, et 8 269 pixels changent.
- Sans `/0` (113 caractères), 8 232 pixels changent. Sans tout le `font` (104 caractères), les deux ombres de body sont aussi grandes que celles de html, et 14 712 pixels changent.
- `.6em` est aussi long que `10px`, mais il donne deux tailles. Avec `10px` (115 caractères aussi), le curseur fait 20px de large, et 1 526 pixels changent.
- Le signe `%` n'a pas besoin d'un espace après lui. `30%30` prend un caractère de moins que `120 30`, et `99%4%19` un de moins que `321 4%19`. Chacune de ces deux valeurs donne la même image en 116 caractères.
- `4%` à la place de `13` économise aussi un espace. Avec `99%13 19` (116 caractères), le bas du curseur bouge de 0,6px, et 24 pixels changent.
- C'est le `99%` qui fait le curseur. Avec `0` à sa place (114 caractères), body fait 321px de large, et son ombre dessine un second contour dans la barre. 3 590 pixels changent.
- Le second `*` est dans la première règle. Il vise tout ce que contient html, et body est la seule de ces boîtes qui soit affichée. Avec `body` à sa place, la même image prend 118 caractères.
- Le raccourci `font` a besoin d'un nom de police. Le `'` en ouvre un, vide, et rien ne le ferme. Sans ce `'` (114 caractères), toute la déclaration est ignorée, et 14 712 pixels changent.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 121 caractères.
- Pas d'espace avant le `#` des couleurs. Avec les deux espaces, la même image prend 117 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 126 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 046 pixels diffèrent de la cible. Ils sont tous sur les bords de la bordure et du curseur. La bordure fait 9,6px d'épaisseur dans mon rendu et 10px sur la cible. Le curseur fait 10,2 × 43,6px dans mon rendu et 10 × 44px sur la cible. Aucun bord n'est décalé de plus de 0,5px, sauf dans les coins arrondis, où je n'ai pas mesuré l'écart.

Si vous enregistrez le code dans un fichier, ne laissez pas de saut de ligne à la fin. Un saut de ligne dans un guillemet ouvert rend la déclaration `font` invalide, et 14 712 pixels changent. La page ne doit pas non plus avoir de doctype : avec un doctype, les marges qui contiennent un nombre sans unité sont ignorées, et 77 334 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
