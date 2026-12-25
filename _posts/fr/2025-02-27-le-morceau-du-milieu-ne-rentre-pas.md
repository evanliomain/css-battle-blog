---
title: "Le morceau du milieu ne rentre pas : une colonne, une barre et un arc en 141 caractères"
ref: 2025-02-27
permalink: /fr/2025/02/27/le-morceau-du-milieu-ne-rentre-pas/
description: "Comment deux coins étirés d'un border-image, et une place vide entre les deux, dessinent la colonne verte et l'arc de la cible CSS Battle du 27 février 2025."
target: /assets/targets/2025-02-27.png
target_url: https://cssbattle.dev/play/nm1KexV8kjfNvolOIhmX
colors: ["#46ba67", "#183539"]
player: selenit
chars: 141
score: 704.33
match: 100
code: |
  <style>*{background:#46BA67}&{border-image:radial-gradient(7%12q,#183539 138q,#0000 469%169q,#183539)38%/0 38%101%space;*{margin:24%60 174 75
---

La cible du 27 février montre une large colonne verte sur un fond bleu-vert très sombre, sur toute la hauteur. Une barre verte la traverse, un peu plus longue à droite qu'à gauche. En haut, un arc vert passe derrière la colonne et le bord le coupe. Ilya Streltsyn fait l'inverse de ce qu'on voit : le canevas est vert, et la couleur sombre est peinte par-dessus, par le `border-image` de html. Deux coins de l'image sont étirés sur toute la hauteur. Le morceau entre les deux ne rentre pas, il n'est donc pas peint : c'est la colonne.

Les **Couleurs pédagogiques** montrent ce qui est peint sur le vert, et la **Vue large** montre le centre de l'anneau, au-dessus du canevas.

{% include animations/2025-02-27.html lang=page.lang %}

## Le code, aéré

```css
<style>
* { background: #46BA67 }        /* html, donc tout le canevas, et body */
& {                              /* html */
  border-image:
    radial-gradient(
      7% 12q,                    /* une ellipse plate, 28 × 11,3px */
      #183539 138q,              /* sombre jusqu'à 130,4px */
      #0000 469% 169q,           /* transparent de 131,3 à 159,7px */
      #183539                    /* sombre ensuite */
    )
    38% /                        /* découpe : des coins de 152 × 114px */
    0 38% 101%                   /* épaisseurs : haut 0, côtés 152px, bas 303px */
    space;                       /* seulement des images entières */
  * {                            /* body */
    margin: 24% 60 174 75        /* laisse 265 × 30px : la barre */
```

## Comment ça marche

### 1. Le vert est le fond

Il n'y a qu'une balise `<style>`. Le navigateur la met dans head, et ajoute html et body. head et style ne sont pas affichés, il reste donc deux boîtes à l'écran.

`*` les met toutes les deux en vert. Le fond de html va à tout le canevas. Vient ensuite l'image de bordure de html, dans la couleur sombre. Puis body, vert lui aussi, par-dessus.

En dehors de toute autre règle, `&` vise html. html n'a aucune bordure, mais son image de bordure est peinte quand même : le code lui donne ses propres épaisseurs.

### 2. Un anneau très plat

La page n'a pas de doctype, elle est donc en mode quirks, où html remplit la hauteur du canevas. L'image a la taille de html : 400 × 300px.

`7%12q` est la taille de l'ellipse : 7 % de 400 font 28px, et 12q font 11,34px, car un `q` est un quart de millimètre. La position des couleurs se mesure sur l'axe horizontal :

- sombre jusqu'à `138q`, 130,4px ;
- transparent de `469%`, 4,69 × 28 = 131,3px, à `169q`, 159,7px ;
- sombre ensuite. La dernière couleur n'a pas de position, elle commence donc aussi à 159,7px, avec un bord net.

Entre 138q et 469%, il y a un fondu de moins de 1px. Il adoucit le bord intérieur de l'anneau.

L'ellipse est 2,47 fois plus large que haute. L'anneau fait donc 319,4px de large à l'extérieur, mais seulement 129,3px de haut.

### 3. Ce qu'une épaisseur de 0 en haut enlève

`38%` coupe l'image à 152px des côtés, et à 114px du haut et du bas. Cela fait neuf morceaux.

`0 38%101%` donne les épaisseurs de la bordure : 0 en haut, 38 % de 400 = 152px sur les côtés, 101 % de 300 = 303px en bas. Avec 0 en haut, les trois morceaux du haut disparaissent. Le bas prend toute la hauteur, il ne reste donc rien pour les deux côtés. Le centre n'est peint qu'avec le mot `fill`.

Il reste trois morceaux : les deux coins du bas, et le bord entre eux.

### 4. Les coins s'étirent, l'anneau s'arrondit

Chaque coin est un morceau de 152 × 114px. Il est étiré sur les 300px du canevas, soit 300 ÷ 114 = 2,63 fois plus haut. La largeur ne change presque pas.

L'anneau plat devient presque rond. À l'extérieur, son rayon fait 157,6px en largeur et 170,2px en hauteur. Son centre était au milieu de l'image. Il est maintenant à y = -94,7, au-dessus du canevas. Seul le bas de l'anneau est visible.

### 5. Pourquoi 101 %

Le bas demande 303px, et il n'y en a que 300. Dans ce cas, le navigateur réduit toutes les épaisseurs par le même facteur : 300 ÷ 303 = 0,99. Le bas passe à 300px, et les côtés passent de 152px à 150,5px. Dans mon Chrome, les deux coins sont peints sur 150px de large. La colonne va de x = 150 à x = 250.

Avec `100%`, rien n'est réduit : la colonne fait 96px de large, de x = 152 à x = 248. Avec `37.5%100%`, soit 150px et 300px, l'image est la même qu'avec le code officiel.

### 6. Le morceau qui ne rentre pas

Le bord entre les deux coins est un morceau de 96 × 114px. Il est étiré lui aussi : 300px de haut, et 96 × 2,63 = 252,6px de large. Il doit tenir dans les 99px qui restent entre les deux côtés.

`space` répète un morceau autant de fois qu'il tient en entier, sans jamais le couper. Ici, il tient zéro fois. Rien n'est peint, et le fond vert reste visible sur toute la hauteur.

J'ai vérifié avec une autre découpe. Avec `46%` pour les côtés, le morceau ne fait que 32px de large, et 84,2px une fois étiré. Il tient une fois, et il apparaît au milieu de la colonne.

### 7. body est la barre

À l'intérieur de `&{…}`, `*` vise tout ce qui est dans html. body est le seul à l'écran. Ses marges font 96px en haut (24 % de la largeur, 400px), 60px à droite, 174px en bas et 75px à gauche. En mode quirks, body remplit ce qui reste de html : 265 × 30px.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| colonne | 150 à 250 | 0 à 300 |
| barre | 75 à 340 | 96 à 126 |
| arc, le long du bord du haut | 67 à 103, 296 à 333 | 0 |
| arc, le long de la colonne | 150 et 250 | 35 à 67 |

Les valeurs de l'arc sont arrondies au pixel.

## Notes de golf

Les nombres de pixels ci-dessous comparent chaque variante avec mon rendu du code officiel. « La même image » veut dire 0 pixel.

- `space` coûte 5 caractères et fait la colonne. Sans lui (136 caractères), le morceau du milieu est serré pour tenir, la colonne disparaît, et 23 922 pixels changent.
- `101%` rogne les côtés sans décimale. `37.5%100%` donne la même image en 143 caractères. Avec `100%` (141 caractères aussi), 1 359 pixels changent.
- Le `0` du haut coûte 2 caractères. Sans lui, avec `38%101%` (139 caractères), les coins du haut sont peints aussi, tout rétrécit, et 55 094 pixels changent.
- L'ellipse doit être plate, car l'étirement la rend plus haute. Avec un cercle, `12q` (139 caractères), 24 981 pixels changent.
- `7%12q` se passe d'espace, grâce au `%`. Avec `28px 12q`, la même image prend 144 caractères.
- `469%` économise un espace pour la même raison. `139q` n'est qu'à 0,02px, mais demande 142 caractères. 96 pixels changent, de 3 niveaux au plus.
- `#0000 469%169q` donne deux positions à une seule couleur. Avec la couleur écrite deux fois, la même image prend 148 caractères.
- La dernière couleur se passe de position. Avec `#183539 0`, la même image prend 143 caractères.
- `#0000` est la forme courte de `transparent`, qui donne la même image en 147 caractères.
- Un seul fond sert à la colonne, à l'arc et à la barre. Avec le fond sur html seulement, `&{background:#46BA67;border-image:…` (139 caractères), body est transparent, la barre disparaît en dehors de la colonne, et 4 950 pixels changent.
- L'image de bordure doit rester sur html. Dans la règle `*` (139 caractères), body en reçoit une aussi. Elle couvre presque toute la barre, et 5 760 pixels changent.
- La règle de body est imbriquée, `*` suffit donc. Avec `}body{` à la place, la même image prend 144 caractères. Avec `html{` à la place de `&{`, elle en prend 144 aussi.
- Les marges n'ont pas d'unité, ce que le mode quirks accepte. Avec `px`, la même image prend 147 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 151 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 237 pixels diffèrent de la cible. Ils sont tous sur les bords de l'arc, à moins de 1px de la courbe. La colonne et la barre sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 79 286 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 174px de haut, body fait 0px de haut, et 53 834 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
