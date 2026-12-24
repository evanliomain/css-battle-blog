---
title: "Quatre boîtes, coin à coin : un escalier en zigzag en 131 caractères"
ref: 2025-09-30
permalink: /fr/2025/09/30/quatre-boites-coin-a-coin/
description: "Comment quatre boîtes imbriquées, sans place à l'intérieur, avec deux ombres chacune, dessinent l'escalier en zigzag de la cible CSS Battle du 30 septembre 2025."
target: /assets/targets/2025-09-30.png
target_url: https://cssbattle.dev/play/Kyu8JDW0V39c8sZOlo63
colors: ["#9382e4", "#b6ebe7", "#3f595e"]
player: ludvig
chars: 131
score: 714.77
match: 100
code: |
  <dl><p><STYLE>*{background:#9382E4;height:2;margin:2 61%0 22%;padding:58 0 0 70;box-shadow:-30q 30q#B6EBE7,0 3.5ch#3F595E;p{font:0'
---

La cible du 30 septembre montre un escalier en zigzag sur un fond violet clair. Quatre L turquoise pâle descendent du haut à gauche vers le bas à droite, avec un petit carré gris-vert foncé à chacun des trois endroits où ils se rejoignent. Ludvig imbrique quatre boîtes vides. Chacune commence au coin en bas à droite de la précédente. Les boîtes ont la couleur du fond, et seules leurs ombres se voient : une turquoise pour le L, une foncée pour le carré.

Les **Couleurs pédagogiques** montrent de quelle boîte vient chaque ombre.

{% include animations/2025-09-30.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>                     /* deux boîtes, en plus de html et body */
<STYLE>
* {
  background: #9382E4;
  height: 2;
  margin: 2 61%0 22%;       /* sur les côtés, ne sert qu'à html */
  padding: 58 0 0 70;       /* décale la boîte suivante */
  box-shadow:
    -30q 30q#B6EBE7,        /* le L */
    0 3.5ch#3F595E;         /* le carré */
  p {
    font: 0'                /* 3.5ch vaut maintenant 0 */
```

## Comment ça marche

### 1. Quatre boîtes, l'une dans l'autre

Le navigateur ajoute html et body. Le p est dans le dl, et la balise `<STYLE>` se retrouve dans le p. head et style ne sont pas affichés. Il reste quatre boîtes, et la règle `*` leur donne à toutes les mêmes marges, le même padding, la même hauteur et les mêmes ombres. Dans mon Chrome, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 88 à 158 | 2 à 62 | 70 × 60px |
| body | 158 à 228 | 62 à 122 | 70 × 60px |
| dl | 228 à 298 | 122 à 182 | 70 × 60px |
| p | 298 à 368 | 182 à 242 | 70 × 60px |

Chaque boîte commence exactement là où la précédente finit, 70px plus à droite et 60px plus bas.

### 2. Un pourcentage de rien

Les marges de côté de html se comptent sur les 400px de la page : 22 % font 88px, et 61 % font 244px. Le padding gauche prend 70px. Cela fait 88 + 70 + 244 = 402px, plus que la largeur de la page. Il ne reste donc rien pour le contenu de html : sa largeur est de 0.

Les marges de body se comptent sur le contenu de html. 22 % de 0 font 0, et 61 % de 0 aussi. La règle est la même, mais body n'a pas de marges de côté, et dl et p non plus. Leur contenu fait aussi 0px de large. Toute la largeur d'une boîte vient de son padding gauche, 70px. La boîte suivante commence après lui.

### 3. 60px plus bas à chaque fois

La page n'a pas de doctype, elle est donc en mode quirks, où les longueurs sans unité se lisent en pixels.

- La hauteur d'une boîte, c'est 58px de padding plus `height:2` : 60px.
- La boîte suivante commence après les 58px de padding, plus sa propre marge de 2px : 60px plus bas.

Les deux sommes sont égales, les boîtes se touchent donc par leurs coins. La marge de 2px place aussi html à y = 2.

### 4. Deux ombres font un L et un carré

Une ombre a la taille de sa boîte, et elle n'est pas dessinée sous la boîte elle-même. Pour html :

- l'ombre turquoise se décale de 30q vers la gauche et de 30q vers le bas. Cela fait 28,35px, pour 28px sur la cible. La boîte coupe son coin en haut à droite, et il reste un L ;
- l'ombre foncée descend tout droit de `3.5ch`, trois fois et demie la largeur d'un 0 : 28px dans mon Chrome. Seule une bande de 28px se voit sous la boîte.

La première ombre de la liste est peinte au-dessus. La turquoise couvre la plus grande partie de la bande foncée, et il reste un carré à droite.

Les fonds ne cachent rien ici. Si seul html garde son fond, pas un pixel ne change. Celui de html va à tout le canevas.

### 5. Pas de carré après le dernier L

p ajouterait un quatrième carré, de x = 340 à x = 368. La cible n'en a que trois.

`p{font:0'` donne à p une taille de texte de 0. Un `ch` dépend de la taille du texte, donc pour p, `3.5ch` vaut 0px. Son ombre foncée reste exactement sous la boîte, et n'est pas dessinée. L'ombre turquoise est en `q`, elle ne change donc pas.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| L de html | 60 à 130 | 30 à 90 |
| L de body | 130 à 200 | 90 à 150 |
| L de dl | 200 à 270 | 150 à 210 |
| L de p | 270 à 340 | 210 à 270 |
| carrés | 130 à 158, 200 à 228, 270 à 298 | 62 à 90, 122 à 150, 182 à 210 |

Les L font 28px d'épaisseur, et les carrés 28 × 28px.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les pourcentages ne comptent que pour html, sans deuxième règle. Avec `margin:2 244 0 88` (131 caractères aussi), body, dl et p se décalent de 88px de plus à chaque fois, et 15 504 pixels changent. Ajouter `*{margin:2 0;` pour eux redonne la même image, en 144 caractères.
- Les 61 % doivent remplir la page. Avec 60 % (131 caractères aussi), le contenu de html fait 2px de large. Les marges de body ne sont plus à 0, il se décale de 0,44px vers la droite, et 87 pixels changent.
- `3.5ch` prend deux caractères de plus que `7vw`, mais `font:0'` peut l'annuler. Avec `7vw`, il faut à p son propre `box-shadow:-30q 30q#B6EBE7`, et la même image prend 148 caractères.
- Sans `;p{font:0'` (121 caractères), le quatrième carré se voit, et 812 pixels changent.
- `font` demande une police après la taille. Un seul `'` ouvre une chaîne au nom vide, et la fin du code la ferme. Avec `font:0 a`, la même image prend 132 caractères.
- L'ombre turquoise vient en premier. Avec les deux ombres échangées (131 caractères aussi), les bandes foncées couvrent les L, et 3 528 pixels changent.
- `30q` prend un caractère de moins que `28px`. Avec `-28px 28px`, le code prend 133 caractères.
- `<dl>` peut contenir un p. Avec `<p><p>` (130 caractères), le second p ferme le premier. Ils se retrouvent l'un sous l'autre, et 7 866 pixels changent. Avec un seul `<p>` (127 caractères), il manque une marche, et 3 799 pixels changent.
- Sans `height:2` (122 caractères), le mode quirks étire html et body jusqu'en bas du canevas, et 19 671 pixels changent.
- Avec une marge du haut à 0 (131 caractères aussi), html commence à y = 0 et les marches ne font que 58px de haut. 3 561 pixels changent.
- Les longueurs de la marge, du padding et de la hauteur n'ont pas d'unité. Avec `px`, la même image prend 139 caractères.
- Pas d'espace avant un `#`, ni après le `%`. Avec un espace avant chaque `#`, la même image prend 133 caractères. Avec un espace après `61%`, elle en prend 132.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 142 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 745 pixels diffèrent de la cible. Ils sont tous dans des lignes d'un pixel de large, le long des bords des L turquoise. La cause, c'est le `30q` : il donne 28,35px, et la cible a 28px. Avec `-7vw 7vw`, qui donne 28px avec le même nombre de caractères, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les longueurs sans unité sont ignorées, et 20 269 pixels changent. Avec un doctype et des `px`, j'obtiens la même image que sans doctype. Le juge de CSS Battle donne 100 % au code officiel.
