---
title: "Une ombre intérieure décalée : une équerre rose en 132 caractères"
lang: fr
ref: 2026-12-03
permalink: /fr/2026/12/03/ombre-interieure-decalee/
description: "Comment une boîte encochée et trois ombres dessinent la cible CSS Battle du 3 décembre 2026 : une équerre cernée de rose, avec un fin trait blanc à l'intérieur."
target: /assets/targets/2026-12-03.png
target_url: https://cssbattle.dev/play/GgXicjaK8tycyOui6Ug2
colors: ["#492fb0", "#db5ead"]
player: emohdaziz
chars: 132
score: 713.68
match: 100
code: |
  <style>&{border-radius:0 0 0 50vh;corner-shape:notch;margin:65 115;color:492FB0;box-shadow:0 0 0 11Q#db5ead,inset 11Q -11Q,0 0 0 9in
---

La cible du 3 décembre est une équerre sur un canevas violet : un contour rose en forme de Γ inversé, avec un fin trait blanc à l'intérieur, le long du haut et du côté droit. La solution de Mohamed Ali la dessine avec une seule boîte, `html`. `corner-shape:notch` creuse un carré dans son coin bas-gauche. Trois ombres font le reste : une immense violette, une fine rose, et une ombre intérieure décalée vers le haut et la droite, qui ne laisse qu'un trait blanc.

Cochez **Couleurs pédagogiques** pour distinguer les trois ombres.

{% include animations/2026-12-03.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                              /* la racine : html */
  border-radius: 0 0 0 50vh;     /* le coin bas-gauche seul : 150px */
  corner-shape: notch;           /* ce coin est creusé d'un carré, pas arrondi */
  margin: 65 115;                /* html : 170 × 170 en (115 ; 65) */
  color: 492FB0;                 /* violet, pour les ombres sans couleur */
  box-shadow:
    0 0 0 11Q #db5ead,           /* contour rose, 10,39px */
    inset 11Q -11Q,              /* violet à l'intérieur, décalé à droite et en haut */
    0 0 0 9in;                   /* violet partout ailleurs */
}
```

## Comment ça marche

### 1. Une boîte : html

`&` hors de toute règle désigne la racine de la page : `html`. Il n'y a pas de doctype, donc la page est en mode quirks. C'est pour ça que `margin:65 115` marche sans unité : les nombres sont lus en px.

En mode quirks, `html` est étiré sur la hauteur du canevas, moins ses marges : 300 − 65 − 65 = 170. La largeur vaut 400 − 115 − 115 = 170. J'ai rendu le code avec la grande ombre seule : `html` est une boîte de 170 × 170, de (115 ; 65) à (285 ; 235).

`html` n'a pas de fond, et le body non plus. Dans la boîte, on voit donc le canevas blanc. Le blanc de la cible n'est pas peint : c'est ce que les ombres laissent.

### 2. Une encoche carrée

`border-radius:0 0 0 50vh` ne donne un rayon qu'au coin bas-gauche. 1vh vaut 3px sur un canevas de 300px, donc 50vh = 150px.

`corner-shape:notch` change l'effet du rayon : au lieu d'un coin arrondi, la boîte perd un carré de 150 × 150. Il va de x = 115 à 265 et de y = 85 à 235. Il reste un Γ inversé :

- une barre de 170 × 20 en haut, de y = 65 à 85 ;
- une jambe de 20 × 170 à droite, de x = 265 à 285.

Sans `corner-shape`, le coin bas-gauche est simplement arrondi, avec un rayon de 150. Je l'ai vérifié : le rendu est loin de la cible.

### 3. Le violet : une ombre de 9in

Une ombre sans couleur prend `color`. Le mode quirks accepte `492FB0` sans `#` : `color:492FB0` coûte 1 caractère de moins que `color:#492FB0`.

`0 0 0 9in` est une ombre sans décalage ni flou, étalée de 9in = 864px. Elle couvre tout le canevas autour de la forme. Une ombre externe n'est jamais peinte dans sa propre boîte : le Γ reste blanc.

### 4. Le contour rose

`0 0 0 11Q#db5ead` est étalée de 11Q. 1Q vaut un quart de millimètre, 0,945px, donc 11Q = 10,39px.

C'est la première ombre de la liste : elle est peinte au-dessus de la violette. Elle suit la forme, encoche comprise. J'ai mesuré le rendu : le rose va de x = 105 à 295 et de y = 55 à 245, et son encoche fait toujours 150 × 150 depuis le coin extérieur. Ses bords intérieurs sont en x = 255 et y = 95. Le contour a partout la même épaisseur.

### 5. L'ombre intérieure, décalée

`inset 11Q -11Q` est une ombre intérieure décalée de 10,39px vers la droite et de 10,39px vers le haut, dans le violet de `color`. Une ombre intérieure peint la boîte moins une copie de la boîte, déplacée du décalage. Ici, la copie a la même encoche, donc l'ombre couvre :

- une bande de 10,39px le long du bord gauche et du bas ;
- une bande de 10,39px le long des deux bords de l'encoche.

Le blanc qui reste est la partie commune aux deux formes, un Γ plus fin :

- en haut, de x = 125,4 à 285, et de y = 65 à 74,6 ;
- à droite, de x = 275,4 à 285, jusqu'à y = 224,6.

Ce trait fait 20 − 10,39 = 9,6px de large. Le trait de la cible fait 10px : la dernière ligne et la dernière colonne ne sont décalées que de 0,4px. Dans mon rendu, les pixels du bord mêlent le blanc et le violet, et le site donne 100 % à la solution.

## Notes de golf

- Une seule boîte dessine tout : l'encoche donne la forme, et les trois ombres donnent les trois couleurs.
- Deux ombres n'ont pas de couleur : elles prennent `color`, donc le violet n'est écrit qu'une fois.
- `50vh` fait 150px en 4 caractères, un de moins que `150px`. `11Q` fait 10,39px en 3 caractères, et `9in` suffit à couvrir tout le canevas.
- `border-radius:0 0 0 50vh` ne met l'encoche que sur un coin. Les trois autres ont un rayon de 0 : ils restent carrés.
- `&` est la façon la plus courte de viser `html`.
- La balise style et la règle ne sont jamais fermées. Le navigateur les ferme à la fin de la page.
