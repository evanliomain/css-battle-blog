---
title: "Une ombre rose ouvre le cadre : une lettre a en 126 caractères"
ref: 2025-10-22
permalink: /fr/2025/10/22/une-ombre-rose-ouvre-le-cadre/
description: "Comment deux cadres avec la même bordure, et une ombre de la couleur du fond, dessinent la lettre a de la cible CSS Battle du 22 octobre 2025."
target: /assets/targets/2025-10-22.png
target_url: https://cssbattle.dev/play/PzMePcB4kuRd0ZzD83TC
colors: ["#d62e65", "#eeeeee"]
player: levito
chars: 126
score: 720.37
match: 100
code: |
  <style>*{margin:60 140;border:32q solid#EEE;border-radius:1in;background:#D62E65;*{margin:70-30-30;box-shadow:-53q -53q#D62E65
---

La cible du 22 octobre montre une lettre a gris clair sur un fond rose fuchsia. Elle est dessinée d'un trait épais : une arche ronde en haut, une jambe verticale à droite, et une boucle fermée en bas, avec un petit trou en forme de pilule. Le bout de l'arche est coupé net. Veit Lehmann la dessine avec deux cadres, html et body, qui partagent la même bordure. L'ombre de body, de la couleur du fond, efface ensuite une partie de html et ouvre la lettre.

Les **Couleurs pédagogiques** permettent de voir cette ombre, et de distinguer les deux cadres.

{% include animations/2025-10-22.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et body aussi */
  margin: 60 140;               /* html : 120 × 180px */
  border: 32q solid#EEE;        /* le trait épais, 30px */
  border-radius: 1in;           /* 96px, trop grand : 60px sur html, 40px sur body */
  background: #D62E65;          /* le canevas, et le trou de la boucle */
  * {                           /* body */
    margin: 70 -30 -30;         /* 120 × 80px, par-dessus les bordures de html */
    box-shadow: -53q -53q       /* une copie 50px à gauche, 50px plus haut… */
      #D62E65                   /* …qui efface la barre gauche de html */
```

## Comment ça marche

### 1. Un cadre au centre du canevas

Il n'y a pas de doctype, la page est donc en mode quirks : une marge sans unité est lue en px, et html remplit la hauteur de la fenêtre, moins ses marges. html fait donc 400 − 2 × 140 = 120px de large et 300 − 2 × 60 = 180px de haut.

`q` est un quart de millimètre, soit 0,945px. `32q` fait 30,24px, et Chrome dessine une bordure de 30px. Le fond de html va à tout le canevas, on ne voit donc que sa bordure.

### 2. Un arrondi trop grand, exprès

`1in` fait 96px. Deux coins de 96px sur le même côté demandent 192px. Quand un côté est trop court, le navigateur réduit tous les coins de la boîte dans la même proportion :

| | côté le plus court | rayon extérieur | rayon intérieur |
| --- | --- | --- | --- |
| html | 120px | 96 × 120 / 192 = 60px | 60 − 30 = 30px |
| body | 80px | 96 × 80 / 192 = 40px | 40 − 30 = 10px |

Une seule valeur donne deux rayons différents, et chacun fait exactement la moitié du côté le plus court. Le haut de html est un demi-cercle : c'est l'arche du a.

### 3. body par-dessus le bas de html

Le second `*` est dans le premier, il vise donc ce qui est à l'intérieur de html : body. Il vise aussi head et style, mais ils ne sont pas affichés. body garde la bordure, l'arrondi et le fond, et reçoit seulement de nouvelles marges.

Entre les bordures de html, il y a une place de 60 × 120px. Les trois valeurs de `70-30-30` sont le haut, les côtés et le bas :

- sur les côtés, -30px chacun : 60 + 2 × 30 = 120px, toute la largeur de html ;
- 70px en haut et -30px en bas : 120 − 70 + 30 = 80px.

body va de y = 160 à y = 240. Il couvre la bordure du bas de html. En haut à droite, son coin est arrondi, mais la barre droite de html est derrière et remplit le vide. Il ne reste qu'un creux minuscule sur le bord droit, vers y = 190. Les coins du bas de html commencent à tourner à y = 180, et ceux du haut de body ne finissent qu'à y = 200. Entre les deux, le bord recule de moins de 1px.

Le trou de la boucle est ce qui reste entre les bordures de body : 120 − 60 = 60px sur 80 − 60 = 20px, avec des coins de 10px. C'est une pilule.

### 4. Le fond nettoie le trou

html est derrière la boucle, et l'intérieur de ses coins du bas a un rayon de 30px, plus grand que les 10px du trou. Ces deux coins se verraient dans la pilule. Le fond de body les cache. Sans lui, 401 pixels changent, dont 358 dans le trou.

### 5. L'ombre ouvre la lettre

À ce stade, l'image est un grand cadre avec une boucle en bas. Il reste à enlever la barre gauche.

`-53q` fait -50,08px. L'ombre n'a pas de flou, c'est donc une copie nette de body, 50,08px plus à gauche et 50,08px plus haut. Elle va de x = 89,92 à x = 209,92, et de y = 109,92 à y = 189,92.

Une ombre est peinte juste avant sa propre boîte. html vient en premier, puis l'ombre de body, puis body. L'ombre couvre donc html, et body couvre l'ombre. Comme elle a la couleur du canevas, elle agit comme une gomme :

- la barre gauche de html est coupée à y = 110, et cachée de là jusqu'à body ;
- la barre droite commence à x = 230, 20px après la fin de l'ombre : elle reste intacte.

L'ombre a aussi des coins de 40px. Son bord du haut n'est plat qu'entre x = 130 et x = 170, et la barre est coupée juste là, de x = 141 à x = 171. C'est pour cela que la coupe est nette.

Sans l'ombre, 1 873 pixels changent. Ils sont tous entre x = 140 et x = 172, et entre y = 110 et y = 190.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| toute la lettre | 140 à 260 | 60 à 240 | 120 × 180px |
| la boucle | 140 à 260 | 160 à 240 | 120 × 80px |
| le trou | 170 à 230 | 190 à 210 | 60 × 20px |
| le bout de l'arche | 141 à 171 | 110 | 30px de large |

## Notes de golf

Ci-dessous, je compte un pixel comme changé quand il bouge de plus d'un niveau sur 255, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change.

- Une seule règle donne la bordure, l'arrondi et le fond aux deux boîtes. body n'a besoin que de ses marges et de son ombre.
- Les règles sont imbriquées. Avec `}body{` à la place de `;*{`, la même image prend 129 caractères.
- Le fond doit être sur les deux boîtes. Avec `&{background:#D62E65}` pour html seul, le code prend 128 caractères, et 401 pixels changent.
- `1in` prend un caractère de moins que `60px`, qui donne la même image en 127 caractères. Tout arrondi trop grand pour les deux boîtes fait le même travail : avec `9in` (126 caractères aussi), aucun pixel ne change.
- `50%` a trois caractères aussi, mais il fait des ellipses : 2 575 pixels changent.
- Sans l'arrondi (108 caractères), les deux cadres ont des coins carrés, et 3 411 pixels changent.
- `32q` prend un caractère de moins que `30px`. Avec `30px`, la même image prend 127 caractères.
- `-53q -53q` prend deux caractères de moins que `-50px -50px`, qui donne la même image en 128 caractères.
- L'ombre doit aussi aller vers la gauche. Avec `0-53q` (122 caractères), elle reste juste au-dessus de body et efface aussi la barre droite : 1 964 pixels changent.
- Les 70px en haut de body fixent sa hauteur. Avec `margin:-30` (121 caractères), body est aussi grand que html et le couvre en entier. La lettre n'est plus qu'un cadre ovale, et 5 126 pixels changent.
- La troisième valeur est nécessaire aussi. Avec `70-30` (123 caractères), body a aussi 70px en bas. Il ne fait plus que 60px de haut, html passe à 260px, et 7 708 pixels changent.
- Un signe moins peut suivre directement un nombre, comme dans `70-30-30`. Avec les espaces, la même image prend 128 caractères.
- Pas d'espace avant un `#`. Avec un espace aux deux endroits, la même image prend 128 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 138 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 136 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 593 pixels diffèrent de la cible de plus d'un niveau. 572 d'entre eux sont sur les courbes, à moins de 1px du bord. Les 21 autres sont le creux du bord droit : ils sont dans la colonne x = 259, de y = 180 à y = 200, là où la cible a un bord rectiligne. Les autres bords rectilignes sont identiques. 222 autres pixels diffèrent d'un seul niveau, ce que je ne vois pas à l'œil.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 40 876 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, body ne fait que 60px de haut, son trou se ferme, et 3 628 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
