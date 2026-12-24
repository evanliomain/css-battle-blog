---
title: "Le cache déborde de sa boîte : un escalier vert citron en 186 caractères"
ref: 2025-05-30
permalink: /fr/2025/05/30/le-cache-deborde-de-sa-boite/
description: "Comment deux p vides, quatre ombres chacun et une image de bordure d'une seule couleur dessinent l'escalier vert citron de la cible CSS Battle du 30 mai 2025."
target: /assets/targets/2025-05-30.png
target_url: https://cssbattle.dev/play/0vykyZTG2qnzn9FhibSo
colors: ["#594c94", "#bfe33a"]
player: selenit
chars: 186
score: 667.94
match: 100
code: |
  <p><dt><p><style>&,p{padding:40;border-image:conic-gradient(#594C94)1/50%/11q 5vw}dt{scale:-1}p{margin:70 192-150;border-radius:9q;color:BFE33A;box-shadow:0 74q,63q 95q,-5ch 53q,-63q 11q
---

La cible du 30 mai montre un escalier vert citron sur un fond violet. Il va du haut à gauche jusqu'en bas à droite, en marches de rectangles arrondis, avec une colonne étroite au milieu. Si on la retourne d'un demi-tour, l'image reste la même. Ilya Streltsyn en dessine une moitié avec les quatre ombres d'un p vide, et retourne un second p pour l'autre moitié. Sur chaque p, une image de bordure plus grande que la boîte cache la partie des ombres qui est en trop.

Les **Couleurs pédagogiques** permettent de distinguer les quatre ombres et le cache.

{% include animations/2025-05-30.html lang=page.lang %}

## Le code, aéré

```css
<p>                       /* la moitié en bas à droite */
<dt><p>                   /* la moitié en haut à gauche : un p dans dt */
<style>
&, p {                    /* html et les deux p */
  padding: 40;
  border-image: conic-gradient(#594C94) 1 / 50% / 11q 5vw
                          /* une couleur unie, 10,4px et 20px hors de la boîte */
}
dt { scale: -1 }          /* un demi-tour autour du centre du canevas */
p {
  margin: 70 192 -150;    /* plus de largeur ; remonte dt de 150px */
  border-radius: 9q;      /* 8,5px, pour les ombres */
  color: BFE33A;          /* la couleur des ombres */
  box-shadow:
    0 74q,                /*   0px,   69,9px */
    63q 95q,              /*  59,5px, 89,8px */
    -5ch 53q,             /* -40px,   50,1px */
    -63q 11q              /* -59,5px, 10,4px */
```

## Comment ça marche

### 1. Un p, puis un p dans dt

Aucune balise n'est fermée. Un p ne peut pas contenir de dt : `<dt>` ferme donc le premier p. Le second p s'ouvre dans dt, et `<style>` se retrouve dans ce second p. body a deux enfants :

- le premier p, vide ;
- dt, qui contient le second p, vide lui aussi à l'écran.

Les deux p reçoivent la même règle. Seul dt fait une différence entre eux.

### 2. Une image de bordure d'une seule couleur

En dehors de toute autre règle, `&` vise html. `&,p` donne donc le même padding et la même image de bordure à trois boîtes.

`conic-gradient(#594C94)` est un dégradé d'une seule couleur : une image unie. Le reste de la valeur dit comment s'en servir :

- `1` coupe 1px de chaque côté de l'image, pour faire les coins et les bords ;
- `50%` est la largeur de l'image de bordure. Chaque coin prend la moitié de la largeur et la moitié de la hauteur : les quatre coins remplissent toute la surface ;
- `11q 5vw` dit de combien l'image sort de la boîte : 10,4px en haut et en bas, 20px sur les côtés.

Il n'y a aucune bordure ici, et il n'en faut pas. Si on retire les `50%`, la largeur dépend de la bordure, qui vaut 0 : il n'y a plus de violet nulle part.

Sur html, la boîte fait 400 × 300px et l'image 440 × 320,8px. Elle couvre le canevas.

### 3. Où se place le premier p

html a un padding de 40px, et body garde sa marge par défaut de 8px sur les côtés. body fait 304px de large, de x = 48 à x = 352.

Les marges de p demandent 2 × 192 = 384px sur les côtés. C'est plus que 304px, p a donc une largeur de 0. Il ne reste que son padding : 2 × 40 = 80px, dans les deux sens. p va de x = 48 + 192 = 240 à x = 320, et de y = 40 + 70 = 110 à y = 190.

### 4. Quatre ombres de la couleur du texte

Aucune des quatre ombres n'a de couleur. Elles prennent celle du texte, `BFE33A`. Chacune est une copie de la boîte de 80 × 80px, avec ses coins de 8,5px, déplacée des deux longueurs données :

| ombre | x | y |
| --- | --- | --- |
| `0 74q` | 240 à 320 | 179,9 à 259,9 |
| `63q 95q` | 299,5 à 379,5 | 199,8 à 279,8 |
| `-5ch 53q` | 200 à 280 | 160,1 à 240,1 |
| `-63q 11q` | 180,5 à 260,5 | 120,4 à 200,4 |

1q est un quart de millimètre, 0,945px. `5ch` fait 40px dans mon Chrome.

### 5. Le cache est plus grand que la boîte

La première, la troisième et la quatrième ombre montent trop haut à droite de la colonne. L'image de bordure de p cache cette partie. Elle est peinte par-dessus les ombres de p, et elle sort de la boîte : 80 + 2 × 20 = 120px de large, 80 + 2 × 10,4 = 100,8px de haut. Dans mon Chrome, elle remplit les pixels de x = 220 à x = 340 et de y = 100 à y = 200.

Sous y = 200, il reste trois ombres : les marches du bas. À gauche de x = 220, la quatrième ombre fait le bas de la colonne. L'arrondi ne sert qu'aux ombres : le cache garde ses angles droits.

### 6. dt retourne le second p

La marge du bas de -150px remonte ce qui suit. Elle s'ajoute aux 70px du haut du second p : 70 − 150 = -80px, la hauteur du premier p. Le second p tombe donc exactement sur le premier, à y = 110.

dt a la largeur de body et 80px de haut : de x = 48 à x = 352, de y = 110 à y = 190. Son centre est en (200 ; 150), le centre du canevas. `scale:-1` le retourne dans les deux sens autour de ce point, ce qui revient à un demi-tour. Le second p passe à x = 80 à 160, avec ses ombres et son cache.

La colonne est partagée. La quatrième ombre du premier p en donne le bas, jusqu'à y = 200,4. Celle du second p en donne le haut, à partir de y = 99,6.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bloc en haut à gauche | 20 à 100 | 20 à 100 |
| les deux marches suivantes | jusqu'à 160, puis jusqu'à 200 | à partir de 40, puis de 60, jusqu'à 100 |
| colonne | 180 à 220 | 100 à 200 |
| les deux marches de droite | à partir de 200, puis de 240 | à partir de 200, jusqu'à 240, puis jusqu'à 260 |
| bloc en bas à droite | 300 à 380 | 200 à 280 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste de quatre ombres dessine les deux moitiés. Sans `dt{scale:-1}` (174 caractères), le second p reste sur le premier, et 12 820 pixels changent.
- dt est là pour son centre. Avec deux p côte à côte et `p+p{scale:-1}` (183 caractères), le second p tourne autour de son propre centre et non de celui du canevas, et 25 787 pixels changent.
- `scale:-1` est plus court qu'une rotation. Avec `rotate:.5turn`, la même image prend 191 caractères.
- `<dt>` ferme tout seul le premier p. Avec un `</p>`, la même image prend 190 caractères.
- `&,p` partage le padding et l'image de bordure. Avec une règle pour html, peint par un simple `background`, et tout le reste dans la règle de p, la même image prend 214 caractères.
- L'image de bordure sort de la boîte, un fond non. Avec `background:#594C94` à la place (155 caractères), le haut des ombres apparaît autour des deux boîtes, et 4 972 pixels changent. Sans `/11q 5vw` (178 caractères), 4 841 pixels changent.
- Il faut deux valeurs pour le débord. Avec `5vw` seul (182 caractères), le cache dépasse de 20px de tous les côtés : il cache le début des marches, et 2 400 pixels changent.
- `conic-gradient` accepte une seule couleur. `linear-gradient` aussi, mais la même image prend alors 187 caractères.
- La couleur est écrite une fois, sur le texte. Avec la couleur dans chacune des quatre ombres, la même image prend 201 caractères.
- Les -150px remontent dt. Sans eux (182 caractères), dt commence à y = 260 au lieu de 110, et 26 142 pixels changent.
- `5vw` et le `11q` de l'image de bordure, ainsi que `74q`, prennent un caractère de moins que `20px`, `10px` et `70px`, et `5ch` un de moins que `40px`. Chacune de ces valeurs donne la même image en 187 caractères.
- `63q 95q` ne vaut pas exactement `60px 90px`. Avec les pixels (188 caractères), 447 pixels changent, sur les bords des formes.
- Pas d'unité sur le padding ni sur les marges, et pas de `#` sur la couleur du texte : le mode quirks accepte les deux. Avec `px`, la même image prend 195 caractères. Avec le `#`, elle en prend 187.
- Pas d'espace dans `192-150` : le signe moins suffit. Avec un espace, la même image prend 187 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 195 caractères.

## Si vous l'essayez chez vous

L'image de la cible est compressée : ses couleurs unies varient un peu près des formes. Je ne compte donc que les pixels où le rouge, le vert ou le bleu s'écarte de plus de 30 niveaux. Dans mon Chrome (version 159 au moment d'écrire), il y en a 565, le long des bords et dans les coins arrondis.

Les unités en expliquent la plus grande partie. `63q` fait 59,5px, et la cible place ses bords sur des pixels entiers. Avec les quatre ombres à `0 70px,60px 90px,-40px 50px,-60px 10px`, un rayon de `10px` et un débord de `10px 5vw`, il reste 153 pixels.

La page ne doit pas avoir de doctype. Avec un doctype, les valeurs sans unité et la couleur sans `#` sont ignorées, et 110 056 pixels changent. Ajouter `px` et le `#` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 88px de haut, et 41 174 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
