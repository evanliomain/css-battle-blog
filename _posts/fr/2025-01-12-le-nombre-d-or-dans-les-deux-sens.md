---
title: "Le nombre d'or dans les deux sens : deux escaliers en 150 caractères"
ref: 2025-01-12
permalink: /fr/2025/01/12/le-nombre-d-or-dans-les-deux-sens/
description: "Comment deux ombres intérieures sur six boîtes imbriquées, avec une police qui rétrécit et une hauteur de ligne qui grandit, dessinent les deux escaliers de Fibonacci de la cible CSS Battle du 12 janvier 2025."
target: /assets/targets/2025-01-12.png
target_url: https://cssbattle.dev/play/4uHWbv9gxA4oilPBz1vK
colors: ["#668884", "#eed9d9"]
player: selenit
chars: 150
score: 695.76
match: 100
code: |
  <dl><dl><dl><p><style>*{margin:30;*{margin:0}padding:40 0 0;background:#668884;color:EED9D9;box-shadow:inset.717lh 0,inset -23.45em 0;font:62%/1.62lh'
---

La cible du 12 janvier montre deux escaliers rose pâle sur un fond gris-vert. Celui de gauche s'élargit vers le bas, celui de droite vers le haut. Leurs marches font 21, 34, 55, 89, 144 et 233px de large : six nombres de Fibonacci à la suite, chacun environ 1,62 fois plus grand que le précédent. Ilya Streltsyn imbrique six boîtes et leur donne à toutes les deux mêmes ombres intérieures. À chaque niveau, la hauteur de ligne est multipliée par 1,62, et la taille de police par 0,62. Une ombre suit la première, l'autre suit la seconde.

Les **Couleurs pédagogiques** permettent de distinguer les deux ombres, et de voir les boîtes qui se couvrent.

{% include animations/2025-01-12.html lang=page.lang %}

## Le code, aéré

```css
<dl><dl><dl><p>                 /* html > body > dl > dl > dl > p */
<style>
* {                             /* les six boîtes */
  margin: 30;                   /* html : 340 × 240px */
  * {
    margin: 0                   /* pas de marge pour les cinq autres */
  }
  padding: 40 0 0;              /* chaque boîte commence 40px sous son parent */
  background: #668884;          /* cache le parent, sauf sa première rangée */
  color: EED9D9;                /* la couleur des ombres */
  box-shadow:
    inset.717lh 0,              /* bande à gauche : de 20,9px à 233,3px */
    inset -23.45em 0;           /* bande à droite : de 232,6px à 21,3px */
  font: 62%/1.62lh'             /* em × 0,62, lh × 1,62 à chaque niveau */
```

## Comment ça marche

### 1. Six boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. Un dl peut contenir un autre dl, et un dl peut contenir un p. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc six boîtes : html, body, trois dl et p. Cela fait une boîte par rangée.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge ou un padding sans unité est en pixels.

- `margin:30` laisse 400 − 60 = 340px de large à html. En mode quirks, html remplit aussi la hauteur de la fenêtre, moins ses marges : 300 − 60 = 240px.
- Le `*{margin:0}` imbriqué vise tout ce qui est dans html. Il vient après `margin:30`, c'est donc lui qui gagne à cet endroit. Il retire aussi les marges par défaut de body, des dl et de p.
- `padding:40 0 0` laisse 40px vides en haut de chaque boîte, puis vient son enfant.

Toutes les boîtes ont la même largeur et le même bas. Seul le haut change, et les hauteurs s'additionnent : 6 × 40 = 240px.

| | y | hauteur | rangée encore visible |
| --- | --- | --- | --- |
| html | 30 à 270 | 240px | 30 à 70 |
| body | 70 à 270 | 200px | 70 à 110 |
| premier dl | 110 à 270 | 160px | 110 à 150 |
| deuxième dl | 150 à 270 | 120px | 150 à 190 |
| troisième dl | 190 à 270 | 80px | 190 à 230 |
| p | 230 à 270 | 40px | 230 à 270 |

### 2. Deux bandes par boîte

Une ombre intérieure sans flou, décalée vers la droite, laisse une bande unie sur le côté gauche de la boîte. Décalée vers la gauche, elle laisse une bande sur le côté droit. Le code écrit une ombre de chaque.

Aucune couleur n'est écrite dans les ombres, elles prennent donc celle du texte. C'est `EED9D9` : le mode quirks l'accepte sans le `#`.

### 3. Chaque boîte couvre la suite

Les bandes descendent jusqu'en bas de leur boîte. Mais une ombre intérieure est peinte sous les enfants, et chaque enfant a un fond uni. Il couvre tout son parent, sauf les 40px de padding. Chaque paire de bandes ne reste donc visible que sur une rangée.

Le fond de html va à tout le canevas. C'est le cadre autour des escaliers, de la même couleur.

### 4. Une unité qui grandit, une unité qui rétrécit

`font:62%/1.62lh'` fixe la taille de police, puis la hauteur de ligne. Les deux se comptent sur le parent :

- `62%` fait 62 % de la taille de police du parent. Pour html, ce sont les 16px du navigateur.
- Dans une hauteur de ligne, `1.62lh` fait 1,62 fois la hauteur de ligne du parent. Pour html, mon Chrome part de 18px.

D'une boîte à la suivante, `lh` grandit donc, et `em` rétrécit :

| | `1em` | `1lh` | gauche, `.717lh` | droite, `23.45em` |
| --- | --- | --- | --- | --- |
| html | 9,92px | 29,16px | 20,9px | 232,6px |
| body | 6,15px | 47,24px | 33,9px | 144,2px |
| premier dl | 3,81px | 76,53px | 54,9px | 89,4px |
| deuxième dl | 2,36px | 123,97px | 88,9px | 55,4px |
| troisième dl | 1,47px | 200,84px | 144,0px | 34,4px |
| p | 0,91px | 325,36px | 233,3px | 21,3px |

À partir du premier dl, mon Chrome annonce une taille de police de 6px, son minimum. Le `em` des ombres suit quand même la vraie taille : je lis 89,42px sur le premier dl, soit 23,45 × 3,81.

L'apostrophe seule à la fin est le nom de la police. Elle ouvre un texte qui ne se ferme jamais, et le navigateur lit un nom vide. `font` a besoin d'un nom pour être valide.

### 5. Pourquoi 62 % et 1,62

Dans la suite de Fibonacci, chaque nombre est la somme des deux précédents : 21 + 34 = 55, 34 + 55 = 89, et ainsi de suite. Le rapport entre deux voisins s'approche du nombre d'or, 1,618. Ici, 34 ÷ 21 = 1,619, et 233 ÷ 144 = 1,618.

Pour monter dans la suite, on multiplie par 1,618. Pour descendre, on divise par 1,618, ce qui revient à multiplier par 0,618. Les décimales sont les mêmes : le nombre d'or est le seul nombre positif dont l'inverse vaut lui-même moins 1. C'est pour cela que le code a `62%` d'un côté de la barre et `1.62` de l'autre.

Les deux escaliers utilisent les six mêmes nombres, dans l'ordre inverse. Après un demi-tour, chacun tombe sur l'autre.

### 6. Face à la cible

Les rangées sont identiques. Pour les largeurs, tous les bords sont à moins d'un demi-pixel :

| rangée | gauche, cible | gauche, calcul | droite, cible | droite, calcul |
| --- | --- | --- | --- | --- |
| 1 | 21px | 20,91px | 233px | 232,62px |
| 2 | 34px | 33,87px | 144px | 144,23px |
| 3 | 55px | 54,87px | 89px | 89,42px |
| 4 | 89px | 88,89px | 55px | 55,44px |
| 5 | 144px | 144,00px | 34px | 34,37px |
| 6 | 233px | 233,28px | 21px | 21,31px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les ombres sont écrites une seule fois. Avec les douze largeurs exactes dans deux variables que chaque niveau remplace, `*{--a:34px;--b:-9pc;*{…`, et sans `font`, le code prend 248 caractères. 440 pixels changent, tous sur les bords des marches.
- Avec les mêmes largeurs sur toutes les rangées, `inset 21px 0,inset -233px 0` et sans `font`, le code prend 130 caractères. Il dessine deux bandes unies, et 37 920 pixels changent.
- La hauteur de ligne a besoin de son `lh`. Avec `62%/1.62` (148 caractères), elle fait 1,62 fois la taille de police de la boîte elle-même, et elle ne grandit plus. Les bandes de gauche passent de 11,5px à 7px, et 21 400 pixels changent.
- L'apostrophe ne peut pas partir. Sans elle (149 caractères), le navigateur ignore tout le `font`. Les deux bandes sont alors trop larges pour la boîte, toutes les rangées sont roses, et 35 720 pixels changent.
- L'apostrophe est aussi le nom le plus court. Avec `62%/1.62lh a`, la même image prend 151 caractères.
- `font` fixe les deux tailles d'un coup. Avec `font-size:62%;line-height:1.62lh`, la même image prend 166 caractères.
- Les décimales des ombres sont utiles, car une erreur sur html grandit ou rétrécit avec la bande. Avec `.72lh` (149 caractères), la première marche fait 21,0px, mais la dernière fait 234,3px, et 400 pixels changent. Avec `-23em` (147 caractères), la marche la plus large à droite fait 228,2px, et 720 pixels changent.
- `*{margin:0}` ne peut pas partir. Sans lui (139 caractères), chaque boîte perd 30px de chaque côté, la page fait 480px de haut, et 34 650 pixels changent.
- Sa place compte aussi. Écrit avant `margin:30` (150 caractères aussi), il perd, et les mêmes 34 650 pixels changent. Écrit à la fin, il oblige à fermer d'abord le nom de la police avec une seconde apostrophe, et la même image prend 151 caractères.
- Il est imbriqué. Avec `}* *{margin:0}*{` au milieu, la même image prend 154 caractères.
- `padding` a besoin de ses deux zéros. Avec `padding:40` (146 caractères), chaque boîte est aussi 80px moins large que son parent, et 41 090 pixels changent.
- Le fond est sur toutes les boîtes. Avec `&{background:#668884}` pour html seulement (152 caractères), les bandes des parents se voient à travers, et 26 360 pixels changent.
- La couleur du texte est écrite une fois pour deux ombres. Avec `#EED9D9` dans chaque ombre et sans `color`, la même image prend 151 caractères. Avec un `#` dans `color`, elle en prend 151 aussi.
- `<p>` termine l'imbrication et économise un caractère. Avec un quatrième `<dl>`, la même image prend 151 caractères. Avec quatre `<p>` (147 caractères), ils se suivent dans body au lieu de s'imbriquer, et 18 600 pixels changent.
- Sans `<p>` (147 caractères), la dernière rangée montre les bandes de body, et 9 960 pixels changent.
- `inset.717lh` se passe d'espace : le point commence un nombre. Avec un espace, la même image prend 151 caractères. L'espace avant `-23.45em` doit rester. Sans lui (149 caractères), le navigateur lit un seul mot, les ombres disparaissent, et 46 320 pixels changent.
- Pas de `;` après le `}` de la règle imbriquée. Avec lui, la même image prend 151 caractères.
- La marge et le padding n'ont pas d'unité. Avec `px`, la même image prend 154 caractères.
- Rien n'est fermé à la fin. Avec `'}</style>` en plus, la même image prend 160 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 440 pixels diffèrent de la cible. Ce sont onze colonnes de 40 pixels, sur les bords des marches, là où la largeur n'est pas un nombre entier. Le seul bord identique est celui de 144px à gauche. Chrome 134, sorti en mars 2025, donne exactement la même image.

L'escalier de gauche dépend de l'écran. Avec deux pixels d'écran pour un pixel CSS, mon Chrome part d'une ligne de 18,5px au lieu de 18px. La dernière marche de gauche fait alors 239,8px de large. L'escalier de droite ne change pas.

Il n'y a pas de texte, et le nom de la police ne compte pas ici : avec `arial` à la place de l'apostrophe, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, la marge, le padding et la couleur sont ignorés, les boîtes font 0px de haut, et 46 320 pixels changent. Avec un doctype, `px` et un `#` devant la couleur du texte, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
