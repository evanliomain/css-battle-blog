---
title: "Quatre coins laissent une croix corail : cinq disques et une bande coupée en 169 caractères"
ref: 2025-06-06
permalink: /fr/2025/06/06/quatre-coins-laissent-une-croix-corail/
description: "Comment un seul dégradé radial, découpé de trois façons par un border-image sur html, body et p, laisse à découvert la bande et les carrés corail de la cible CSS Battle du 6 juin 2025."
target: /assets/targets/2025-06-06.png
target_url: https://cssbattle.dev/play/YIf3c1ujLXToXVns07TQ
colors: ["#2d3464", "#d95362", "#c0d6e7"]
player: selenit
chars: 169
score: 679.9
match: 100
code: |
  <p><style>&{padding:142}*{*{--s:66.7%/44%/217q 164q;*{--s:50%/50%/72q 19q;scale:.66}background:#D95362}border-image:radial-gradient(#C0D6E7 40q,#2D3464 0)var(--s,5/59q 0
---

La cible du 6 juin a un fond bleu nuit, traversé au milieu par une bande rouge corail, coupée au centre. Un disque bleu clair occupe la coupure. Autour, il y a quatre autres disques, et deux carrés rouge corail, au-dessus et en dessous. Ilya Streltsyn met tout le canevas en rouge corail, puis en couvre la plus grande partie avec le même dégradé radial, utilisé comme `border-image` sur html, body et p. Une variable change la façon dont chaque boîte découpe l'image. La bande et les carrés sont ce qui reste à découvert.

Les **Couleurs pédagogiques** montrent quelle boîte peint quoi, et la **Vue large** montre l'image de body qui dépasse du canevas.

{% include animations/2025-06-06.html lang=page.lang %}

## Le code, aéré

```css
<p>                                   /* body > p, vide */
<style>
& { padding: 142 }                    /* html : laisse 100 × 0px à body */
* {                                   /* html, body, p */
  * {                                 /* body, p */
    --s: 66.7% / 44% / 217q 164q;     /* body : découpe / largeur / débord */
    * {                               /* p */
      --s: 50% / 50% / 72q 19q;       /* sa découpe / largeur / débord */
      scale: .66
    }
    background: #D95362               /* va à tout le canevas */
  }
  border-image:
    radial-gradient(#C0D6E7 40q, #2D3464 0)   /* un disque sur du bleu nuit */
    var(--s, 5 / 59q 0                /* valeur de repli, pour html seulement */
```

## Comment ça marche

### 1. Trois boîtes, une image

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes : html, body et p. Le premier `*` vise les trois, elles ont donc toutes le `border-image`.

La fin de la déclaration vient de `var(--s,…)`. Chaque boîte a sa propre valeur :

| | découpe | largeur | débord |
| --- | --- | --- | --- |
| html (repli) | 5px | 55,75px en haut et en bas, 0 sur les côtés | 0 |
| body | 66,7 % | 44 % | 205,04px en haut et en bas, 154,96px sur les côtés |
| p | 50 % | 50 % | 68,03px en haut et en bas, 17,95px sur les côtés |

La découpe dit où l'image est coupée. La largeur dit quelle place reçoit chaque morceau. Le débord fait sortir l'image de la boîte. 1q est un quart de millimètre, 0,945px.

La déclaration vient après les règles imbriquées, mais cela ne change rien pour la variable : chaque boîte lit son propre `--s`.

### 2. Le canevas est rouge corail

`background:#D95362` est sur body et p. html n'a pas de fond, celui de body va donc à tout le canevas.

Les boîtes elles-mêmes sont minuscules. La page n'a pas de doctype, elle est donc en mode quirks, où html et body remplissent la hauteur. Avec un padding de 142px et la marge de 8px que le navigateur met autour de body, il reste 400 − 2 × 150 = 100px en largeur, et 300 − 2 × 150 = 0px en hauteur. body et p font tous les deux 100 × 0px, au centre du canevas. Tout ce qu'ils montrent est dans leur image de bordure.

### 3. html : deux bandes

`--s` est défini sur body et p, pas sur html. Là, `var()` prend sa valeur de repli, `5/59q 0`. L'image a la taille de html, 400 × 300px, avec le disque au milieu. Elle est coupée à 5px de chaque bord, là où il n'y a que du bleu nuit. Les morceaux du haut et du bas sont étirés à 59q, soit 55,75px. Dans mon Chrome, ils sont peints sur 55px de haut.

Les côtés ont une largeur de 0. Le milieu d'une image de bordure n'est pas peint sans le mot `fill`. html ne donne donc qu'une bande bleu nuit en haut et une autre en bas.

### 4. body : quatre coins, quatre disques

Le débord rend la zone de l'image bien plus grande que la boîte : 100 + 2 × 154,96 = 409,92px sur 0 + 2 × 205,04 = 410,08px. Elle couvre tout le canevas. À cette taille, le dégradé a un seul disque au centre, avec un rayon de 40q, soit 75,6px de diamètre.

`66.7%`, c'est plus de la moitié de l'image. Les quatre coins se chevauchent, et chacun contient le disque entier. Comme les coupes se croisent, il ne reste rien pour les côtés.

Chaque coin est ensuite réduit à 44 % de la zone, environ 180,4px. L'échelle est de 44 ÷ 66,7 = 0,66, et le disque passe à 75,6 × 0,66 = 49,9px de large.

Deux coins prennent 88 % de la zone. Les 12 % qui restent, environ 49,2px, sont vides dans les deux sens : le rouge corail apparaît, en forme de croix. Dans mon Chrome, ses branches sont peintes sur 50px de large. Les deux bandes de html sont sous body. Elles ne se voient qu'entre les coins, où elles coupent la branche verticale en haut et en bas.

### 5. p : l'image entière, en plus petit

p a la même boîte de 100 × 0px, mais son débord est plus petit : sa zone fait 135,91 × 136,06px. Avec `50%/50%`, chaque coin prend un quart de l'image et le remet à sa place, sans le réduire. C'est donc l'image entière : un carré bleu nuit avec un disque de 75,6px.

`scale:.66` réduit le tout autour du centre. Le carré fait maintenant environ 90px de large, et le disque 49,9px, comme les quatre autres.

Ce carré cache le milieu de la croix. La branche horizontale devient une bande coupée au centre. De la branche verticale, il reste deux carrés.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| bande | 0 à 155, 245 à 400 | 125 à 175 | 155 × 50px chaque morceau |
| carrés | 175 à 225 | 55 à 105, 195 à 245 | 50 × 50px |
| disques autour | 105 à 155, 245 à 295 | 55 à 105, 195 à 245 | 50px |
| disque du milieu | 175 à 225 | 125 à 175 | 50px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le dégradé est écrit une fois pour trois boîtes. Avec un `border-image` complet sur chaque boîte et sans variable, la même image prend 255 caractères.
- La valeur de html est une valeur de repli. Avec `--s:5/59q 0;` défini sur html à la place, la même image prend 173 caractères.
- Sans le repli, avec `var(--s` (161 caractères), html n'a pas d'image de bordure. Les carrés se prolongent jusqu'aux bords du canevas, et 5 500 pixels changent.
- Le `border-image` vient en dernier, sa `)` n'est donc jamais écrite. Placé avant les règles imbriquées, la même image prend 170 caractères.
- body et p partagent le fond, le dégradé et la taille. Sans la règle de p (137 caractères), p peint la même image que body, la croix reste entière, et 6 578 pixels changent.
- `scale:.66` est nécessaire parce que le disque a la même taille dans les deux images. Sans lui (159 caractères), le disque du milieu fait 75,6px de large, son carré entame les quatre autres, et 8 962 pixels changent.
- Avec `50%` à la place de `66.7%` (167 caractères), chaque coin de body ne contient qu'un quart du disque, et 9 808 pixels changent.
- Avec `50%` à la place de `44%` (169 caractères aussi), les coins se touchent et il ne reste plus de rouge corail. 30 328 pixels changent.
- La deuxième valeur du débord rend la zone presque carrée. Avec `217q` tout seul (164 caractères), la zone fait 510px de large, les disques autour deviennent ovales, et 7 460 pixels changent.
- Les longueurs en `q` sont courtes : `59q`, `217q` et `164q` prennent chacune un caractère de moins que `55px`, `205px` et `155px`. Chacune de ces valeurs donne la même image en 170 caractères.
- Le padding n'a pas d'unité : le mode quirks le lit en pixels. Avec `px`, la même image prend 171 caractères.
- `&` vise html. Avec `html{`, la même image prend 172 caractères.
- Pas d'espace après la `)` du dégradé. Avec un espace, la même image prend 170 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 179 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 709 pixels diffèrent de la cible. 431 sont sur les bords des cinq disques, à moins de 1px du cercle. Les 278 autres sont sur les quatre côtés du carré de p, un peu plus petit que 90px, et l'écart y est de 21 niveaux au plus. Tous les autres bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, le padding sans unité est ignoré, et 68 388 pixels changent. Ajouter `px` ne suffit pas : body et p se retrouvent 8px plus bas, et 9 992 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
