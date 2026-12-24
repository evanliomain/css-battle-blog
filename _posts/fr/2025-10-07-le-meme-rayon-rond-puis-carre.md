---
title: "Le même rayon, rond puis carré : une porte entre deux dômes en 139 caractères"
ref: 2025-10-07
permalink: /fr/2025/10/07/le-meme-rayon-rond-puis-carre/
description: "Comment une bordure et un rayon, lus avec deux polices, dessinent les deux dômes sur html et le cadre à encoches sur body pour la cible CSS Battle du 7 octobre 2025."
target: /assets/targets/2025-10-07.png
target_url: https://cssbattle.dev/play/hTcOgzNi1XUkGiJVQFXG
colors: ["#050044", "#d62e65"]
player: pinpal
chars: 139
score: 706.34
match: 100
code: |
  <style>*{background:#050044;border:solid+5ic#D62E65;border-radius:7lh/8pc;margin:34%56;*{corner-shape:notch;margin:-128-168-9in;font:6px/4'
---

La cible du 7 octobre montre un portail rose framboise sur un fond bleu nuit. Un cadre entoure une porte sombre. De chaque côté, un quart de disque s'appuie dessus, comme un dôme, et une base va jusqu'aux deux bords du canevas. PINPAL donne à html et à body la même bordure et le même rayon. html garde ses coins ronds : ce sont les dômes. Sur body, les mêmes coins deviennent des encoches à angle droit, et il reste le cadre et la base.

Les **Couleurs pédagogiques** permettent de distinguer html de body, et la **Vue large** montre les parties de body qui dépassent du canevas.

{% include animations/2025-10-07.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                           /* html et body */
  background: #050044;        /* le canevas, et la couleur qui cache */
  border: solid +5ic#D62E65;  /* 80px sur html, 30px sur body */
  border-radius: 7lh / 8pc;   /* 126 / 128px sur html, 168 / 128px sur body */
  margin: 34% 56;             /* html : 136px en haut, 56px sur les côtés */
  * {                         /* body */
    corner-shape: notch;      /* des encoches au lieu des coins ronds */
    margin: -128 -168 -9in;   /* 464 × 992px, dépasse de html */
    font: 6px / 4 '           /* règle ic et lh sur body */
```

## Comment ça marche

### 1. Deux boîtes, une règle

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. `*` les vise toutes les deux. Le `*` imbriqué ne vise que ce qui est dans html, sa règle va donc à body.

| | x | y | taille | bordure | rayon |
| --- | --- | --- | --- | --- | --- |
| html | 56 à 344 | 136 à 296 | 288 × 160px | 80px | 126 / 128px |
| body | -32 à 432 | 88 à 1080 | 464 × 992px | 30px | 168 / 128px |

La bordure et le rayon sont écrits une seule fois, mais ils n'ont pas la même taille sur les deux boîtes. Cela vient des unités : c'est l'objet de la partie 4.

### 2. html est tout en bordure

La page n'a pas de doctype, elle est donc en mode quirks, où `56` se lit 56px. La largeur est de 400 − 2 × 56 = 288px. Un pourcentage dans une marge se calcule sur la largeur, même en haut : 34 % de 400 font 136px.

Avec les mêmes 136px en bas, il ne resterait que 300 − 2 × 136 = 28px pour la hauteur. Mais les bordures du haut et du bas ont besoin de 2 × 80 = 160px, html fait donc 160px de haut. L'intérieur de html fait 128px de large et 0px de haut, à y = 216.

### 3. Le rayon ne tient pas

La valeur avant le `/` est le rayon horizontal, celle d'après est le rayon vertical. Sur html, `7lh/8pc` fait 126 / 128px. Deux coins l'un au-dessus de l'autre ont besoin de 2 × 128 = 256px, et html ne fait que 160px de haut. Le navigateur réduit alors tous les rayons de la même façon : 160 ÷ 256 = 0,625.

Cela donne 78,75 / 80px. J'ai vérifié : avec ces deux valeurs écrites sur html, aucun pixel ne change. Chaque coin est presque un quart de cercle de 80px de rayon, et html ressemble à une pilule.

### 4. body a sa propre police

`font:6px/4'` donne une taille de police de 6px et une hauteur de ligne de 4 × 6 = 24px. Le nom de la police est une chaîne vide : l'apostrophe l'ouvre, et la fin du fichier la ferme. html garde la police par défaut. Dans mon Chrome, je mesure :

| | html | body |
| --- | --- | --- |
| `1ic` | 16px | 6px |
| `1lh` | 18px | 24px |
| `5ic` | 80px | 30px |
| `7lh` | 126px | 168px |
| `8pc` | 128px | 128px |

La petite police rend la bordure plus fine, et ses lignes hautes agrandissent le rayon horizontal. `8pc` ne dépend pas de la police : un pica fait toujours 16px.

### 5. body sort de html

body part de l'intérieur de html, 128 × 0px à (136 ; 216). Ses marges sont négatives, elles l'agrandissent donc :

- sur les côtés, 128 + 2 × 168 = 464px. body dépasse du canevas de 32px à gauche et à droite ;
- en haut, 216 − 128 = 88 ;
- en bas, `-9in` fait -864px, et 216 + 864 = 1080.

### 6. Les coins sont découpés

Avec `corner-shape:notch`, un coin n'est plus rond. Tout le rectangle de 168 × 128px est retiré. L'encoche de gauche s'arrête à x = -32 + 168 = 136, celle de droite à x = 432 − 168 = 264, et les deux s'arrêtent à y = 88 + 128 = 216. Au-dessus de y = 216, il reste une tour de 128px de large. En dessous, body prend toute la largeur du canevas.

La bordure suit ce contour, avec 30px d'épaisseur. Son bord intérieur est la même encoche, décalée de 30px : il passe par x = 166 et x = 234, et par y = 246. La bordure dessine donc le cadre, puis elle tourne et dessine la base, de y = 216 à y = 246.

body a quatre encoches. Les deux du bas commencent à y = 1080 − 128 = 952, loin sous le canevas.

### 7. Ce qu'on voit de html

Les deux marges sont égales aux deux rayons : 168px sur les côtés et 128px en haut. Chaque encoche s'arrête juste sur un coin de l'intérieur de html, (136 ; 216) ou (264 ; 216). On voit donc un quart de la pilule dans chaque encoche : ce sont les dômes.

Le reste de html est sous body. La base en cache une partie, et le fond de body, de la couleur du canevas, cache le reste. Il ouvre la porte, de x = 166 à x = 234, et il cache le bas de la pilule, de y = 246 à y = 296. Avec un body transparent, 19 484 pixels changent.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| cadre | 136 à 264 | 88 à 246 |
| porte | 166 à 234 | 118 à 246 |
| dômes | 56 à 136, 264 à 344 | 136 à 216 |
| base | 0 à 166, 234 à 400 | 216 à 246 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La police règle deux tailles à la fois. Sans elle, avec `5pc` pour la bordure de html, puis `border-width:30px` et `border-radius:42vw/8pc` sur body, la même image prend 168 caractères.
- Sans la police (127 caractères), body a la même bordure de 80px et le même rayon de 126px que html. La tour est plus large, la porte est plus petite, et 26 931 pixels changent.
- La hauteur de ligne est utile aussi. Avec `font:6px'` (137 caractères), `7lh` ne fait plus que 56px sur body, et 35 448 pixels changent.
- Le nom de police vide tient en une apostrophe. Sans elle (138 caractères), le navigateur ignore tout le `font`, et les mêmes 26 931 pixels changent. Avec `font-size:6px;line-height:4`, la même image prend 155 caractères.
- Les deux rayons comptent. Avec `7lh` seul (135 caractères), les dômes changent à peine, mais les encoches de body descendent jusqu'à y = 256, et la base avec elles. 15 946 pixels changent.
- `7lh` garde aussi des dômes presque circulaires. Avec `42vw/8pc` (140 caractères), soit 168 / 128px sur les deux boîtes, le rayon de html se réduit à 105 / 80px. Les dômes sont plus plats, et 1 153 pixels changent.
- `corner-shape` doit être dans la règle de body. Dans la première règle (139 caractères aussi), html est découpé lui aussi : les dômes disparaissent, et 10 058 pixels changent. Sans cette déclaration (120 caractères), body a des coins ronds, et 35 729 pixels changent.
- La troisième marge éloigne les encoches du bas. Sans `-9in` (135 caractères), body ne fait que 256px de haut, ses encoches se touchent, et la base disparaît. 12 519 pixels changent.
- `34%` est une jolie façon d'écrire 136px : après le `%`, pas besoin d'espace avant `56`. Avec `136 56`, la même image prend 140 caractères.
- Les signes moins séparent les marges de body. Avec des espaces, la même image prend 141 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, il faut remettre les espaces devant les signes moins, et la même image prend 147 caractères.
- `8pc` prend deux caractères de moins que `128px`. Avec `128px`, la même image prend 141 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 140 caractères.
- La règle de body est imbriquée. Écrite après l'autre, sous la forme `}* *{`, elle donne la même image en 141 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 150 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 399 pixels diffèrent de la cible. 293 d'entre eux sont sur les bords des dômes, à moins de 1px d'un cercle de 80px de rayon. Les 106 autres sont dans une seule colonne, x = 165, le long du bord gauche de la porte : leur couleur s'écarte de 34 sur 255 au plus. Le reste est identique.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 60 824 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il ne fait que 60px de haut, et 39 137 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
