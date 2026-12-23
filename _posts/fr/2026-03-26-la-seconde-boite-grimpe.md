---
title: "La seconde boîte grimpe par-dessus la première : huit demi-disques en 105 caractères"
ref: 2026-03-26
permalink: /fr/2026/03/26/la-seconde-boite-grimpe/
description: "Comment deux paragraphes vides, quatre bordures en pointillés et un clip-path dessinent la cible CSS Battle du 26 mars 2026, deux colonnes de demi-disques crème sur fond rouge."
target: /assets/targets/2026-03-26.png
target_url: https://cssbattle.dev/play/sIshsq26NAqhlzp8UoHm
colors: ["#a82828", "#fef6e2"]
player: levito
chars: 105
score: 747.04
match: 100
code: |
  <p><p><style>&{background:#A82828}p{margin:90 22-530;border-block:35vw dotted#FEF6E2;clip-path:inset(25%0
---

La cible du 26 mars montre deux colonnes de demi-disques crème sur un canevas rouge, avec une fine fente rouge au milieu. Veit Lehmann les dessine avec deux paragraphes vides. Chacun a une bordure en pointillés en haut et en bas, avec des points si gros qu'il n'en tient que deux. Une marge négative envoie le second paragraphe au-dessus du premier, et un seul `clip-path` coupe tous les disques en deux.

Les **Couleurs pédagogiques** distinguent les quatre bordures, et la **Vue large** montre les deux boîtes qui dépassent du canevas.

{% include animations/2026-03-26.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                                /* deux boîtes vides */
<style>
& {                                   /* html */
  background: #A82828;                /* tout le canevas */
}
p {
  margin: 90 22 -530;                 /* haut, côtés, bas */
  border-block: 35vw dotted #FEF6E2;  /* haut et bas : points de 140px */
  clip-path: inset(25% 0              /* garde la moitié centrale */
```

## Comment ça marche

### 1. Un canevas rouge

Au premier niveau, hors de toute règle, `&` désigne l'élément racine : html. Le fond de html ne se limite pas à sa boîte, il peint tout le canevas. J'ai vérifié en donnant à html une marge de 50px : le canevas reste rouge jusque dans ses coins.

### 2. Le premier p

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où une marge sans unité est en px. `90 22-530` contient trois valeurs, car le signe moins commence un nouveau nombre : 90px en haut, 22px de chaque côté, −530px en bas.

- Sur les côtés, body a sa marge par défaut de 8px. 8 + 22 = 30, le p va donc de x = 30 à 370. Il fait 340px de large.
- En haut, les 8px de body et les 90px du p se touchent. Ces marges fusionnent : seule la plus grande compte, et le p commence à y = 90, pas à 98.

Le p n'a rien à afficher, son contenu fait donc 0px de haut. Toute sa hauteur vient de ses bordures.

### 3. Deux points par bordure

`border-block`, c'est la bordure du haut et celle du bas. `35vw` font 35 % des 400px de large : 140px. La boîte fait 2 × 140 = 280px de haut, de y = 90 à 370.

Une bordure en pointillés est une rangée de points ronds, aussi larges que la bordure. Ici, ce sont des disques de 140px. Mon Chrome en met un à chaque bout. Il reste 340 − 2 × 140 = 60px entre les deux, trop peu pour un troisième. Chaque bordure dessine donc deux disques, de x = 30 à 170 et de x = 230 à 370.

Un p donne quatre disques : deux centrés sur y = 160, deux sur y = 300. Ils se touchent à y = 230.

### 4. Le second p remonte

Entre les deux p, la marge du bas du premier et celle du haut du second fusionnent aussi. Quand l'une est négative, elles s'additionnent : 90 − 530 = −440px. Le premier p finit à y = 370, le second commence donc à 370 − 440 = −70. Il finit à y = 210.

C'est la même boîte, 160px plus haut. Ses disques sont centrés sur y = 0 et y = 140, et ils se touchent à y = 70.

Le second p a aussi −530px en bas. Là, la marge fusionne avec celle de body, et body grandit : 732px de haut, jusqu'à y = 822. Il n'a pas de fond, cela ne se voit donc pas. Avec 0 pour cette marge, les deux p restent à la même place.

### 5. La moitié de chaque disque

`clip-path:inset(25%0` retire 25 % de la boîte en haut et en bas, et rien sur les côtés. 25 % de 280 font 70px : exactement un demi-disque. La bordure du haut garde la moitié basse de ses disques, celle du bas garde leur moitié haute.

- Le premier p garde y = 160 à 300 : les quatre demi-disques sous la fente.
- Le second p garde y = 0 à 140 : les quatre demi-disques au-dessus.

### 6. La fente rouge

La partie gardée du second p s'arrête à y = 140, celle du premier commence à y = 160. Les 20px entre les deux sont le canevas nu.

C'est aussi le seul endroit où la découpe se voit. Les deux autres coupes tombent à y = 0 et y = 300, sur les bords du canevas. Sans le `clip-path`, les disques des deux p se chevauchent au milieu et remplissent la fente. 5 600 pixels changent, tous entre y = 140 et 160.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- `<p><p>` donne deux boîtes en 6 caractères, sans balise fermante. Avec un seul `<p>` (102 caractères), la moitié haute de l'image est vide, et 31 134 pixels changent.
- Une seule marge place les deux boîtes. Sans `-530` (101 caractères), le second p commence à y = 460, sous le canevas, et les mêmes 31 134 pixels changent.
- Les boîtes peuvent aussi aller dans l'autre ordre, avec le premier p en haut : `margin:-78 22-120`. Mais il faut un signe moins de plus, donc 106 caractères. Les boîtes tombent aux mêmes endroits, et seuls 40 pixels changent, sur les bords ronds. Il faut −78 pour arriver à −70, à cause des 8px de body.
- Les bordures en pointillés dessinent des disques sans `border-radius` ni dégradé. Avec `solid` (104 caractères), chaque bordure est une bande pleine, et 34 555 pixels changent.
- `border-block` est long, mais `border` (99 caractères) ajoute aussi les côtés gauche et droit. Les bords ronds disparaissent, et 17 755 pixels changent.
- `35vw` fait un caractère de moins que `140px`, qui donne la même image en 106. `148q` est aussi court que `35vw`, mais il fait 139,84px, et mon Chrome arrondit une bordure au pixel entier inférieur : 139px. 5 601 pixels changent.
- `25%0` a besoin de son zéro. Avec `inset(25%` (104 caractères), la découpe retire aussi 85px de chaque côté, et 39 566 pixels changent.
- `25%` est aussi plus court que `70px` : avec `inset(70px 0`, la même image prend 107 caractères.
- `&` désigne html en un caractère. Avec `html{`, la même image prend 108 caractères.
- Pas besoin d'espace avant un signe moins, avant `#` ni après `%`. Avec `22 -530`, avec ` #FEF6E2` ou avec `25% 0`, la même image prend 106 caractères à chaque fois.
- Rien n'est fermé à la fin. Avec `)}</style>`, la même image prend 115 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes demi-disques que la cible, avec les mêmes aplats et les mêmes bords droits. 1 636 pixels diffèrent de la cible de plus de 8 dans un canal, jusqu'à 145, et tous sont à 0,62px au plus du bord d'un disque. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
