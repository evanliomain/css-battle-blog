---
title: "L'ombre dans les vides : un soleil carré en 168 caractères"
ref: 2026-01-10
permalink: /fr/2026/01/10/l-ombre-dans-les-vides/
description: "Comment une border-image et une ombre écrite une seule fois pour html et body dessinent la cible CSS Battle du 10 janvier 2026."
target: /assets/targets/2026-01-10.png
target_url: https://cssbattle.dev/play/m90z6ArWKRiIEzasM2kJ
colors: ["#e25c57", "#f4da64"]
player: h_blierzt
chars: 168
score: 680.66
match: 100
code: |
  <style>*{box-shadow:0 0 0 30vw#E25C57;rotate:45deg;background:#F4DA64;margin:120;scale:.5}&{margin:30 80;border-image:radial-gradient(#E25C57,58q,#F4DA64 0)476/277q/9lh
---

La cible du 10 janvier ressemble à un soleil sur un fond jaune : un carré rouge corail au centre, quatre disques en haut, en bas, à gauche et à droite, et quatre barres en diagonale entre eux. H_Bliertz peint le même disque dans les quatre coins de html avec une `border-image`, puis tourne le tout de 45°. Les barres sont l'ombre de html, vue dans les vides entre les coins. La même ombre, sur body, donne le carré.

La **Vue large** montre les morceaux qui dépassent du canevas. Les **Couleurs pédagogiques** séparent le jaune des morceaux de celui du canevas.

{% include animations/2026-01-10.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  box-shadow:
    0 0 0 30vw #E25C57;         /* les barres, et le carré */
  rotate: 45deg;
  background: #F4DA64;          /* jaune */
  margin: 120;                  /* body : une boîte vide, au centre */
  scale: .5;
}
& {                             /* html */
  margin: 30 80;                /* 240 × 240px, au centre */
  border-image:
    radial-gradient(
      #E25C57, 58q, #F4DA64 0   /* un disque rouge sur du jaune */
    )
    476 / 277q / 9lh            /* découpe / largeur / débord */
```

## Comment ça marche

### 1. Un carré et un point

`*` désigne tous les éléments. Seuls html et body sont affichés : head et style ne le sont pas. `&`, en dehors de toute autre règle, désigne html. Il ne pèse ici pas plus que `*`, et c'est donc la dernière règle qui gagne : html prend `margin:30 80`, et body garde `margin:120`.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les marges se passent d'unité, et html remplit la hauteur de la fenêtre moins ses marges. Avant la rotation et la réduction, je mesure :

| | x | y | largeur | hauteur |
| --- | --- | --- | --- | --- |
| html | 80 | 30 | 240px | 240px |
| body | 200 | 150 | 0 | 0 |

Les marges de body prennent toute la largeur et toute la hauteur de html. Sa boîte est vide, juste au centre du canevas.

Le fond de html couvre tout le canevas, et ne tourne pas avec html. C'est lui qui donne le jaune.

### 2. L'ombre de html

`30vw` valent 120px sur ce canevas. L'ombre n'a ni décalage ni flou, seulement cet étalement. Elle dépasse donc html de 120px de chaque côté, et forme un carré de 480px. Elle n'est pas peinte sous la boîte de html elle-même : le milieu reste jaune.

### 3. Une image plus grande que html

La `border-image` est peinte alors que html n'a pas de bordure : la largeur est donnée dans `border-image` même. Le débord est de `9lh`. Je mesure 1lh = 18px, ce qui fait 162px de chaque côté. L'image remplit un carré de 240 + 162 + 162 = 564px.

Dans le dégradé, `58q` est seul entre deux virgules. Ce n'est pas un arrêt de couleur mais une indication : elle dit où se trouve le milieu du passage entre les deux couleurs. Le jaune est à `0`, avant cette indication, et il est donc repoussé à 58q lui aussi. Il ne reste aucune place pour un passage : le rouge s'arrête net à 58q, soit 54,8px. Dans une image carrée, cela donne un disque.

### 4. Le même disque dans quatre coins

Une `border-image` est découpée en quatre coins, quatre bords et un centre. La découpe, `476`, se compte en pixels de l'image. Deux découpes de 476px font plus que 564px, il ne reste donc rien pour les bords et le centre : ils sont vides.

Chaque coin prend 476 × 476px, à partir de son propre coin de l'image. Le disque est au milieu de l'image, à 282px des côtés, il est donc entier dans chacun des quatre morceaux.

La largeur, `277q`, vaut 261,7px. Chaque morceau est réduit à cette taille, et son disque aussi. Avant la rotation et la réduction, je mesure des morceaux de 261px dans mon Chrome, avec un vide de 42px entre eux. Le disque fait 60px de large, et son centre est à 155px des deux côtés extérieurs du morceau.

### 5. Quatre disques et quatre barres

Les morceaux sont peints par-dessus l'ombre de html, et leur jaune la cache. Elle ne se voit que dans les vides, du bord de html jusqu'au bout de l'ombre : quatre barres de 42px de large et 120px de long.

Ensuite, html tourne de 45° autour de son centre, et rétrécit de moitié. Les quatre coins passent en haut, en bas, à gauche et à droite, et les vides deviennent des diagonales. Les disques font maintenant 30px de large, à 90px du centre. Les barres font 21 × 60px.

### 6. Une ombre autour de rien

body a la même ombre. Autour d'une boîte vide, 120px de chaque côté forment un carré plein de 240px. Il tourne et rétrécit avec html, puis encore une fois avec ses propres `rotate` et `scale` :

- 45° + 45° = 90°, le carré est donc de nouveau droit ;
- 240px × 0,5 × 0,5 = 60px.

Il est peint par-dessus html. Je le mesure de x = 170 à 230, et de y = 120 à 180.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule ombre pour les barres et le carré. Si body est une boîte rouge à part, avec `margin:0` et `background:#E25C57`, et que l'ombre n'est que sur html, la même image prend 185 caractères.
- `rotate` et `scale` ne sont écrits qu'une fois, eux aussi. Le quart de tour que body fait au total ne se voit pas sur un carré. Avec `transform:rotate(45deg)scale(.5)`, la même image prend 179 caractères.
- `&` à la place de `html` : avec `html`, la même image prend 171 caractères.
- L'ordre des règles compte. Avec la règle `&` en premier, la longueur est la même, mais `margin:120` gagne sur html, et 18 072 pixels changent.
- Pas d'unité dans les marges. Avec `120px` et `30px 80px`, la même image prend 174 caractères.
- La découpe est un nombre, et ne doit pas avoir d'unité. Avec `476px` (170 caractères), toute la `border-image` est ignorée, et 36 030 pixels changent.
- `30vw` prend un caractère de moins que `120px`, et `9lh` deux de moins que `162px`. À chaque fois, l'image est la même.
- `277q` permet une taille entre deux pixels entiers en 4 caractères. Avec `262px` (169 caractères), 776 pixels changent.
- `58q` ne peut pas être retiré. Sans lui et sa virgule (164 caractères), le rouge passe lentement au jaune autour de chaque centre, et 2 856 pixels changent.
- Le troisième `0` de l'ombre est le flou. Sans lui (166 caractères), `30vw` devient le flou et il n'y a plus d'étalement. Le carré disparaît, les barres s'estompent, et 10 302 pixels changent.
- Pas d'espace avant le `#` de la couleur de l'ombre. Avec un espace, la même image prend 169 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 177 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le carré est identique à la cible. Les disques et les barres diffèrent sur leurs bords : 996 pixels en tout, 188 autour des disques et 808 autour des barres. Les barres font 21px de large dans mon rendu, et 20px sur la cible.

La page ne doit pas avoir de doctype. Avec un doctype, et avec des unités dans les marges, html ne fait que 120px de haut au lieu de 240, et 19 350 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
