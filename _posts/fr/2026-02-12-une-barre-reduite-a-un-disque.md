---
title: "Une barre réduite à un disque : un coffre à deux fentes en 117 caractères"
ref: 2026-02-12
permalink: /fr/2026/02/12/une-barre-reduite-a-un-disque/
description: "Comment une seule bordure, sur body et trois éléments vides, dessine la cible CSS Battle du 12 février 2026, un coffre violet avec deux fentes et un demi-disque sur le dessus."
target: /assets/targets/2026-02-12.png
target_url: https://cssbattle.dev/play/zA43eRUm0gVKqukSXx4Q
colors: ["#7060c0", "#b6ebe7"]
player: emohdaziz
chars: 117
score: 731.15
match: 100
code: |
  <p><p><h4><style>&{background:#b6ebe7;margin:92 22 2;*{border:32Q solid#7060c0;*{margin:80 0-210}h4{clip-path:circle(
---

La cible du 12 février montre un coffre violet sur un fond turquoise pâle, avec deux fines fentes et un demi-disque sur le dessus. Mohamed Ali fait tout avec une seule bordure : body dessine le tour, et trois éléments vides deviennent des barres épaisses. Les fentes sont les vides entre les barres. La dernière barre est réduite à un disque, dont la moitié dépasse du coffre.

Avec les **Couleurs pédagogiques**, body et les trois barres ont des couleurs différentes : on voit où chaque morceau s'arrête.

{% include animations/2026-02-12.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* la barre du bas */
<p>                             /* la barre du milieu */
<h4>                            /* le disque */
<style>
& {                             /* html */
  background: #b6ebe7;          /* couvre tout le canevas */
  margin: 92 22 2;              /* haut, côtés, bas */
  * {                           /* body, p, p, h4 */
    border: 32Q solid #7060c0;  /* 30px de large */
    * {                         /* p, p, h4 */
      margin: 80 0 -210;        /* chacun arrive 70px plus haut */
    }
    h4 {
      clip-path: circle(        /* un disque de 30px de rayon */
```

## Comment ça marche

### 1. Trois éléments à la suite

Un `<p>` se ferme tout seul quand un autre `<p>` ou un `<h4>` commence. Les deux p et le h4 sont donc côte à côte dans body. Le `<style>` est dans le h4, mais il n'est pas affiché. Les trois éléments ont donc l'air vides.

### 2. Qui reçoit quoi

En dehors de toute autre règle, `&` désigne html. Le `*` placé dedans veut dire « tout élément placé dans html » : body, les p et le h4 reçoivent donc la bordure. Le `*` suivant veut dire « tout élément placé dans un de ceux-là ». body n'en fait pas partie, seuls les p et le h4 reçoivent donc les marges.

html, lui, n'a pas de bordure. Son fond couvre tout le canevas, et c'est lui qu'on voit à travers les fentes.

### 3. body est le coffre

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks : un simple nombre compte en px dans `margin`, et html et body remplissent la hauteur de la fenêtre, moins les marges.

body garde aussi sa marge par défaut de 8px. Elle s'ajoute à celles de html : 92 + 8 = 100px en haut, 22 + 8 = 30px sur les côtés, 2 + 8 = 10px en bas. body fait 340 × 190, en (30 ; 100) : exactement le tour du coffre.

`32Q` vaut 30,24px, et mon Chrome arrondit cette bordure à 30px. Il reste 280 × 130 à l'intérieur de body, en (60 ; 130).

### 4. Une boîte vide avec une bordure est une barre

Un p vide n'a pas de hauteur. Mais il a quand même une bordure en haut et une bordure en bas, de 30px chacune, et elles se touchent. Cela fait une barre pleine, de 60px de haut et 280px de large. Les deux p et le h4 sont la même barre, trois fois.

### 5. Descendre de 80, remonter de 210

Le premier p se place 80px sous le haut de l'intérieur de body : 130 + 80 = 210. La barre finit en y = 270, sur les 10 premiers pixels de la bordure du bas de body.

Entre deux éléments, la marge du bas de l'un et la marge du haut du suivant fusionnent. Quand l'une est négative, elles s'additionnent : 80 - 210 = -130. Le deuxième p commence donc 130px au-dessus de la fin du premier : 270 - 130 = 140. Chaque barre fait 60px de haut, chacune arrive donc 70px plus haut que la précédente.

Les fentes sont les vides qui restent. L'une va de y = 130 à 140, entre la bordure du haut de body et le deuxième p. L'autre va de y = 200 à 210, entre les deux p. Les deux font 280 × 10.

### 6. Une barre réduite à un disque

Le h4 suit la même règle : 200 - 130 = 70. C'est une barre de 280 × 60 qui commence 30px au-dessus du coffre.

`circle()` sans rien dedans prend le centre de la boîte, et un rayon qui va jusqu'au côté le plus proche. Le centre est en (200 ; 100), et les côtés les plus proches sont ceux du haut et du bas, à 30px. La barre devient donc un disque de 60px.

Le disque est entier. Son centre est pile sur le bord haut du coffre : la moitié haute dépasse, et la moitié basse est sur la bordure de body, dans le même violet.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une seule bordure fait tout : le tour du coffre, les barres et le disque. Le violet n'est écrit qu'une fois.
- Les barres vont de bas en haut, et c'est ce qui permet au h4 de venir en dernier. Les `<p>` se ferment tout seuls, mais pas un `<h4>`. Avec le h4 en premier et `margin:-60 0 70`, il lui faut un `</h4>`, ce qui prend 122 caractères. Et la dernière marge est alors positive : body passe de 190 à 270px de haut, et 6 200 pixels changent.
- Le `h4` a son propre nom, la dernière règle peut donc le viser seul. Avec `<p a>` et `[a]`, la même image prend 119 caractères. `<b>` serait plus court, 115 caractères en tout, mais il ne ferme pas le p qui le précède. Il se retrouve dans le deuxième p, et 7 161 pixels changent.
- `circle(` sans rayon fait quatre caractères de moins que `circle(30px`.
- Les marges de html profitent des 8px de body. Avec `margin:25%30 10` sur body à la place, la même image prend 118 caractères.
- `&` fait trois caractères de moins que `html`.
- `32Q` fait un caractère de moins que `30px`, pour la même bordure.
- Un signe moins peut toucher le nombre qui le précède, comme dans `0-210`, et un `#` peut toucher le mot qui le précède, comme dans `solid#7060c0`.
- En mode quirks, les marges se passent d'unité. Avec `px` partout sauf sur le `0`, la même image prend 127 caractères.
- Le `clip-path` vient en dernier, sa `)` peut donc sauter. Avec les deux règles intérieures échangées, la même image prend 118 caractères.
- Rien n'est fermé à la fin. Avec `)}}}</style>`, la même image prend 129 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 82 pixels s'écartent de plus de 8 niveaux de la cible. Ils sont tous le long de la courbe du demi-disque. Les côtés du coffre et les fentes sont exacts. Quand je dessine le demi-disque avec un carré de 60px et `border-radius:50%`, 84 pixels s'écartent, le long de la même courbe. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
