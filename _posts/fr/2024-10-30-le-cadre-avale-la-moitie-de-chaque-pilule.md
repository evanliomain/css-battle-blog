---
title: "Le cadre avale la moitié de chaque pilule : un bloc à deux encoches en 97 caractères"
ref: 2024-10-30
permalink: /fr/2024/10/30/le-cadre-avale-la-moitie-de-chaque-pilule/
description: "Comment une seule bordure, donnée à html et à deux p vides, dessine le cadre jaune et les deux encoches de la cible CSS Battle du 30 octobre 2024."
target: /assets/targets/2024-10-30.png
target_url: https://cssbattle.dev/play/97NyxULfYa4ix7qUMBIA
colors: ["#eeb850", "#aa445f"]
player: levito
chars: 97
score: 758.69
match: 100
code: |
  <p><p><style>&,p{border:5ch solid#EEB850;background:#AA445F}p{margin:180 82-480;border-radius:1in
---

La cible du 30 octobre montre un bloc rose foncé dans un épais cadre jaune. Deux encoches jaunes aux coins arrondis l'entament, une au milieu du bord du haut, une au milieu du bord du bas. Veit Lehmann donne la même bordure à html et à deux p vides. Sur html, elle fait le cadre. Sur chaque p, elle se referme sur elle-même et fait une pilule jaune. Une moitié de chaque pilule est posée sur le cadre, où elle ne se voit pas. L'autre moitié est l'encoche.

Les **Couleurs pédagogiques** montrent les pilules entières, et la **Vue large** montre où la seconde arriverait sans sa marge négative.

{% include animations/2024-10-30.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                         /* deux p vides : les pilules */
<style>
&, p {                         /* html et les deux p, pas body */
  border: 5ch solid#EEB850;    /* 40px dans mon Chrome */
  background: #AA445F          /* seul celui de html se voit */
}
p {
  margin: 180 82-480;          /* haut, côtés, bas */
  border-radius: 1in           /* 96px demandés, 40px obtenus */
```

## Comment ça marche

### 1. Une règle pour trois boîtes

Le navigateur ajoute html, head et body. Un p ne peut pas contenir un autre p : le second `<p>` ferme donc le premier, et les deux sont des enfants de body. La balise `<style>` se retrouve dans le second p. head et style ne sont pas affichés.

En dehors de toute autre règle, `&` vise html. `&,p` donne donc la bordure et le fond à html et aux deux p. body ne reçoit rien : il reste invisible, avec sa marge par défaut de 8px.

| | x | y | taille | contenu |
| --- | --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px | 320 × 220px |
| premier p | 130 à 270 | 220 à 300 | 140 × 80px | 60 × 0px |
| second p | 130 à 270 | 0 à 80 | 140 × 80px | 60 × 0px |

### 2. html est le cadre

`5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 40px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre. Sa bordure fait le tour du canevas, et son fond remplit les 320 × 220px qui restent à l'intérieur.

### 3. Un p, c'est deux bordures collées

Les p sont vides, leur contenu fait donc 0px de haut. La bordure du haut et celle du bas se touchent : 40 + 0 + 40 = 80px de jaune plein.

Les p ont aussi le fond rose foncé, mais il ne se voit jamais. Avec un fond vert vif sur les p, aucun pixel ne change.

### 4. Des pilules de 140px de large

Le cadre laisse 320px de large. La marge de body prend 8px de chaque côté, il reste 304px. Avec 82px de chaque côté, un p fait 304 − 2 × 82 = 140px de large.

`1in` fait 96px. Deux coins de 96px ne tiennent pas dans 80px de haut : le navigateur réduit donc tous les rayons à 40px, la moitié de la hauteur. Les bouts sont des demi-cercles.

### 5. Le premier p fait l'encoche du bas

Le contenu de html commence à y = 40. body n'a pas de bordure : sa marge de 8px et les 180px du premier p fusionnent, et la plus grande gagne. Le p commence à y = 40 + 180 = 220 et finit à y = 300, en bas du canevas.

Le cadre commence à y = 260. La moitié haute de la pilule en dépasse : c'est l'encoche. La moitié basse est posée sur le cadre, jaune sur jaune.

### 6. Le second p fait l'encoche du haut

Entre les deux p, la marge basse du premier et la marge haute du second fusionnent aussi. Quand l'une est négative, le navigateur les additionne : 180 − 480 = -300px. Le second p commence à 300 − 300 = 0, en haut du canevas. Cette fois, c'est la moitié basse de la pilule qui dépasse du cadre.

Le second p finit lui aussi par -480px. Au total, les marges et les deux p prennent 180 + 80 − 300 + 80 − 480 = -440px. Rien ne pousse le bas de html, et le cadre se ferme à y = 300.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bloc rose foncé | 40 à 360 | 40 à 260 |
| encoche du haut | 130 à 270 | 40 à 80 |
| encoche du bas | 130 à 270 | 220 à 260 |

Le bord plat de chaque encoche va d'environ x = 170 à x = 230. Les deux coins arrondis ont un rayon de 40px.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle pour le cadre et les pilules. Avec la bordure écrite une fois pour html et une fois pour p, la même image prend 119 caractères.
- Le fond est aussi dans cette règle, même si les p n'en ont pas besoin. Avec une règle à part pour html, `&{background:#AA445F}`, la même image prend 99 caractères.
- `*` prend deux caractères de moins que `&,p`, mais il donne aussi la bordure à body (95 caractères). Un second cadre apparaît dans le premier, les p ne font plus que 80px de large, et 31 931 pixels changent.
- Le second `<p>` coûte 3 caractères. Sans lui (94 caractères), l'encoche du haut manque, et 5 087 pixels changent.
- Le `-480` coûte 4 caractères. Sans lui (93 caractères), la marge basse fait aussi 180px. Le second p arrive à y = 480, html fait 780px de haut, le bas du cadre sort du canevas, et 13 055 pixels changent.
- Il doit être exact. Avec `-470` (97 caractères aussi), l'encoche du haut est plus profonde de 10px, et 1 758 pixels changent.
- Le dernier p en haut, c'est le bon ordre. Avec `margin:-48 82 188` (97 caractères aussi), le premier p est en haut et les pilules sont aux mêmes endroits. Mais il reste 188px sous le second : html fait 528px de haut, le bas du cadre sort du canevas, et 7 968 pixels changent.
- Le `82` compense les 8px de body. Avec `*{margin:0}` au début et `90` à la place, la même image prend 108 caractères.
- `1in` doit seulement être assez grand. Il prend un caractère de moins que `40px`, qui donne la même image en 98 caractères. Sans `border-radius` (79 caractères), les encoches ont des coins carrés, et 1 753 pixels changent.
- `5ch` prend un caractère de moins que `40px`, qui donne la même image en 98 caractères.
- Pas d'espace avant le `#` de la bordure, ni avant `-480`. Avec l'un ou l'autre, la même image prend 98 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 104 caractères. L'espace avant `-480px` devient alors nécessaire.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 106 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées : ses aplats sont en `#edb850` et `#ab445f`, à un niveau de ceux du code. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 54 pixels diffèrent alors de la cible. Ils sont tous sur les coins arrondis des encoches, à moins de 1px de la courbe. Les bords rectilignes sont identiques.

`5ch` dépend de la police par défaut, Times dans mon Chrome. Avec Arial, les bordures font 44px d'épaisseur, et 7 105 pixels changent.

La page défile : body est invisible, mais il descend jusqu'à y = 732. Si la barre de défilement prend de la place, 15px dans mon test, le côté droit du cadre et celui des encoches se décalent vers la gauche.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 53 793 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 80px de haut, et 33 536 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
