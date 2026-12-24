---
title: "Une même fin, décalage puis taille : un T évidé en 163 caractères"
ref: 2025-09-06
permalink: /fr/2025/09/06/une-meme-fin-decalage-puis-taille/
description: "Comment cinq ombres sur deux boîtes vides, et une variable qui commence par une virgule, dessinent la cible CSS Battle du 6 septembre 2025."
target: /assets/targets/2025-09-06.png
target_url: https://cssbattle.dev/play/rcy0TxAZx0Tb6kAQdUAh
colors: ["#142932", "#00d47e"]
player: h_blierzt
chars: 163
score: 684.6
match: 100
code: |
  <stylE>&{border-radius:1in;margin:35 45 145}*{color:142932;box-shadow:0 63q var(--s,0 9in,inset 8in)-5pc#00D47E;*{margin:-99%29 90 31;--s:,-1q 70vw 0-116q,0 70vw 0
---

La cible du 6 septembre montre un T vert vif, dessiné en contour épais sur un fond bleu-vert très sombre. Sa tête est une pilule horizontale, et son pied est un rectangle. Des rectangles sombres évident les deux. H_Bliertz dessine tout avec des ombres : html en a deux, body en a trois, et aucune boîte n'a de fond. Un seul `box-shadow` est écrit pour les deux, et une variable qui commence par une virgule change le milieu de la liste.

Les **Couleurs pédagogiques** permettent de distinguer les cinq ombres, et la **Vue large** montre body, qui est surtout au-dessus du canevas.

{% include animations/2025-09-06.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
& {                                 /* html */
  border-radius: 1in;               /* 96px, réduits à 60px */
  margin: 35 45 145                 /* 310 × 120px */
}
* {                                 /* html et body */
  color: 142932;                    /* la couleur des ombres sombres */
  box-shadow: 0 63q                 /* 59,5px vers le bas */
    var(--s,                        /* body : la valeur de --s plus bas */
      0 9in,                        /* html : la fin de sa première ombre */
      inset 8in)                    /* html : le début de sa deuxième ombre */
    -5pc#00D47E;                    /* la fin partagée : -80px et le vert */
  * {                               /* body */
    margin: -99%29 90 31;           /* 250 × 336,9px, de y = -271,9 à y = 65 */
    --s: ,                          /* termine la première ombre */
      -1q 70vw 0-116q,              /* la fente du pied, sombre */
      0 70vw 0                      /* le début du pied, vert */
```

## Comment ça marche

### 1. Deux boîtes vides

Le navigateur ajoute html, head et body. La balise `<stylE>` se retrouve dans head (les majuscules ne comptent pas dans un nom de balise), et head n'est pas affiché. Il reste deux boîtes : html et body. En dehors de toute autre règle, `&` vise html. Le `*` imbriqué vise ce qui est dans html, donc body.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 35 − 145 = 120px. Les côtés laissent 400 − 2 × 45 = 310px.

`1in` fait 96px. Deux rayons de 96px ne tiennent pas dans 120px, le navigateur les réduit donc à 60px. html est une pilule.

### 2. Une liste d'ombres, deux lectures

`var(--s,…)` donne la valeur de `--s`, ou ce qui suit la première virgule quand `--s` n'existe pas. Sur html, `--s` n'existe pas, c'est donc la valeur de repli qui sert : `0 9in,inset 8in`. La virgule du milieu en fait partie.

Sur body, `--s` existe. Sa valeur commence par une virgule, ce qui est permis dans une variable. `0 63q` s'arrête donc là et devient une ombre entière.

Voici les deux listes que je lis dans Chrome, en pixels :

| | décalage | taille | couleur |
| --- | --- | --- | --- |
| html 1 | 0 ; 59,53 | +864 | sombre |
| html 2, inset | 768 ; -80 | 0 | verte |
| body 1 | 0 ; 59,53 | 0 | sombre |
| body 2 | -0,94 ; 280 | -109,61 | sombre |
| body 3 | 0 ; 280 | -80 | verte |

Seule la dernière ombre de chaque liste reçoit la fin `-5pc#00D47E`, c'est donc la seule qui est verte. Les autres n'ont pas de couleur à elles : elles prennent celle de `color`.

Le `-5pc` change de rôle. Sur html, il vient après une seule longueur, `8in`, c'est donc le décalage vertical. Sur body, il vient après `0 70vw 0`, c'est donc la quatrième longueur : la taille.

### 3. La première ombre de html fait le fond

Aucune boîte n'a de fond, le canevas est donc blanc au départ. La première ombre de html grandit de 864px de chaque côté. Elle couvre tout le canevas, sauf html : une ombre extérieure ne se peint jamais sous sa propre boîte.

### 4. La deuxième remplit la pilule

Une ombre inset peint l'intérieur de la boîte, autour d'un trou qui a la forme de la boîte. Le décalage déplace ce trou. Avec 768px à droite et 80px vers le haut, il est complètement hors de html, et toute la pilule est verte.

Avec `1in` à la place de `8in`, le trou est encore en partie dans la pilule, et un morceau blanc apparaît en haut, vers la droite.

### 5. body se cache au-dessus du canevas

Les pourcentages d'une marge se comptent sur la largeur du parent, même en haut. `-99%` fait donc 99 % de 310px, soit -306,9px. En mode quirks, body remplit aussi html, moins ses propres marges : 120 + 306,9 − 90 = 336,9px. Sa largeur est de 310 − 29 − 31 = 250px.

body s'arrête à y = 155 − 90 = 65. Ses ombres ne se peignent pas non plus sous lui, on n'en voit donc que ce qui dépasse cette ligne.

### 6. La première ombre de body évide la tête

Elle a la taille de body, et elle est 59,5px plus bas. Ce qui dépasse est un rectangle sombre de 250 × 59,5px, juste sous body. body n'a pas de rayon, les coins ne sont donc pas arrondis.

### 7. Les deux autres font le pied

Les deux descendent de `70vw`, soit 280px, et les deux ont une taille négative :

- la verte perd 80px de chaque côté : 250 − 160 = 90px de large, jusqu'à y = 65 + 280 − 80 = 265 ;
- la sombre perd 109,6px de chaque côté : 30,8px de large, jusqu'à y = 235,4. Elle est aussi 0,94px plus à gauche.

La première ombre d'une liste est au-dessus. La sombre couvre donc la verte, et la première ombre couvre le haut des deux.

Une taille négative enlève aussi en haut et en bas. C'est pour cela que body doit être aussi haut : avec 39px de haut, il ne reste rien de ces deux ombres.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| tête | 45 à 355 | 35 à 155 | 310 × 120px |
| intérieur de la tête | 76 à 326 | 65 à 125 | 250 × 60px |
| pied | 156 à 246 | jusqu'à 265 | 90px de large |
| fente du pied | 185 à 215 | 125 à 235 | 30 × 110px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable économise 8 caractères. Avec un `box-shadow` complet pour html, un autre pour body, et `color` sur html seulement, la même image prend 171 caractères.
- La virgule au début de `--s` est nécessaire. Sans elle (162 caractères), la liste de body n'est plus valide, body n'a plus aucune ombre, et 23 460 pixels changent.
- Sans `--s` (133 caractères), body reçoit les deux ombres de html : 27 730 pixels changent.
- `color:142932` donne sa couleur à trois ombres. Avec `#142932` écrit dans chacune, la même image prend 171 caractères. Sans aucune couleur sombre (150 caractères), elles sont noires, et 94 693 pixels changent.
- `color` se passe de `#` en mode quirks. Avec lui, la même image prend 164 caractères. Le vert, dans `box-shadow`, a besoin de son `#` : avec un espace à la place, il n'y a plus d'ombre et les 120 000 pixels changent.
- C'est `9in` qui peint le fond. Sans lui, avec `var(--s,,inset 8in)` (158 caractères), le canevas reste blanc autour du T, et 63 518 pixels changent.
- `border-radius` est seulement sur `&`. Déplacé sur `*` (163 caractères aussi), il arrondit body et ses ombres, et 7 053 pixels changent.
- `-99%` rend body très haut. Avec `-9` à la place (162 caractères), body ne fait que 39px de haut, le pied disparaît, et 13 742 pixels changent. Avec `-307`, la même image prend 164 caractères.
- `29` et `31` décalent body de 1px vers la droite. Sans le `31` (160 caractères), la marge de gauche fait 29px aussi, et 676 pixels changent.
- `145` fixe la hauteur de html. Sans lui, avec `35 45` (159 caractères), html fait 230px de haut, et 38 505 pixels changent.
- La fente sombre coûte 16 caractères. Sans elle (147 caractères), 3 584 pixels changent.
- `-1q` met la fente 0,94px plus à gauche. Avec `0` (161 caractères), 448 pixels changent, sur ses bords.
- Les unités courtes économisent un caractère chacune : `1in` pour `96px`, `5pc` pour `80px`, et chaque `70vw` pour `280px`.
- `63q` prend un caractère de moins que `60px`, mais ce n'est pas la même longueur. Avec `60px`, 250 pixels changent, tous sur la ligne y = 124.
- La règle de body est imbriquée. Écrite après l'autre, avec `* *{`, la même image prend 165 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 175 caractères.
- `-99%29`, `0-116q`, `)-5pc` et `-5pc#` se passent d'espace. Chaque espace coûterait un caractère, pour la même image.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 173 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 945 pixels diffèrent de la cible :

- 443 sont sur les bouts ronds de la tête, à moins de 1px de la courbe. Une fine ligne claire s'y voit : le canevas n'a pas de fond, et un peu de blanc passe entre les deux ombres de html. Avec un `background:#142932` sur html, la ligne claire disparaît, mais le même nombre de pixels diffère.
- 502 sont sur des bords droits : la ligne y = 124, en bas de l'intérieur de la tête, et les bords de la fente. Les longueurs en `q` s'y arrêtent un peu avant ou après un pixel entier. Avec `60px`, `-1px` et `-110px`, ces bords sont identiques, et il ne reste que les 443 autres.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et les 120 000 pixels changent. Ajouter `px` et le `#` ne suffit pas : html et body ne remplissent plus la hauteur, les deux font 0px de haut, le T disparaît, et 26 159 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
