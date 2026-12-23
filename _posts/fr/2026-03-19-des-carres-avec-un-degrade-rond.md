---
title: "Des carrés avec un dégradé rond : deux boucles en pixels en 128 caractères"
ref: 2026-03-19
permalink: /fr/2026/03/19/des-carres-avec-un-degrade-rond/
description: "Comment un seul dégradé radial, coupé de deux façons par border-image sur html et deux images vides, donne la cible CSS Battle du 19 mars 2026 : deux boucles en pixels traversées par une barre."
target: /assets/targets/2026-03-19.png
target_url: https://cssbattle.dev/play/xoj9q9vbk9SRcg1KWrYx
colors: ["#3f4869", "#a6d6ae"]
player: selenit
chars: 128
score: 718.1
match: 100
code: |
  f<img><img><style>*{border-image:radial-gradient(#3F4869 86q,#A6D6AE 0)var(--s,99 198/50%)5pc repeat;*{--s:2/32q/;margin:75 65 0
---

La cible du 19 mars montre deux boucles en pixels côte à côte, bleu nuit sur vert pâle, traversées par une barre. Tous ses côtés sont droits, mais Ilya Streltsyn la dessine avec un dégradé radial, donc avec une forme ronde. `border-image` coupe ce dégradé en morceaux et les agrandit, jusqu'à ce qu'aucune courbe ne se voie. Une seule variable change la façon de couper.

Les **Couleurs pédagogiques** distinguent les boîtes, et la **Vue large** montre le cadre de body, qui dépasse du canevas.

{% include animations/2026-03-19.html lang=page.lang %}

## Le code, aéré

```css
f                          /* une lettre qui pousse les images de 5,3px */
<img><img>                 /* deux images sans source : 0 × 0px */
<style>
* {                        /* html, body et les images */
  border-image:
    radial-gradient(#3F4869 86q, #A6D6AE 0)  /* un disque sombre sur fond vert */
    var(--s, 99 198 / 50%) /* html : découpe / largeur du haut et du bas */
    5pc                    /* html : largeur des côtés ; les autres : débord */
    repeat;
  * {                      /* body et les images, mais pas html */
    --s: 2 / 32q /;        /* découpe / largeur / */
    margin: 75 65 0;
```

## Comment ça marche

Quand je dis qu'un pixel change, l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

### 1. Une lettre et deux points

Le code commence par la lettre f. Le navigateur ajoute html, head et body tout seul, et met le f et les deux images dans body, sur une ligne. head et `<style>` ne s'affichent pas.

Le `*` imbriqué donne la même marge à body et aux images : 75px en haut, 65px de chaque côté, 0 en bas. body commence en (65 ; 75) et mesure 270 × 225px. Les images n'ont pas de source, elles font donc 0 × 0px, mais leurs marges prennent quand même de la place.

- En largeur : 65px pour body, 5,3px pour le f, puis 65px de marge. La première image est à x = 135,3. Encore deux marges de 65px, et la seconde est à x = 265,3.
- En hauteur : 75px pour body, puis 75px pour l'image. Les deux sont à y = 150, au milieu du canevas.

Le f sert donc de cale. Sans lui (127 caractères), tout le dessin, sauf la barre dans les fenêtres, part de 5px vers la gauche : 3 600 pixels changent. La lettre elle-même ne se voit jamais, car le cadre de la première image est peint par-dessus.

### 2. Une ligne, deux lectures

Après l'image, `border-image` prend une découpe, une largeur et un débord, séparés par des `/`. La découpe dit où l'image est coupée, la largeur dit quelle taille font les morceaux sur la page, et le débord les pousse hors de la boîte.

La variable `--s` n'est définie que sur body et les images. html prend la valeur de repli. La même ligne se lit donc de deux façons :

- **html** : `99 198/50% 5pc`. Il n'y a qu'un `/`, `5pc` fait donc encore partie de la largeur : 50 % pour le haut et le bas, 80px pour les côtés. Il n'y a pas de débord.
- **body et les images** : `2/32q/ 5pc`. La valeur finit par un `/`, `5pc` est donc maintenant le débord.

### 3. html : d'une ellipse à une barre

Sur html, le dégradé remplit le canevas, 400 × 300px. Aucune forme n'est donnée, c'est donc une ellipse aux proportions de la boîte. `86q` vaut 81,3px, mesurés vers le côté. Vers le haut, le rayon est de 81,3 × 300 / 400 = 60,9px.

La découpe prend 99px en haut et en bas, et 198px sur les côtés. Cela donne quatre coins de 198 × 99px, et entre eux une bande de 4px de large seulement, en haut et en bas.

La largeur donne une nouvelle taille à ces morceaux. Un coin passe à 80 × 150px. La bande passe à 6,1 × 150px, et `repeat` la pose côte à côte pour remplir les 240px entre les coins. La rangée du haut prend 150px, celle du bas aussi : il ne reste rien pour les côtés et le milieu.

Dans la bande, l'ellipse est presque plate. Elle commence à 89,1px du haut. Étirée de 99 à 150px, cette distance devient 134,9px. La barre va de y = 135 à y = 165, comme dans la cible.

Dans les coins, la courbe est toujours là : la barre a deux bouts pointus, à x = 63 et x = 337. Les cadres des images vont les recouvrir. html peint aussi tout le fond vert.

### 4. Les images : d'un cercle à un cadre carré

Une image est un point. Avec un débord de 80px de chaque côté, son `border-image` est un carré de 160 × 160px, l'ellipse est donc un cercle. Son rayon, 81,3px, fait un peu plus que la moitié du côté : le cercle dépasse tout juste des quatre côtés, et reste loin des coins.

La découpe est de `2` : seul un bord de 2px est gardé. `32q` lui donne 30,2px de large, soit 15,1 fois plus.

- Les quatre coins sont des carrés verts de 30 × 30px.
- Sur chaque côté, il reste 156px de bord. `repeat` garde les proportions, cette bande est donc aussi 15,1 fois plus longue : 2 358px, centrés. Seuls 99,5px tiennent entre les coins, soit les 6,6px au milieu du bord. À cet endroit, le bord est entièrement sombre. Cela donne un rectangle sombre de 100 × 30px.
- Le milieu n'est pas peint, car le code ne demande pas `fill`. La barre de html se voit par cette fenêtre.

### 5. Deux cadres qui partagent un côté

La seconde image est 130px plus à droite, et un cadre fait 160px de large. Les deux cadres se superposent sur 30px : le côté droit du premier est donc aussi le côté gauche du second. La barre traverse les deux fenêtres.

Les coins verts comptent aussi. Ils font les encoches de la cible, au-dessus et en dessous du côté commun, et aux quatre coins extérieurs.

### 6. Un cadre qui ne se voit pas

body reçoit la même découpe, la même largeur et le même débord que les images. Sa boîte est plus grande, son image fait donc 430 × 385px. Le disque sombre est loin du bord : son cadre est tout vert. Il est peint près des bords du canevas, sur le vert de html.

## Notes de golf

- La variable évite d'écrire le dégradé deux fois. Avec deux déclarations `border-image` entières, la même image prend 176 caractères. Avec un seul dégradé, puis `border-image-slice`, `border-image-width` et `border-image-outset` dans la règle imbriquée, elle en prend 176 aussi.
- `5pc` reste hors de la variable, car les deux lectures finissent par lui. Avec `5pc` dans les deux valeurs, la même image prend 130 caractères.
- Un seul rayon fait deux choses. Il doit dépasser 80px pour les cadres, et il règle la hauteur de la barre. Avec `85q` ou `87q`, la barre perd ou gagne une ligne en haut et une en bas : 400 pixels changent.
- `repeat` vaut bien ses 7 caractères. Sans lui (121 caractères), les morceaux sont étirés pour tenir, et les courbes reviennent : 15 932 pixels changent.
- Les deux valeurs de `99 198` sont nécessaires. Avec `99` seul (124 caractères), la bande du milieu fait 202px de large, et la barre devient un ovale pointu : 4 164 pixels changent.
- L'ellipse par défaut économise un mot, et html en a besoin. Avec `circle,` dans le dégradé (135 caractères), la barre est trop épaisse : 12 400 pixels changent.
- Le `0` après `#A6D6AE` donne au dégradé son bord net. Sans lui (126 caractères), les deux couleurs se mélangent : 87 984 pixels changent.
- Le dernier `0` de la marge est nécessaire. Avec `margin:75 65` (126 caractères), les images ont aussi une marge en bas, la page passe à 304px de haut, et la barre perd 4 lignes en haut : 800 pixels changent.
- `5pc` fait un caractère de moins que `80px`, `32q` que `30px` et `86q` que `81px`. Chacun de ces échanges donne la même image en 129 caractères.
- La règle imbriquée vient en dernier, son `}`, celui de `*` et le `</style>` peuvent donc être omis. Avec eux, la même image prend 138 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), le code officiel donne exactement la cible : aucun pixel ne diffère. La place des images dépend de la largeur de la lettre f, 5,3px ici avec la police par défaut, une autre police par défaut pourrait donc les déplacer. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
