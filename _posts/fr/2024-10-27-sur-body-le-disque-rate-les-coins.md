---
title: "Sur body, le disque rate les coins : quatre étoiles en 92 caractères"
ref: 2024-10-27
permalink: /fr/2024/10/27/sur-body-le-disque-rate-les-coins/
description: "Comment un seul dégradé radial répété et une police à 56 % laissent les quatre étoiles orange de la cible CSS Battle du 27 octobre 2024 entre des disques sombres."
target: /assets/targets/2024-10-27.png
target_url: https://cssbattle.dev/play/OqZcHQ24KWAILNcWnJk3
colors: ["#191210", "#eca03d"]
player: gunnar
chars: 92
score: 766.44
match: 100
code: |
  <style>*{font:56%a;margin:35 70;background:50%/69q 50%radial-gradient(1q,#191210 8em,#ECA03D
---

La cible du 27 octobre montre quatre petites étoiles orange sur un fond brun presque noir, en deux rangées de deux. Chaque étoile a quatre côtés creux, deux longues pointes à gauche et à droite, et deux plus courtes. Gunnar Bittersmann ne dessine jamais d'étoile. Son code répète un disque sombre sur html et sur body. Sur html, le disque est assez grand pour couvrir toute sa tuile. Sur body, il est plus petit et rate les coins. Là où quatre coins se touchent, l'orange qui reste fait une étoile.

Les **Couleurs pédagogiques** permettent de distinguer les disques de html de ceux de body.

{% include animations/2024-10-27.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                       /* html et body */
  font: 56%a;             /* 8,96px sur html, 5,02px sur body */
  margin: 35 70;          /* html : 260 × 230px, body : 120 × 160px */
  background:
    50% /                 /* une tuile au centre */
    69q 50%               /* 65,2px de large, la moitié de la boîte en hauteur */
    radial-gradient(
      1q,                 /* un cercle */
      #191210 8em,        /* sombre jusqu'à 71,7px, ou 40,1px sur body */
      #ECA03D             /* puis orange, d'un coup */
```

## Comment ça marche

### 1. Une règle, deux boîtes

Le navigateur ajoute html, head et body. La balise `<style>` va dans head, et aucun des deux n'est affiché. `*` vise tous les éléments, il reste donc deux boîtes : html, et body à l'intérieur. Elles reçoivent les mêmes déclarations.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est en pixels, et html et body remplissent la hauteur, moins leurs marges :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 70 à 330 | 35 à 265 | 260 × 230px |
| body | 140 à 260 | 70 à 230 | 120 × 160px |

### 2. La police rétrécit deux fois

Une taille de police en pourcentage se mesure sur la police du parent. html prend 56 % des 16px du navigateur. body prend 56 % de ce qu'a html :

| | taille de police | `8em` |
| --- | --- | --- |
| html | 56 % de 16 = 8,96px | 71,7px |
| body | 56 % de 8,96 = 5,02px | 40,1px |

Pour body, mon Chrome annonce une taille de police de 6px, son minimum. Le `em` suit quand même la vraie taille : dans le dégradé calculé, je lis 71,68px sur html et 40,1408px sur body.

`font` a aussi besoin d'un nom de police. Ici, c'est `a`. Aucune police n'a besoin d'exister sous ce nom.

### 3. Un disque sombre, puis de l'orange

`1q` est un quart de millimètre, soit 0,945px. Une seule longueur demande un cercle. L'orange n'a pas de position, il serait donc au bout de ce rayon minuscule. Il ne peut pas venir avant la couleur sombre, le navigateur le déplace donc à `8em`. La couleur sombre s'arrête là, l'orange commence là, et le bord est net.

Le code ne dit jamais jusqu'où va l'orange. Il prend tout ce que le disque ne couvre pas.

### 4. html : le disque couvre sa tuile

Une tuile fait `69q` de large, soit 65,2px, et la moitié de sa boîte en hauteur. Sur html, cela donne 65,2 × 115px. Ses coins sont à 66,1px de son centre.

Le disque a un rayon de 71,7px. Il couvre toute la tuile, coins compris, et l'orange ne se voit jamais. Le fond de html va à tout le canevas. Avec la règle sur html seul, les 120 000 pixels de mon rendu sont tous en `#191210`.

### 5. body : les coins restent

Sur body, la tuile a la même largeur, mais la moitié de 160px fait 80px. Ses coins sont à 51,6px de son centre, et le disque s'arrête à 40,1px. Il reste un peu d'orange dans chaque coin.

Le disque est bien plus large que la tuile : 40,1px de chaque côté du centre, pour 32,6px de place. En hauteur, il fait juste la taille de la tuile : 40,1px pour 40px. Le disque est donc coupé à gauche et à droite, et il atteint tout juste le haut et le bas.

### 6. Quatre coins font une étoile

`50%` place une tuile au centre de body. Les autres se répètent autour, et body les coupe. Dans body, il y a quatre points où quatre tuiles se touchent :

- x = 200 ± 32,6, soit 167,4 et 232,6 ;
- y = 150 ± 40, soit 110 et 190.

Les suivants sont à x = 102,2 et x = 297,8, ou à y = 30 et y = 270, en dehors de body.

À chaque point, quatre coins orange font une étoile. Chacun de ses côtés est un morceau d'un disque différent : c'est pour cela qu'ils sont creux. En haut et en bas, la pointe est là où deux disques côte à côte se rejoignent, à 16,6px du centre de l'étoile. Une étoile fait donc 33,2px de haut.

### 7. Deux longues pointes

À gauche et à droite, une pointe est entre deux disques placés l'un au-dessus de l'autre. Leurs centres sont à 80px l'un de l'autre, et les deux rayons font 80,3px à eux deux. Les disques se croisent, à peine, et l'espace entre eux devient de plus en plus fin. L'orange s'arrête 3,4px avant x = 200, il y a donc 6,7px de sombre entre les deux étoiles d'une rangée.

Les pointes extérieures s'arrêteraient de la même façon à x = 138,2 et x = 261,8. body commence à 140 et finit à 260 : il coupe le dernier bout, de 1,8px.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| étoiles de gauche | 140 à 198 | 93 à 127, 173 à 207 |
| étoiles de droite | 201 à 260 | 93 à 127, 173 à 207 |

Les deux pointes intérieures s'effacent peu à peu. Celles de l'extérieur s'arrêtent d'un coup, à x = 140 et x = 260.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- C'est la police qui fait les deux tailles. Sans elle et avec `40px` à la place de `8em` (83 caractères), les disques de html sont petits aussi. Des bandes orange traversent le canevas, et 28 352 pixels changent.
- Sans la police et sans rien changer d'autre (82 caractères), les disques ont un rayon de 128px sur les deux boîtes. L'image est toute sombre, et les 2 688 pixels des étoiles changent.
- Avec une couleur unie sur html et le dégradé sur body seulement, `background:#191210;*{background:…`, il n'y a plus besoin de police et `40px` suffit. Le code prend 104 caractères, et 224 pixels changent, tous sur les bords des étoiles.
- Le pourcentage s'applique de nouveau à chaque niveau. Avec `5q a` (92 caractères aussi), les deux boîtes ont le même `em`, et 34 260 pixels changent.
- La police pourrait être sur body seulement. Avec `*{font:31.36%a}` imbriqué dans la règle, la même image prend 97 caractères.
- `56%` et `8em` vont ensemble. Avec `7em` (92 caractères aussi), le disque de html fait 62,7px et n'atteint plus les coins. Huit petites étoiles apparaissent autour de body, les quatre de body grandissent, et 3 908 pixels changent.
- Un pour cent compte. Avec `55%`, les deux étoiles d'une rangée se rejoignent, et 1 048 pixels changent. Avec `57%`, elles rétrécissent, et 928 pixels changent.
- La largeur de la tuile est la même sur les deux boîtes. Avec `54%` à la place de `69q`, l'espace qui suit disparaît aussi, et le code prend 91 caractères. Sur body, la tuile est presque la même. Sur html, elle fait 140,4px de large, ses coins se voient, et 8 408 pixels changent.
- `69q` prend un caractère de moins que `65px`. Avec `65px` (93 caractères), 336 pixels changent, tous sur les bords des étoiles.
- Le deuxième `50%` vaut `80px` sur body. La même image prend 94 caractères avec `80px`, et 93 avec `5pc` : un `%` termine la taille, alors qu'une unité a besoin d'un espace avant `radial-gradient`. Sans cette valeur (89 caractères), les tuiles sont aussi hautes que leur boîte, et 70 416 pixels changent.
- Le premier `50%` centre les tuiles. Avec `0` (90 caractères), chaque rangée a une étoile entière entre deux étoiles coupées, et 3 712 pixels changent.
- Les marges de html comptent aussi. Sur body seulement, avec `*{margin:70 140}` (95 caractères), les tuiles de html font 150px de haut, leurs coins se voient, et 6 864 pixels changent.
- La marge a besoin de ses deux valeurs. Avec `35` (89 caractères), body fait 260px de large. Il y a quatre étoiles par rangée, et 2 664 pixels changent.
- `1q` fait le bord net. Sans lui (89 caractères), ou avec `circle` (96 caractères), l'orange se fond dans la couleur sombre, et 2 688 pixels changent. Avec `circle` et un `0` après l'orange, la même image prend 98 caractères.
- `1q` prend un caractère de moins que `1px`, qui donne la même image en 93 caractères.
- Le nom de la police fait un caractère. Sans lui (91 caractères), la déclaration n'est pas valide, et l'image est toute sombre. Avec `font-size:56%`, la même image prend 96 caractères.
- Un `%` termine un nombre, il n'y a donc besoin de rien après. Avec un espace dans `56%a`, ou avant `radial-gradient`, la même image prend 93 caractères.
- Le dégradé vient en dernier, sa parenthèse reste donc ouverte. Avec la position et la taille après lui, la même image prend 93 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 96 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 102 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 398 pixels diffèrent de la cible. Ils sont tous sur les bords des étoiles, à moins de 1px des disques. C'est sur les longues pointes que cela se voit le mieux : elles sont plus fines qu'un pixel, et mon rendu perd leurs derniers pixels. Entre les deux étoiles d'une rangée, j'ai 12 colonnes sombres, et la cible en a 3.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, body n'a pas de hauteur, et les quatre étoiles disparaissent : 2 688 pixels changent. Ajouter `px` ne suffit pas, et le même nombre de pixels change. Avec `height:160px` en plus, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
