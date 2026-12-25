---
title: "9 % de 9 % : un carré à neuf trous en 93 caractères"
ref: 2025-01-13
permalink: /fr/2025/01/13/9-pour-cent-de-9-pour-cent/
description: "Comment une seule règle, appliquée à html puis à body avec une police de 9 % à chaque fois, dessine le fond bleu et le carré à neuf trous de la cible CSS Battle du 13 janvier 2025."
target: /assets/targets/2025-01-13.png
target_url: https://cssbattle.dev/play/T2KQerrE4TWYy3XN24xH
colors: ["#587795", "#e8ad6d"]
player: jrojko
chars: 93
score: 764.86
match: 100
code: |
  <style>*{margin:35 60;background:radial-gradient(#587795 78em,#E8AD6D 0)50%/63q 60px;font:9%°
---

La cible du 13 janvier montre un carré orange pâle au milieu d'un fond gris-bleu. Neuf trous ronds, en trois rangées de trois, laissent voir la couleur du fond. Juraj Rojko écrit une seule règle, pour html et body. Sa police fait 9 %, et body prend 9 % des 9 % de html. Le même dégradé donne alors un bleu uni sur html, et neuf petits disques sur body.

Les **Couleurs pédagogiques** permettent de distinguer le bleu de html et celui de body.

{% include animations/2025-01-13.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                        /* html et body */
  margin: 35 60;           /* html : 280 × 230px, body : 160 × 160px */
  background:
    radial-gradient(
      #587795 78em,        /* bleu jusqu'à 112px sur html, 10px sur body */
      #E8AD6D 0            /* puis orange, d'un coup */
    )
    50%                    /* une tuile au centre */
    / 63q 60px;            /* une tuile : 59,5 × 60px */
  font: 9% °               /* 1,44px sur html, 0,13px sur body */
```

## Comment ça marche

### 1. Deux fois la même marge

Le navigateur ajoute html, head et body. La balise `<style>` va dans head, et aucun des deux n'est affiché. `*` vise tous les éléments, il reste donc deux boîtes : html, et body à l'intérieur. Elles reçoivent exactement les mêmes déclarations.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est en pixels. html remplit la hauteur de la fenêtre, moins ses marges, et body remplit html de la même façon. La marge de 35px compte deux fois en haut et deux fois en bas, et celle de 60px deux fois de chaque côté :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 60 à 340 | 35 à 265 | 280 × 230px |
| body | 120 à 280 | 70 à 230 | 160 × 160px |

Le canevas a 100px de plus en largeur qu'en hauteur. Les marges prennent 4 × 60 = 240px sur la largeur et 4 × 35 = 140px sur la hauteur, soit 100px de moins. body est donc un carré.

### 2. 9 % de 9 %

Une taille de police en pourcentage se compte sur la police du parent. La règle est la même pour les deux boîtes, mais elles ne partent pas de la même taille :

| | taille de police | `78em` |
| --- | --- | --- |
| html | 9 % de 16 = 1,44px | 112,3px |
| body | 9 % de 1,44 = 0,13px | 10,1px |

Ces tailles sont minuscules, mais il n'y a pas de texte à lire. Pour les deux boîtes, mon Chrome annonce une police de 6px, son minimum. Les em suivent quand même la vraie taille : dans le dégradé calculé, je lis 112,32px sur html et 10,1088px sur body.

`font` demande aussi un nom de police. Ici, c'est `°`, le signe degré. Aucune police n'a besoin de porter ce nom : il faut seulement que la déclaration soit valide.

### 3. Un dégradé, deux images

`#587795 78em` est bleu du centre jusqu'à 78em. Le `0` de l'orange est avant, et une couleur ne peut pas passer avant la précédente. L'orange commence donc à 78em lui aussi, et le bord est net.

Une tuile fait 63q de large. 1q est un quart de millimètre, soit 0,945px, ce qui donne 59,5px. Elle fait 60px de haut. Ses coins sont à 42px de son centre.

- Sur html, le bleu va jusqu'à 112px. Il remplit la tuile, coins compris, et l'orange n'apparaît jamais.
- Sur body, le bleu s'arrête à 10px. Il laisse un petit disque au milieu d'une tuile orange.

Un dégradé radial est une ellipse par défaut, avec les proportions de sa tuile. Cette tuile est presque carrée, l'ellipse est donc presque un cercle.

### 4. Un canevas bleu

Le fond de html va à tout le canevas, au-delà de sa boîte. Il est fait de nombreuses tuiles, mais elles sont toutes d'un bleu uni. Avec la règle sur html seul, les 120 000 pixels de mon rendu sont tous `#587795` : il n'y a aucune couture entre les tuiles.

Les trous ne sont donc pas de vrais trous. Ce sont des disques bleus, peints de la même couleur que le canevas.

### 5. Neuf tuiles, une seule entière

`50%` centre une tuile dans la largeur de body. La seconde valeur manque, et la tuile est alors centrée en hauteur aussi. Elle va de x = 170,2 à x = 229,8, et de y = 120 à y = 180.

Il reste 50,2px de chaque côté, et 50px au-dessus et en dessous. C'est trop peu pour une autre tuile, mais le fond se répète quand même, et body coupe les tuiles qui dépassent. Leurs centres sont à l'intérieur, à 20px du bord de body. Les disques ont un rayon de 10px, ils restent donc entiers.

Voici ce que je mesure :

| | cible | mon rendu |
| --- | --- | --- |
| carré, x | 120 à 280 | 120 à 280 |
| carré, y | 70 à 230 | 70 à 230 |
| centres des disques, x | environ 140 ; 200 ; 260 | 140,5 ; 200 ; 259,5 |
| centres des disques, y | environ 90 ; 150 ; 210 | 90 ; 150 ; 210 |
| rayon des disques | 10px | 10,1px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle fait tout. Avec le bleu sur les deux boîtes et une règle imbriquée pour le dégradé de body, `*{margin:35 60;background:#587795;*{background:radial-gradient(#587795 10px,…`, la police ne sert plus, mais le code prend 105 caractères. 288 pixels changent, tous sur les bords des disques.
- Avec `10px` à la place de `78em` (93 caractères aussi), les deux boîtes ont les petits disques. Tout le canevas est orange à pois bleus, et 87 202 pixels changent.
- C'est le pourcentage qui donne les deux tailles. Avec une taille fixe, `font:1q °` (94 caractères), les deux boîtes ont le même em. Les disques remplissent toutes les tuiles, tout est bleu, et 22 852 pixels changent.
- Il faut un petit pourcentage et un grand nombre d'em. `9em` avec `font:26%°` (93 caractères aussi) donne à body des disques presque de la même taille, mais seulement 37px sur html. Les coins de ses tuiles restent orange, de petits losanges apparaissent sur le canevas, et 3 036 pixels changent.
- Le pourcentage pourrait être sur body seulement : `7em` et une règle imbriquée, `*{font:9%°`. La même image prend 94 caractères.
- Le nom `°` compte pour un caractère. Une lettre ou un guillemet ouvrant donne la même image, en 93 caractères aussi. Sans nom (92 caractères), la déclaration n'est pas valide : tout est bleu, et 22 852 pixels changent.
- Le `%` termine le nombre, le nom peut donc le toucher. Avec un espace, `9% °`, la même image prend 94 caractères. Avec `font-size:9%`, elle en prend 97.
- `63q` prend un caractère de moins que `60px`. Avec `60px 60px` (94 caractères), 408 pixels changent, tous sur les bords des disques.
- Avec `60px` tout seul comme taille (89 caractères), la tuile prend la hauteur de body. Les neuf disques deviennent trois hautes ellipses sur une rangée, et 3 752 pixels changent.
- `50%` sert dans les deux sens. Avec `0` à la place (91 caractères), les disques restent à la même hauteur mais se décalent de 9px vers la droite, et 3 612 pixels changent.
- Le `0` après l'orange donne le bord net. Sans lui (91 caractères), les disques sont flous, et 22 852 pixels changent.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 97 caractères.
- Pas d'espace après la `)` du dégradé. Avec un espace, la même image prend 94 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 102 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 516 pixels diffèrent de la cible. Ils sont tous sur les bords des neuf disques, à environ 1px des cercles au plus. Les bords du carré sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, le carré disparaît, et 22 852 pixels changent. Ajouter `px` ne suffit pas : body est vide, il ne remplit plus la hauteur, et le canevas reste tout bleu. Le juge de CSS Battle donne 100 % au code officiel.
