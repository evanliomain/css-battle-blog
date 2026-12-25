---
title: "Un anneau, trois polices : une barre et deux crochets en 169 caractères"
ref: 2025-03-02
permalink: /fr/2025/03/02/un-anneau-trois-polices/
description: "Comment un seul dégradé en forme d'anneau, dont la taille suit la police de html, body et p, dessine la barre et les deux crochets de la cible CSS Battle du 2 mars 2025."
target: /assets/targets/2025-03-02.png
target_url: https://cssbattle.dev/play/ciQWaJc07UdCnDpstf5p
colors: ["#84b9c7", "#1a353c"]
player: selenit
chars: 169
score: 679.9
match: 100
code: |
  <p><style>*{background:radial-gradient(1q,#84B9C7 32q,#1A353C 0 60px,#84B9C7)0 0/25ch 16.67lh fixed;*{margin:90 130 46;font:1em/1%a;*{margin:0-90;height:60;font:.1q/205'
---

La cible du 2 mars montre une barre horizontale bleu très foncé sur un fond bleu clair grisé. En dessous, il y a deux crochets en miroir. Chacun est la moitié basse d'un anneau, avec un pied droit et vertical du côté du centre. Ilya Streltsyn peint tout avec un seul dégradé, l'image d'un anneau, donné à trois boîtes. La taille de cette image dépend de la police, et chaque boîte a la sienne. Dans html, l'image montre des anneaux. Dans body, elle devient des bandes verticales. Dans p, elle devient des bandes horizontales.

Activez **Couleurs pédagogiques** pour voir quelle boîte peint quoi.

{% include animations/2025-03-02.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p > style */
<style>
* {                             /* tous les éléments : on voit html, body et p */
  background:
    radial-gradient(1q,         /* un cercle */
      #84B9C7 32q,              /* clair jusqu'à 30,24px */
      #1A353C 0 60px,           /* foncé jusqu'à 60px */
      #84B9C7)                  /* clair à nouveau */
    0 0 / 25ch 16.67lh          /* taille de l'image : elle suit la police */
    fixed;                      /* calé sur le canevas, pas sur la boîte */
  * {                           /* ce qui est dans html : body et p */
    margin: 90 130 46;          /* body : 140 × 164px */
    font: 1em/1% a;             /* image : 200 × 2,67px */
    * {                         /* ce qui est dans body : p */
      margin: 0 -90;            /* p : 320px de large */
      height: 60;
      font: .1q/205 '           /* image : 1,13 × 320,38px */
```

## Comment ça marche

### 1. Trois boîtes

Le navigateur met le p dans body, et la balise style dans le p. Trois boîtes sont affichées : html, body et p. Le premier `*` les vise toutes. Le deuxième est dans le premier : il vise ce qui est dans html. Le troisième vise ce qui est un niveau plus bas : ici, p et la balise style, qui n'est pas affichée.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 130 à 270 | 90 à 254 | 140 × 164px |
| p | 40 à 360 | 90 à 150 | 320 × 60px |

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de html, moins ses marges : 300 − 90 − 46 = 164px. Le p n'a pas de marge en haut : il commence à la même hauteur que body. Ses marges de -90px sur les côtés le font dépasser : 140 + 2 × 90 = 320px.

p est peint par-dessus body, et body par-dessus html.

### 2. L'image : un anneau

`1q` est le rayon du dégradé. Il est minuscule, 0,94px, mais les couleurs ont leurs propres positions, et elles vont plus loin : clair jusqu'à 32q, soit 30,24px, puis foncé jusqu'à 60px. La dernière couleur n'a pas de position. Elle irait au bout du rayon, à 0,94px, mais une couleur ne peut pas passer avant la précédente. Elle commence donc à 60px, avec un bord net.

Une seule longueur donne aussi la forme : c'est un cercle.

### 3. html : deux anneaux

L'image fait `25ch` de large et `16.67lh` de haut. `ch` est la largeur d'un 0, et `lh` est la hauteur de ligne. Avec la police par défaut, je mesure 8px et 18px dans mon Chrome. L'image fait 200 × 300,06px, avec l'anneau au centre. Le canevas en contient deux côte à côte : un anneau est centré à x = 100, l'autre à x = 300, tous les deux à y = 150.

### 4. body : les pieds

Sur body, la hauteur de ligne est de 1 % de 16px, soit 0,16px. La largeur du 0 est toujours de 8px. L'image fait encore 200px de large, mais seulement 2,67px de haut.

L'anneau ne rétrécit pas, car il est en `q` et en `px`. L'image n'en garde qu'une fine tranche, prise au milieu, et cette tranche se répète de haut en bas. Dans une tranche si fine, les bords de l'anneau sont presque droits. Cela donne des bandes verticales : foncé de 30,24 à 60px de chaque côté de x = 100 et de x = 300.

`fixed` cale le fond sur le canevas, pour toutes les boîtes. body ne déplace pas les bandes, il sert juste de fenêtre. De x = 130 à 270, il en montre deux : de 130 à 160, et de 240 à 270. Ce sont les pieds. Ils s'arrêtent avec body, à y = 254.

Chaque pied prend aussi la place du bras intérieur d'un anneau.

### 5. p : la barre

La taille de police de p est de 0,1q, moins d'un dixième de pixel. Le 0 est si étroit que `25ch` fait 1,125px. La hauteur de ligne vaut 205 fois la taille de police, et `16.67lh` fait 320,38px.

Cette fois, l'image est une fine tranche coupée de haut en bas. Répétée de gauche à droite, elle donne des bandes horizontales. Son centre est à y = 160,19. La première bande foncée va donc de 160,19 − 60 = 100,19 à 160,19 − 30,24 = 129,95. C'est la barre. La suivante commence à y = 190,43, sous p : elle n'est pas affichée.

Le reste de p est clair : 10px au-dessus de la barre, 20px en dessous. Il cache la moitié haute des deux anneaux et le haut de body. C'est pour ça que les crochets commencent par un bord droit, à y = 150.

Sur la cible, je mesure :

- la barre de x = 40 à 360, et de y = 100 à 130 ;
- les crochets à partir de y = 150, avec le bas des anneaux à y = 210 et le bas de leurs trous à y = 180 ;
- les pieds de x = 130 à 160 et de 240 à 270, jusqu'à y = 254.

La barre du code est à moins de 0,2px de celle de la cible.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change dans mon Chrome 159, par rapport à mon rendu du code officiel.

- Le dégradé est écrit une seule fois, et les trois tailles viennent des polices. Avec `50%` comme taille et un `background-size` dans body et dans p, à la place des polices, le code prend 177 caractères, et seule la barre bouge, d'une fraction de pixel : 640 pixels changent.
- `1q` fait deux choses : il donne un cercle et il ramène la dernière couleur à 60px. Avec `circle` et un 0 après la dernière couleur, la même image prend 175 caractères. Avec le 0 mais sans `circle` (168 caractères), les anneaux sont des ellipses, et 25 882 pixels changent.
- `0 60px` donne deux positions à la couleur foncée. Le 0 est avant 32q, alors le navigateur le remonte à 32q. Avec `32q 60px`, la même image prend 171 caractères.
- `32q` prend un caractère de moins que `30px`. Avec `30px`, le code prend 170 caractères, et 48 pixels changent.
- `25ch` prend un caractère de moins que `200px`, mais surtout, il suit la police. Avec `200px` (170 caractères), l'image de p garde la largeur de celle de html, et 8 628 pixels changent.
- `fixed` est nécessaire. Sans lui (163 caractères), chaque image part du coin de sa propre boîte, et 18 240 pixels changent.
- `font` règle la hauteur de ligne en peu de caractères. Sur body, avec `line-height:1%`, la même image prend 171 caractères.
- `a` est le nom d'une police qui n'existe pas : `font` a besoin d'un nom. Pas besoin d'espace après le `%`. Avec un espace, la même image prend 170 caractères.
- Tout à la fin, un `'` seul suffit comme nom de police. Il ouvre une chaîne vide, et la fin du fichier la ferme. Avec `205 a`, la même image prend 170 caractères. Sans aucun nom (168 caractères), le navigateur ignore tout le `font`, p montre des bandes verticales comme body, et 9 920 pixels changent.
- `.1q` prend un caractère de moins que `.1px`. Avec `.1px`, la même image prend 170 caractères.
- Pas d'espace avant le moins de `0-90`, avant les `#`, ni après la parenthèse. Avec le premier, la même image prend 170 caractères, avec les trois devant les `#`, 172, et avec le dernier, 170.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 179 caractères.
- Rien n'est fermé à la fin. Avec `'}}}</style>` en plus, la même image prend 181 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 896 pixels diffèrent de la cible. La barre en compte 640 : la ligne juste au-dessus d'elle est légèrement teintée, et sa dernière ligne est un peu plus claire que sur la cible. Les 256 autres sont sur les courbes des anneaux. Chrome 134, sorti en mars 2025, donne exactement la même image que mon Chrome 159.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées. Il ne reste que les deux anneaux entiers, et 12 292 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
