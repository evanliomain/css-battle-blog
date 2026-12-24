---
title: "Le coin carré change de côté : deux yeux et un bec en 224 caractères"
ref: 2025-08-17
permalink: /fr/2025/08/17/le-coin-carre-change-de-cote/
description: "Comment deux images vides identiques, lues avec deux polices différentes, deviennent les yeux en miroir de la cible CSS Battle du 17 août 2025."
target: /assets/targets/2025-08-17.png
target_url: https://cssbattle.dev/play/RY8iqhWYxlPpAhPYVVG0
colors: ["#41434b", "#d95f5b", "#ffffff"]
player: selenit
chars: 224
score: 647.3
match: 100
code: |
  <img><img><style>&{background:conic-gradient(from 34deg at 50%63q,#41434B 81%,#D95F5B 0)0 180q;img{padding:50;background:radial-gradient(1q,#41434B 5vh,#fff)-5vw;margin:62 28 0 52;border-radius:50%50%.1lh 7ex;+*{font:0/530q'
---

La cible du 17 août montre deux grands yeux blancs sur un fond gris anthracite. Chaque œil a la forme d'une goutte, avec un coin carré et un point sombre. Entre les deux, un triangle corail pointe vers le bas, comme un bec. Ilya Streltsyn dessine les deux yeux avec la même règle, sur deux images vides. La seconde image reçoit juste une autre police, et cela suffit pour faire passer son coin carré de l'autre côté. Le triangle est dans le fond de html.

Les **Couleurs pédagogiques** permettent de distinguer les deux images et le fond, et la **Vue large** montre jusqu'où descend le carreau du fond.

{% include animations/2025-08-17.html lang=page.lang %}

## Le code, aéré

```css
<img><img>                                            /* deux images sans source */
<style>
& {                                                   /* html */
  background: conic-gradient(from 34deg at 50%63q,    /* centre : x = 200, y = 59,53px */
      #41434B 81%,#D95F5B 0)                          /* sombre sur 291,6°, puis corail */
    0 180q;                                           /* descendu de 170,08px */
  img {
    padding: 50;                                      /* 100 × 100px chacune */
    background: radial-gradient(1q,#41434B 5vh,#fff)  /* un disque sombre de 15px de rayon, sur du blanc */
      -5vw;                                           /* décalé de 20px vers la gauche */
    margin: 62 28 0 52;                               /* 80px entre les deux */
    border-radius: 50%50%.1lh 7ex;                    /* les deux derniers dépendent de la police */
    + * {                                             /* ce qui suit une img */
      font: 0/530q'                                   /* police de taille 0, interligne de 500,79px */
```

## Comment ça marche

### 1. Deux images vides

Les deux `<img>` n'ont pas de source, elles n'ont donc rien à montrer. `padding:50` fait de chacune une boîte de 100 × 100px. Le fond remplit le padding, on peut donc peindre la boîte.

body garde sa marge par défaut de 8px. Avec `margin:62 28 0 52`, la première image commence à x = 8 + 52 = 60 et y = 8 + 62 = 70. Elle finit à x = 160. La seconde commence 28 + 52 = 80px plus loin, à x = 240.

### 2. Les points

Le dégradé radial a un rayon de `1q`, moins de 1px. Sa couleur sombre est placée à `5vh`, soit 5 % des 300px du canevas : 15px. Le blanc n'a pas de position, il devrait donc finir à 1q. Mais une couleur ne peut pas s'arrêter avant la précédente : elle passe donc à 15px aussi. Les deux couleurs se touchent là, avec un bord net.

Cela donne un disque sombre au milieu de la boîte. Ensuite, `-5vw` décale le fond de 20px vers la gauche. Le fond se répète, la copie suivante remplit donc l'espace libre à droite. Cette partie est blanche, on ne voit rien. Les points arrivent en (90 ; 120) et (270 ; 120).

### 3. Le premier œil

`border-radius:50%50%.1lh 7ex` fait le tour de la boîte en partant du coin en haut à gauche. Les deux coins du haut prennent la moitié du côté, 50px. Les deux autres dépendent de la police :

| | première image | seconde image |
| --- | --- | --- |
| taille de police | 16px | 0 |
| interligne | normal | 500,79px |
| en bas à droite, `.1lh` | 1,8px | 50,08px |
| en bas à gauche, `7ex` | 50,26px | 0 |

`lh` est la hauteur de ligne, et `ex` la hauteur d'un petit x. Ce sont les valeurs que je mesure dans mon Chrome. Dans la première image, le coin en bas à gauche est rond, et celui en bas à droite est carré, ou presque.

### 4. Le second œil

`+*` est à l'intérieur de la règle de `img`. Il vise tout élément placé juste après une image : la seconde img, et la balise `<style>`, qui n'est pas affichée.

`font:0/530q'` donne une taille de police de 0 et un interligne de 530q, soit 500,79px. La taille 0 fait tomber `7ex` à 0. L'interligne fait passer `.1lh` à 50,08px. Les deux coins du bas échangent leurs rôles, et le second œil est le miroir du premier. Les points, eux, n'échangent rien : chacun est à gauche dans son œil, comme sur la cible.

### 5. Le triangle

`&` est html, et son fond couvre tout le canevas. Le dégradé conique tourne autour du point (200 ; 59,53). Il part à 34° de la verticale, dans le sens des aiguilles d'une montre. Il est sombre sur 81 % du tour : 291,6°. Cela mène à 325,6°, soit 34,4° avant la verticale. Le reste, 68,4°, est corail.

Cette part corail s'ouvre vers le haut, et le haut du carreau la coupe. Elle forme un triangle pointe en bas, de 59,53px de haut.

### 6. Le carreau descend

html fait 400 × 300px, et le carreau aussi. `0 180q` le fait descendre de 170,08px. Le triangle commence maintenant juste sous les yeux, et sa pointe est à y = 170,08 + 59,53 = 229,61. Le fond se répète : au-dessus, on voit le bas d'une autre copie, entièrement sombre.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| yeux | 60 à 160, 240 à 340 | 70 à 170 |
| points | 75 à 105, 255 à 285 | 105 à 135 |
| triangle | 160 à 240 | 170 à 230 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `+*` prend deux caractères de moins que `+img`. Avec `+img`, la même image prend 226 caractères.
- Un seul `font` règle la taille et l'interligne. Avec `font-size:0;line-height:530q`, la même image prend 240 caractères.
- Le second œil a besoin des deux. Avec seulement `font-size:0` (223 caractères), ses deux coins du bas sont carrés, et 636 pixels changent. Avec seulement `line-height:530q` (228 caractères), son coin en bas à gauche reste rond, et 832 pixels changent.
- `font` exige un nom de police. Le `'` final en ouvre un, vide. Sans lui (223 caractères), le navigateur ignore la déclaration, le second œil est une copie du premier, et 1 337 pixels changent. Avec une lettre, `530q a`, la même image prend 225 caractères.
- `.1lh` doit lire l'interligne. Avec `.1em` (224 caractères aussi), le second œil a deux coins carrés en bas, et 652 pixels changent.
- Avec un `border-radius` complet par œil, `50%50%0` puis `50%50%50%0`, le code prend 229 caractères. 331 pixels changent, tous sur les bords des yeux.
- Le sombre vient en premier dans le dégradé conique, l'angle de départ est donc positif. Avec le corail en premier, `from -34deg` et `#D95F5B 19%,#41434B 0`, le code prend 225 caractères. Les 0,4° en trop passent de l'autre côté, et 76 pixels changent.
- `-5vw` décale tout le fond. Avec `1q at 30%` dans le dégradé à la place, le code prend 227 caractères, et 77 pixels changent, sur les bords des yeux.
- Sans `-5vw` (220 caractères), les points sont au milieu des yeux, et 2 301 pixels changent. Sans `0 180q` (218 caractères), le triangle pend du haut du canevas, et 4 894 pixels changent.
- `5vw` prend un caractère de moins que `20px`, et `5vh` un de moins que `15px`. Chacune de ces deux valeurs donne la même image en 225 caractères.
- `180q` prend un caractère de moins que `170px`, pour 0,08px d'écart. `63q` en prend un de moins que `60px`, pour 0,47px.
- Les règles sont imbriquées. Avec trois règles côte à côte, `&{`, `img{` et `img+*{`, la même image prend 227 caractères.
- Le padding et les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 232 caractères.
- Pas d'espace après un `%` quand la valeur suivante peut le suivre directement. Avec `50% 63q` et `50% 50% .1lh`, la même image prend 227 caractères.
- Rien n'est fermé à la fin. Avec `'}}}</style>` en plus, la même image prend 236 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 872 pixels diffèrent de la cible. Ils sont tous sur les bords des formes, à moins de 1px du contour : 553 autour des yeux, 94 autour des points et 225 autour du triangle. Parmi eux, 80 forment la première rangée du triangle, à y = 170, un peu plus sombre que sur la cible. Avec `170px` à la place de `180q`, 732 pixels diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, le padding et les marges sans unité sont ignorés, les images n'ont plus de taille, et 31 021 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, le carreau est plus court, et un second morceau de triangle apparaît en haut. 1 600 pixels changent alors. Le juge de CSS Battle donne 100 % au code officiel.
