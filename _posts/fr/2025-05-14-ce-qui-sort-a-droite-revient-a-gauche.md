---
title: "Ce qui sort à droite revient à gauche : une flèche à deux encoches en 144 caractères"
ref: 2025-05-14
permalink: /fr/2025/05/14/ce-qui-sort-a-droite-revient-a-gauche/
description: "Comment un seul dégradé radial, décalé d'une demi-boîte et répété, creuse les deux encoches de la flèche de la cible CSS Battle du 14 mai 2025."
target: /assets/targets/2025-05-14.png
target_url: https://cssbattle.dev/play/SvJUAVrPpdOCGKiTdbeX
colors: ["#243d83", "#5aa4b7"]
player: selenit
chars: 144
score: 701.39
match: 100
code: |
  <style>*{margin:15 60;background:radial-gradient(1q,#243D83 50em,#5AA4B7)5pc;*{font:5%a;border-radius:1in;clip-path:polygon(50%0,590%9in,-70%2in
---

La cible du 14 mai montre une flèche bleu-vert sur un fond bleu marine. Elle pointe vers le haut. Son bas est arrondi, et une encoche ronde creuse chaque côté. Ilya Streltsyn écrit un seul dégradé radial. Sur body, il dessine un disque bleu marine, puis le fait sortir à moitié par le bord droit. Le fond se répète, donc l'autre moitié revient à gauche : ce sont les deux encoches. Des coins arrondis et un triangle font le reste.

Les **Couleurs pédagogiques** permettent de distinguer le disque de sa copie, et la **Vue large** montre le triangle qui dépasse du canevas.

{% include animations/2025-05-14.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: 15 60;                /* html : 280 × 270px, body : 160 × 240px */
  background: radial-gradient(
    1q,                         /* moins de 1px : pas de place pour un fondu */
    #243D83 50em,               /* 800px sur html, 40px sur body */
    #5AA4B7
  ) 5pc;                        /* 80px vers la droite */
  * {                           /* body */
    font: 5%a;                  /* 1em = 0,8px */
    border-radius: 1in;         /* 96px, réduits à 80px */
    clip-path: polygon(         /* un immense triangle */
      50%0,
      590%9in,
      -70%2in
```

## Comment ça marche

### 1. Les mêmes marges, deux fois

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur. `*` vise les deux, donc les deux reçoivent les marges, 15px en haut et en bas et 60px sur les côtés.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre et body remplit html, moins leurs marges.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 60 à 340 | 15 à 285 | 280 × 270px |
| body | 120 à 280 | 30 à 270 | 160 × 240px |

body a les dimensions extérieures de la flèche : sur la cible, elle va de x = 120 à x = 280 et de y = 30 à y = 270.

### 2. Un dégradé, 800px ou 40px

Les deux boîtes reçoivent aussi le même dégradé : bleu marine jusqu'à `50em`, puis bleu-vert. L'em suit la taille de la police.

- Sur html, `1em` fait 16px, donc le bleu marine va jusqu'à 800px. Le bleu-vert est trop loin pour être vu. Le fond de html s'étend à tout le canevas, qui est entièrement bleu marine.
- Sur body, `font:5%a` fixe la taille à 5 % de 16px, soit 0,8px. Le bleu marine s'arrête à 50 × 0,8 = 40px. C'est un disque, et le reste de body est bleu-vert.

Le `*` imbriqué vise ce qui est dans html, mais pas html lui-même. C'est pour cela que seul body reçoit la petite police. Le `a` est un nom de police : `font` en exige un.

La taille du dégradé, `1q`, fait 0,945px. Le bleu-vert n'a pas de position, il devrait donc être à 100 %, à 0,945px. C'est avant l'arrêt du bleu marine, alors le navigateur le déplace au même endroit. Le bord du disque est net.

### 3. Une moitié à droite, une moitié à gauche

`5pc` est la position horizontale du fond. 1pc fait 16px, le fond se décale donc de 80px, la moitié de la largeur de body. Le centre du disque passe de x = 200 à x = 280, pile sur le bord. Il ne reste que sa moitié gauche dans la boîte.

Un fond se répète par défaut. Une tuile a la taille de body, 160px de large. Il y en a donc une autre 160px plus à gauche, avec son disque centré en x = 120, sur le bord gauche. Sa moitié droite est dans la boîte.

Rien ne bouge en hauteur : les deux disques sont centrés en y = 150. Sur la cible, les encoches vont de y = 110 à y = 190, et il reste 80px entre elles.

Le fond de html se décale aussi de 80px. Il est entièrement bleu marine, donc cela ne se voit pas.

### 4. Un bas arrondi

`1in` fait 96px. Deux coins de 96px ne tiennent pas dans 160px, le navigateur les réduit donc tous à 80px. Le bas de body devient un demi-disque, de y = 190 à y = 270. Il commence juste là où les encoches finissent.

Le haut devient aussi un demi-disque, de y = 30 à y = 110.

### 5. Un triangle pour la pointe

`clip-path` garde ce qui est à l'intérieur d'un triangle. Les pourcentages se calculent sur la taille de body, 160 × 240px. Voici les trois sommets, sur le canevas :

| | dans body | sur le canevas |
| --- | --- | --- |
| `50%0` | 80px ; 0 | (200 ; 30) |
| `590%9in` | 944px ; 864px | (1064 ; 894) |
| `-70%2in` | -112px ; 192px | (8 ; 222) |

Depuis la pointe, le deuxième sommet est à 864px vers la droite et 864px vers le bas. Le troisième est à 192px vers la gauche et 192px vers le bas. Les deux côtés descendent donc à 45° exactement. Ils rejoignent les bords de body à y = 110, juste là où les encoches commencent.

Le troisième côté du triangle passe sous body, il ne coupe donc rien : en x = 120 il est à y = 293, et il descend vers la droite. Le bas reste arrondi.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul fond peint le canevas et la flèche. Avec `background:#243D83` sur `*`, et le dégradé sur body avec `40px` et plus de `font`, la même image prend 154 caractères.
- Sans `font:5%a;` (135 caractères), body est entièrement bleu marine aussi. La flèche disparaît, et 24 425 pixels changent.
- `font` est plus court que `font-size`, même avec le nom de police. Avec `font-size:5%`, la même image prend 148 caractères.
- Les marges sont sur `*`, elles s'additionnent donc. Avec `margin:30 120` sur body seulement, la même image prend 145 caractères.
- Sans `5pc` (141 caractères), le disque reste au centre : la flèche a un trou et pas d'encoches, et 10 124 pixels changent. `50%` donne aussi cette image : la tuile est aussi large que la boîte, donc un pourcentage ne la déplace pas.
- `5pc` prend un caractère de moins que `80px`, qui donne la même image en 145 caractères.
- C'est `1q,` qui rend le bord net. Sans lui (141 caractères), le bleu marine se fond dans le bleu-vert, et 24 424 pixels changent. La dernière couleur n'a pas besoin de position non plus : avec `#5AA4B7 0`, la même image prend 146 caractères.
- `1in` prend un caractère de moins que `80px`, qui donne la même image en 145 caractères. Sans l'arrondi (126 caractères), le bas est carré, et 2 911 pixels changent.
- Les sommets du triangle sont loin parce que seule la direction des côtés compte, et ce choix est court. Avec les sommets à la hauteur du bas de body, `200%100%` et `-100%100%`, la même image prend 147 caractères.
- Sans `clip-path` (105 caractères), le haut est arrondi, et 3 851 pixels changent.
- `clip-path` vient en dernier, sa parenthèse peut donc rester ouverte. Placé en premier dans la règle de body, la même image prend 145 caractères.
- Pas d'espace après un `%` ou une parenthèse. Avec un espace aux cinq endroits (après `)`, dans `5% a` et dans les trois sommets), la même image prend 149 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 148 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 155 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 559 pixels diffèrent de la cible. Ils sont tous à moins de 1px des bords de la flèche : les deux côtés en biais, les encoches et le bas arrondi.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et body a une hauteur de 0. La flèche disparaît, et 24 425 pixels changent. Ajouter `px` ne suffit pas : body a toujours une hauteur de 0. Le juge de CSS Battle donne 100 % au code officiel.
