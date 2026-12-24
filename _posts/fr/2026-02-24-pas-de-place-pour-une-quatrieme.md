---
title: "Pas de place pour une quatrième : cinq pilules en 123 caractères"
ref: 2026-02-24
permalink: /fr/2026/02/24/pas-de-place-pour-une-quatrieme/
description: "Comment cinq liens vides, une bordure épaisse et un clip-path dessinent une rangée de trois pilules et une rangée de deux : la cible CSS Battle du 24 février 2026."
target: /assets/targets/2026-02-24.png
target_url: https://cssbattle.dev/play/FpqYKVfnMOUDjVocqaVf
colors: ["#4c4c6b", "#fae29e"]
player: h_blierzt
chars: 123
score: 723.86
match: 100
code: |
  <a><a><a><a><a><style>&{background:#4C4C6B;margin:8%27}a{border:solid 55px#FAE29E;float:left;clip-path:inset(9%23%round 50%
---

La cible du 24 février montre cinq pilules debout, jaune pâle, sur un canevas gris-violet foncé : trois dans la rangée du haut, deux dans celle du bas. La dernière place, en bas à droite, est vide. H_Bliertz dessine chaque pilule avec un lien vide. Une bordure épaisse en fait un carré plein, et un `clip-path` découpe la pilule dedans. La page a la largeur d'exactement trois carrés, donc le quatrième descend à la rangée suivante.

Avec les **Couleurs pédagogiques**, la partie coupée de chaque carré a sa propre couleur.

{% include animations/2026-02-24.html lang=page.lang %}

## Le code, aéré

```css
<a><a><a><a><a>                    /* cinq liens, côte à côte */
<style>
& {                                /* html */
  background: #4C4C6B;             /* couvre tout le canevas */
  margin: 8% 27;                   /* 32px et 27px */
}
a {
  border: solid 55px #FAE29E;      /* un carré plein de 110px */
  float: left;                     /* en rangées de trois */
  clip-path: inset(9% 23%          /* coupe 9,9px et 25,3px */
    round 50%                      /* des rayons de 29,7px à la fin */
```

## Comment ça marche

### 1. Cinq liens, aucun dans un autre

Un lien ne peut pas contenir un autre lien. Quand le navigateur lit un nouveau `<a>`, il ferme le précédent. Les cinq liens sont donc frères, tous directement dans body. La balise `<style>` se retrouve dans le cinquième, et elle n'est pas affichée.

### 2. Une page de 330px de large

En dehors de toute autre règle, `&` désigne html. Son fond couvre tout le canevas, marges comprises.

Il n'y a pas de doctype, donc la page est en mode quirks, et un `27` tout seul est lu en px. `8%` est pris sur la largeur, même pour le haut et le bas : 8 % de 400, c'est 32px. html fait 400 - 2 × 27 = 346px de large.

body garde sa marge par défaut de 8px. Il lui reste 346 - 2 × 8 = 330px, de x = 35 à x = 365. Il commence en y = 32 + 8 = 40.

### 3. Un carré fait de bordures

Un lien flottant prend la taille de son contenu. Ici, il n'y a rien à afficher, donc le contenu fait 0 × 0px. Il ne reste que les bordures : 55px de chaque côté, soit un carré plein de 110 × 110px. Il n'y a pas de texte, donc aucune hauteur de ligne ne vient gêner.

### 4. Trois, puis deux

Avec `float:left`, les carrés se rangent depuis la gauche. Trois d'entre eux prennent 3 × 110 = 330px, exactement la largeur de body. Il ne reste rien pour le quatrième, donc il commence une nouvelle rangée en y = 150. Le cinquième se met à côté.

Les carrés se touchent. Les espaces viennent de l'étape suivante.

### 5. Couper les bords

`inset(9%23%…` coupe 9 % en haut et en bas, et 23 % à gauche et à droite. Les pourcentages se calculent sur la boîte avec ses bordures, 110px dans les deux sens : 9,9px et 25,3px.

- Chaque forme fait 110 - 2 × 25,3 = 59,4px de large et 110 - 2 × 9,9 = 90,2px de haut.
- Entre deux formes, il y a 2 × 25,3 = 50,6px en largeur et 2 × 9,9 = 19,8px en hauteur.

### 6. Une vraie pilule, pas une ellipse

`round 50%` arrondit les coins de la forme. Son pourcentage se calcule aussi sur la boîte de 110px, pas sur la forme : il demande des rayons de 55px dans les deux sens. Deux rayons côte à côte ont besoin de 110px, et la forme ne fait que 59,4px de large. Le navigateur réduit tous les rayons dans la même proportion, jusqu'à ce qu'ils tiennent : 29,7px, la moitié de la largeur.

Le haut et le bas sont donc des demi-cercles, avec 90,2 - 59,4 = 30,8px de côtés verticaux entre les deux. `round 29.7px` donne la même image.

### 7. Une parenthèse que personne ne ferme

Le code s'arrête au milieu de `inset(`. CSS ferme la parenthèse et la règle tout seul à la fin.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une bordure n'a besoin ni de taille ni de contenu. Avec `padding:55;background:#FAE29E` à la place de la bordure, la même image demande 128 caractères.
- Les liens ne sont pas fermés. Avec `</a>` après chacun, la même image demande 143 caractères.
- C'est `float:left` qui fait les carrés. Sans lui (112 caractères), les liens sont des morceaux d'une ligne de texte. Ils restent tous sur une seule ligne, trop haut, et 26 904 pixels changent.
- `27` doit laisser au moins 330px pour trois carrés. Avec `28` (123 caractères aussi), body fait 328px de large, les rangées n'ont plus que deux carrés, et 7 808 pixels changent. Avec `26`, il y a toujours trois carrés par rangée, mais ils commencent tous 1px trop à gauche, et 2 090 pixels changent.
- `8%27` n'a pas besoin d'espace, car le `%` termine le nombre. `32 27` donne la même image en 124 caractères.
- L'unité de `27` est inutile, grâce au mode quirks. Avec `8%27px`, on passe à 125 caractères. Dans `clip-path`, il faut une unité : avec `10 25 round`, le navigateur ignore toute la ligne, et les carrés restent entiers.
- `9%23%round` n'a pas besoin d'espace non plus. Avec `9% 23% round`, on passe à 125 caractères.
- Les pourcentages sont les nombres entiers les plus proches. Avec `22%`, ou avec `24%`, 1 710 pixels changent. Avec `8%` au lieu de `9%`, 1 550 pixels changent.
- `10px 25px` donne des formes de 60 × 90px exactement, mais le code demande 128 caractères.
- `50%` est plus que suffisant : à partir de 29,7px, les rayons sont toujours les mêmes. `27%` et `1in` donnent la même image en 123 caractères, et `30px` en 124. `26%` est trop petit, et 1 170 pixels changent.
- L'arrondi coûte 9 caractères. Sans `round 50%` (114 caractères), les formes sont des rectangles, et 4 420 pixels changent.
- `58q` a un caractère de moins que `55px`, et vaut 54,8px. Mais mon Chrome arrondit une bordure au nombre entier de pixels inférieur : la bordure fait 54px, les carrés 108px, et 4 000 pixels changent.
- `&` est plus court que `html`, qui donne 126 caractères.
- Un `#` commence une nouvelle valeur : il ne faut pas d'espace après `55px`. Avec un espace, on passe à 124 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>`, la même image demande 133 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), le code officiel dessine les cinq pilules aux bons endroits, mais pas au pixel près. Les pilules de la cible font 60 × 90px, et celles-ci font 59,4 × 90,2px. 1 175 pixels diffèrent de la cible de plus de 8 sur un canal, 235 sur chaque pilule, tous le long de son bord. 310 d'entre eux diffèrent de plus de 60.

Trois carrés tiennent dans body sans rien de reste. Si votre navigateur affiche une barre de défilement qui prend de la largeur, le troisième ne tient plus : avec une barre de 15px, mon Chrome met deux pilules par rangée, et la cinquième est coupée par le bord du bas. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
