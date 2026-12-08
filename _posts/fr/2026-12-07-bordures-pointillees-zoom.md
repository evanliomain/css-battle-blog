---
title: "Des bordures pointillées sous zoom 20 : quatre demi-disques en 102 caractères"
lang: fr
ref: 2026-12-07
permalink: /fr/2026/12/07/bordures-pointillees-zoom/
description: "Comment deux paragraphes vides, une bordure pointillée sous zoom et des marges en pourcentage dessinent la cible CSS Battle du 7 décembre 2026 : quatre demi-disques violets sur fond rose."
target: /assets/targets/2026-12-07.png
target_url: https://cssbattle.dev/play/q9ODXiCy42h07HPpCeqO
colors: ["#ed6a9d", "#605ba5"]
player: emohdaziz
chars: 102
score: 751.31
match: 100
code: |
  <p> <p> <style>*{background:#ed6a9d;margin:-51%15%5.9;p{border:dotted;border-color:605ba5#0000;zoom:20
---

La cible du 7 décembre est rose, avec quatre demi-disques violets au milieu, deux en haut et deux en bas, comme les pétales d'une fleur. Mohamed Ali les dessine avec deux paragraphes vides. Chacun a une bordure pointillée de 60px, violette en haut et en bas, transparente sur les côtés : les points des coins sont coupés en deux. Les marges sont en pourcentage, et `zoom:20` grossit la bordure sans écrire une seule unité.

Utilisez **Teaching colors** pour distinguer `html`, le `body` et les paragraphes. La **Wide view** montre où mon Chrome les place.

{% include animations/2026-12-07.html lang=page.lang %}

## Le code, aéré

```css
<p> <p>                       /* deux paragraphes vides */
<style>
* {                           /* html, body et les paragraphes */
  background: #ed6a9d;
  margin: -51% 15% 5.9;       /* haut −51 %, côtés 15 %, bas 5.9 */
  p {                         /* les paragraphes */
    border: dotted;           /* épaisseur : medium, 3px */
    border-color: 605ba5 #0000;  /* violet en haut et en bas, côtés transparents */
    zoom: 20;                 /* 3px devient 60px */
  }
}
```

## Comment ça marche

### 1. Une règle pour trois sortes de boîtes

La page n'a pas de doctype : elle est en mode quirks. Une longueur peut être un simple nombre, et une couleur peut perdre son `#`. Le premier `*` touche `html`, le `body` et les deux paragraphes. Tous reçoivent le fond rose et la même marge. Le `p` imbriqué ne touche que les paragraphes.

### 2. Des marges en pourcentage

Une marge en `%` se calcule sur la largeur de la boîte parente. Je l'ai mesuré dans mon Chrome : `html` a une marge haute de −204 (−51 % de 400) et des côtés de 60 (15 % de 400). Le `body` fait 280 de large : sa marge haute est de −143 et ses côtés de 42. Dans le `body`, chaque paragraphe a 196 de large : ses côtés font 29,4. Un paragraphe fait 137,22 de large et commence à x = 131,39.

### 3. zoom:20 et la bordure par défaut

`border:dotted` ne donne pas d'épaisseur : c'est `medium`, soit 3px. `zoom:20` multiplie toutes les longueurs du paragraphe par 20, bordures comprises : 60px. Le paragraphe est vide, donc sa hauteur est celle de ses deux bordures : 120. La règle imbriquée met le `zoom` sur les paragraphes seulement, pas sur `html` ni sur le `body`.

### 4. Des points, et une jonction à 45°

`dotted` dessine des points ronds, aussi larges que la bordure. `border-color:605ba5#0000` donne deux couleurs : la première au haut et au bas, la seconde à gauche et à droite. Un côté transparent ne dessine rien. Là où un côté violet rencontre un côté transparent, le coin est coupé selon une ligne à 45° : le point du coin devient un demi-disque. Dans mon Chrome, chaque paragraphe en dessine quatre, deux en haut et deux en bas.

## Si vous l'essayez chez vous

Dans mon Chrome local (158), ce code ne dessine pas la cible. J'ai mesuré les deux paragraphes à y = −347 et y = −209, au-dessus du canevas : le canevas reste rose. Les chiffres de l'animation sont mesurés, et les demi-disques sont dessinés par la vraie bordure pointillée. Je n'ai pas trouvé pourquoi le site place les paragraphes au bon endroit : il annonce 100 % d'identité. La dernière étape de l'animation montre la cible, pas mon rendu.

## Notes de golf

- `zoom:20` transforme la bordure par défaut de 3px en 60px : pas de `border-width`, pas d'unité.
- `border-color:605ba5#0000` : pas de `#` sur la première couleur (mode quirks), `#0000` est plus court que `transparent`, et il n'y a pas d'espace entre les deux.
- Une seule règle `*` donne le fond et la marge à toutes les boîtes, et la règle des paragraphes est imbriquée dedans.
- Les règles ne sont pas fermées.
