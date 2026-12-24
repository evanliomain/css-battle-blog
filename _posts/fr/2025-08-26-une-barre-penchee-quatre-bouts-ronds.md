---
title: "Une barre penchée, quatre bouts ronds : un os dans un os en 192 caractères"
ref: 2025-08-26
permalink: /fr/2025/08/26/une-barre-penchee-quatre-bouts-ronds/
description: "Comment une boîte, une seule barre penchée et un reflet posé par-dessus dessinent les deux os de la cible CSS Battle du 26 août 2025."
target: /assets/targets/2025-08-26.png
target_url: https://cssbattle.dev/play/gxtEvJvbsCzxQk3cVeW0
colors: ["#243d83", "#6592cf", "#f0cd48"]
player: levito
chars: 192
score: 664.17
match: 100
code: |
  <dt><p><dt><p><style>dt{--b:#243D83;+*{--b:#6592CF;scale:.5}margin:22 32-142;-webkit-box-reflect:left -100%}p{margin:0-50;rotate:30deg;border-radius:5vw}*{padding:30;background:var(--b,#F0CD48
---

La cible du 26 août montre un os bleu marine sur un fond jaune vif. Un os bleu clair, deux fois plus petit, est posé en son centre. Chacun est un rectangle avec un bout rond à chaque coin. Veit Lehmann dessine un os avec un dt et un p : une boîte, et une barre penchée de 30°. Cela ne fait que deux bouts sur quatre. Un reflet, posé sur la boîte elle-même, fait les deux autres.

Les **Couleurs pédagogiques** permettent de distinguer la boîte, la barre et le reflet. La **Vue large** montre où seraient le reflet et le second dt sans les valeurs négatives.

{% include animations/2025-08-26.html lang=page.lang %}

## Le code, aéré

```css
<dt><p>                              /* l'os bleu marine */
<dt><p>                              /* l'os bleu clair */
<style>
dt {
  --b: #243D83;                      /* une couleur pour dt et pour son p */
  + * {                              /* ce qui suit un dt : le second dt */
    --b: #6592CF;
    scale: .5
  }
  margin: 22 32 -142;                /* -142 : le second dt monte */
  -webkit-box-reflect: left -100%    /* un reflet, sur la boîte elle-même */
}
p {
  margin: 0 -50;                     /* 50px de plus de chaque côté */
  rotate: 30deg;
  border-radius: 5vw                 /* 20px */
}
* {
  padding: 30;                       /* la hauteur des barres */
  background: var(--b, #F0CD48       /* jaune quand il n'y a pas de --b */
```

## Comment ça marche

### 1. Deux dt, voisins dans l'arbre

Aucune balise n'est fermée, mais le second `<dt>` ferme le premier p et le premier dt. body a donc deux enfants, deux dt, et chaque dt a un p. La balise `<style>` se retrouve dans le second p, et elle n'est pas affichée.

Dans mon Chrome, avant la rotation et la réduction, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| chaque dt | 100 à 300 | 90 à 210 | 200 × 120px |
| chaque p | 80 à 320 | 120 à 180 | 240 × 60px |

Les deux copies ont la même taille et la même place. Seules la couleur et l'échelle les distinguent.

### 2. Une seule règle de fond pour trois couleurs

`*` donne à tout le monde le fond `var(--b,#F0CD48`. La couleur après la virgule sert quand `--b` n'existe pas.

- html et body n'ont pas de `--b` : ils sont jaunes.
- Le premier dt met `--b` à bleu marine. p n'a pas de `--b` à lui, mais les propriétés personnalisées s'héritent, il prend donc celle de son dt.
- `+*`, imbriqué dans `dt`, veut dire `dt+*` : l'élément juste après un dt. Seul le second dt convient. Son `--b` est bleu clair, et son p suit.

`dt` et `dt+*` ont la même spécificité, c'est donc la dernière règle qui gagne. `+*` vient après le `--b` de dt, et le bleu clair reste. La marge et le reflet sont écrits après la règle imbriquée. Ils vont quand même aux deux dt.

### 3. La boîte

Tout le monde a 30px de padding. Pour html et body, il s'ajoute à la marge par défaut de body : 30 + 8 + 30 = 68px. Le dt part de là, avec ses propres marges en plus :

- à gauche : 68 + 32 = 100 ;
- en haut : 68 + 22 = 90.

Il a la même marge à droite, sa largeur est donc de 400 − 2 × 100 = 200px. Pour la hauteur, p est vide : il n'a que son padding, 60px. Le dt ajoute le sien autour : 60 + 60 = 120px.

### 4. La barre penchée

À l'intérieur du dt, il y a 200 − 60 = 140px. Les marges de -50px font dépasser p des deux côtés : 140 + 2 × 50 = 240px. Il fait 60px de haut, et `5vw`, 5 % de 400px, arrondit ses coins de 20px.

`rotate:30deg` le fait tourner autour de son centre, (200 ; 150). C'est aussi le centre du dt. La barre dépasse maintenant en haut à gauche et en bas à droite.

### 5. Le reflet, sur la boîte elle-même

`-webkit-box-reflect:left` dessine une image retournée du dt, avec son p, sur son côté gauche. L'image du dt irait de x = -100 à x = 100.

La seconde valeur est l'écart entre la boîte et son image. Le pourcentage se compte sur la largeur du dt : -100 % font -200px. L'image revient vers la droite de toute sa largeur, de x = 100 à x = 300. Elle est exactement sur le dt.

La boîte est symétrique, son image ne change donc rien. La barre ne l'est pas : son image penche dans l'autre sens. Les deux barres font une croix, et les quatre bouts ronds sont là. La boîte remplit l'espace entre elles, en haut, en bas et sur les côtés.

Dans mon Chrome, l'image est peinte sous l'original. Cela ne change rien ici, puisque les deux ont la même couleur.

### 6. Le second dt monte, puis rétrécit

Le second dt devrait commencer sous le premier. Leurs deux marges se touchent, et elles fusionnent : -142 pour le premier, 22 pour le second. Avec une marge négative et une positive, le résultat est leur somme : 22 − 142 = -120px. C'est l'opposé de la hauteur d'un dt, le second arrive donc juste sur le premier.

`scale:.5` le réduit ensuite autour de son centre, avec son p et son reflet. La boîte fait 100 × 60px, les barres 120 × 30px, et les coins ont un rayon de 10px.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| os bleu marine, avec les bouts | 88 à 312 | 71 à 229 | 224 × 158px |
| ses côtés rectilignes | 100 à 300 | 90 à 210 | 200 × 120px |
| côtés rectilignes de l'os bleu clair | 150 à 250 | 120 à 180 | 100 × 60px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le reflet prend 31 caractères. Sans lui (161 caractères), chaque os perd deux bouts, et 2 881 pixels changent.
- L'autre façon de faire est un second p dans chaque dt, tourné de -30° et ramené sur le premier par une marge de -60px. Il faut alors un `height:60` sur le dt. Cela prend 197 caractères, et 950 pixels changent, de 9 niveaux sur 255 au plus.
- `-100%` prend un caractère de moins que `-200px`, qui donne la même image. Sans cet écart, avec `left` seul (186 caractères), les reflets restent à gauche, et 17 514 pixels changent.
- La variable donne une couleur à deux éléments. Avec `color` à sa place, `background:currentcolor` sur `*` et `&{color:F0CD48` pour le jaune, la même image prend 206 caractères.
- Le jaune est la valeur de repli de `var()`. Avec un `--b` pour html dans une règle à part, `&{--b:#F0CD48}`, la même image prend 198 caractères.
- `+*` est imbriqué au milieu de la règle, où son `}` sépare aussi deux déclarations. À la fin de la règle, il faut un `;` de plus, et la même image prend 193 caractères. En dehors, avec `dt+*{…}`, elle en prend 194.
- La règle imbriquée doit venir après `--b:#243D83`. Placée avant (192 caractères aussi), c'est le bleu marine qui gagne, le petit os disparaît, et 7 130 pixels changent.
- Un dt ferme le précédent. Avec deux div, il faut le `</div>` du premier, et la même image prend 201 caractères.
- `margin:0-50` retire aussi les marges par défaut de p. Sans cette déclaration (180 caractères), le dt fait 152px de haut, p ne fait que 140px de large, et 15 742 pixels changent.
- `5vw` prend un caractère de moins que `20px`. Sans les coins arrondis (174 caractères), 1 927 pixels changent.
- Pas d'espace avant les signes moins de `32-142` et `0-50`. Avec ces espaces, la même image prend 194 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 204 caractères.
- Les deux `#` de `--b` doivent rester : `background` n'accepte pas une couleur sans `#`. Sans le premier (191 caractères), le bleu marine disparaît, et 21 410 pixels changent.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 202 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 163 pixels diffèrent de la cible. 804 d'entre eux sont sur les bords des deux os. Les 359 autres sont à l'intérieur des formes, avec un seul niveau d'écart sur 255. Les côtés horizontaux et verticaux sont à la même place.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et les deux os disparaissent : 28 282 pixels changent. Avec un doctype et des `px`, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
