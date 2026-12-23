---
title: "Moins deux, puis moins un : deux boucles et une barre en 165 caractères"
ref: 2026-03-22
permalink: /fr/2026/03/22/moins-deux-puis-moins-un/
description: "Comment une goutte dessinée deux fois, avec deux échelles négatives, donne la cible CSS Battle du 22 mars 2026 : deux boucles bleu pétrole reliées par une barre, sur de l'orange."
target: /assets/targets/2026-03-22.png
target_url: https://cssbattle.dev/play/q5CZQ0czZkUqhnPeWiYt
colors: ["#f3ac3c", "#2d696f", "#fcf3f0"]
player: levito
chars: 165
score: 683.0
match: 100
code: |
  <h6><style>*{margin:135 143;border:16q solid#2D696F;background:#F3AC3C;*{scale:-2;margin:20 15.9ch -90;padding:20;border-radius:50%50%0;background:#FCF3F0;*{scale:-1
---

La cible du 22 mars montre deux boucles bleu pétrole sur de l'orange, reliées par une barre horizontale. Chaque boucle contient une goutte blanche. Veit Lehmann dessine la même goutte deux fois, sur body et sur un h6 placé dedans. Une échelle de −2 sur body fait faire un demi-tour à l'ensemble et le double. Une échelle de −1 sur h6 remet celui-ci à l'endroit. La barre, c'est html, fait uniquement de ses bordures.

Les **Couleurs pédagogiques** distinguent les trois boîtes, et la **Vue large** montre d'où part h6, en partie hors du canevas.

{% include animations/2026-03-22.html lang=page.lang %}

## Le code, aéré

```css
<h6>
<style>
* {                            /* html, et les deux autres aussi */
  margin: 135 143;             /* html : 114 × 30px */
  border: 16q solid#2D696F;    /* 15px : la barre et les deux anneaux */
  background: #F3AC3C;         /* va au canevas */
  * {                          /* body et h6 */
    scale: -2;                 /* un demi-tour, deux fois plus grand */
    margin: 20 15.9ch -90;     /* ch suit la taille de police */
    padding: 20;               /* l'intérieur de la goutte */
    border-radius: 50%50%0;    /* trois coins ronds */
    background: #FCF3F0;       /* le blanc de la goutte */
    * {                        /* h6 seulement */
      scale: -1;               /* remis à l'endroit */
```

## Comment ça marche

### 1. Trois niveaux de `*`

La page contient trois boîtes, l'une dans l'autre : html, body et h6.

- Le premier `*` vise les trois.
- Le deuxième vise ce qui est dans html : body et h6.
- Le troisième vise ce qui est dans body : h6.

h6 reçoit donc tout ce que body reçoit, et seul son `scale` change. La `border` est écrite une fois, dans la première règle, et sert aux trois boîtes.

### 2. Une barre faite de deux bordures

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où une marge sans unité est en px, et où html remplit la hauteur de la page.

`margin:135 143` laisse 400 − 286 = 114px en largeur et 300 − 270 = 30px en hauteur. `16q` fait 15,12px, et mon Chrome arrondit cette bordure à 15px. Les bordures du haut et du bas prennent 15 + 15 = 30px : elles se touchent, et il ne reste rien entre elles. html est une simple barre bleu pétrole, de x = 143 à 257 et de y = 135 à 165.

html est aussi la racine de la page, son fond orange va donc à tout le canevas.

### 3. Une petite goutte

body a 20px de padding et 15px de bordure de chaque côté. Ses deux marges latérales dépassent les 84px de l'intérieur de html, il ne reste donc aucune largeur pour son contenu. Cela donne une boîte de 15 + 20 + 20 + 15 = 70px, carrée.

`border-radius:50%50%0` contient trois valeurs : le coin en haut à gauche, puis ceux en haut à droite et en bas à gauche ensemble, puis celui en bas à droite. Trois coins reçoivent un rayon de 35px, et le dernier reste pointu. C'est une goutte. La bordure suit la forme, et le fond blanc remplit l'intérieur : l'anneau et la goutte blanche viennent de la même boîte.

Le `-90` du bas annule la boîte : 20 + 70 − 90 = 0. body ne prend aucune hauteur dans html, et html garde ses 30px.

### 4. La même marge, deux distances

`ch` est la largeur du chiffre 0, il suit donc la taille de police. body a une police de 16px, où `1ch` fait 8px. Un h6 a une police de 0,67em, soit 10,72px, où `1ch` fait 5,36px. `15.9ch` fait donc 127,2px pour body, mais 85,22px pour h6.

- body commence 127,2px à droite de l'intérieur de html, et 20px plus bas. Son centre est en (320,19 ; 205).
- Le contenu de body n'a pas de taille, et se trouve juste à ce centre. h6 commence 85,22px à droite, et 20px plus bas. Avec la moitié de sa boîte, son propre centre est 120,22px à droite du centre de body, et 55px plus bas.

### 5. Un demi-tour, et deux fois plus grand

Une échelle négative retourne les deux axes, ce qui revient à un demi-tour. `scale:-2` sur body double aussi sa taille. Tout se fait autour du centre de body, qui ne bouge pas. body passe à 140 × 140px, avec une bordure de 30px, aussi épaisse que la barre. Son coin pointu est maintenant en haut à gauche, sur le bout droit de la barre.

Une échelle s'applique aussi aux enfants. La distance entre les deux centres est multipliée par −2 : h6 passe de 120,22px à droite à 240,44px à gauche, et de 55px en dessous à 110px au-dessus. Son centre arrive en (79,75 ; 95).

### 6. Remis à l'endroit

Si h6 gardait son propre `scale:-2`, les deux se multiplieraient : −2 × −2 = 4, deux fois trop grand. Avec `scale:-1`, cela fait −2 × −1 = 2. h6 est aussi grand que body, et deux demi-tours le remettent à l'endroit. Son coin pointu est en bas à droite, sur le bout gauche de la barre.

body se peint par-dessus html, et h6 par-dessus les deux. La barre passe sous les boucles de presque 7px de chaque côté, dans la même couleur : le raccord ne se voit pas.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- La taille est divisée par deux parce que la bordure est partagée. html a besoin de 15px, pour que deux bordures fassent une barre de 30px. Les boucles ont besoin de 30px. Une échelle de 2 donne les deux à partir du même `16q`.
- Le signe moins de `scale:-2` ajoute un demi-tour pour un caractère. Avec `scale:2;rotate:180deg` sur body et h6, et `scale:1` à la fin, la même image prend 177 caractères.
- `transform:scale(-2)` et `transform:scale(-1` donnent aussi la même image, en 186 caractères.
- Le signe moins de la dernière règle compte aussi. Avec `scale:1` (164 caractères), h6 a la bonne taille et la bonne place, mais son coin pointu est en haut à gauche, loin de la barre : 2 828 pixels changent. Sans la dernière règle (154 caractères), h6 est deux fois trop grand : 42 961 pixels changent.
- Le h6 est là pour sa taille de police. Avec `<p>`, le code prend 164 caractères, mais `15.9ch` fait 127,2px dans les deux boîtes, et la boucle de gauche part 83,94px trop loin : 17 271 pixels changent. Donner à chaque boîte sa propre marge, avec `127-90` puis `margin:20 85-90` dans la dernière règle, prend 176 caractères.
- `16q`, `4mm` et `5vh` sont aussi courts, et donnent tous une bordure de 15px ici. `15px` prend 166 caractères. `15q` est arrondi à 14px, et un vide de 2px s'ouvre au milieu de la barre : 5 357 pixels changent.
- `50%50%0` n'a pas besoin d'espace et se passe de la quatrième valeur : avec `50%50%0 50%`, la même image prend 169 caractères. `5in 5in 0` fait pareil en 167.
- `50%` seul (161 caractères) donne deux disques entiers, sans coin pointu pour rejoindre la barre : 2 534 pixels changent.
- L'espace avant `-90` doit rester. Dans `15.9ch-90` (164 caractères), le navigateur lit un seul nombre avec l'unité `ch-90`, qui n'existe pas. La marge est ignorée, body et h6 prennent celle de html, et 38 633 pixels changent.
- Le `-90` lui-même ne peut pas partir. Sans lui (161 caractères), body prend de la place dans html, qui passe à 250px de haut : 50 775 pixels changent.
- Pas besoin d'espace avant un `#` : avec `solid #`, la même image prend 166 caractères.
- Le dernier `*` fait un caractère de moins que `h6`, qui en prend 166 pour la même image.
- Rien n'est fermé à la fin. Avec `}}}</style>`, la même image prend 176 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), les deux boucles et la barre sont là où la cible les place, mais les bords des boucles ne sont pas lissés de la même façon. 938 pixels diffèrent de la cible de plus de 8 sur un canal, jusqu'à 144. Ils sont tous à moins de 1px des bords intérieurs et extérieurs des deux boucles. Chrome 143, 151 et 160 donnent exactement la même image que mon Chrome. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
