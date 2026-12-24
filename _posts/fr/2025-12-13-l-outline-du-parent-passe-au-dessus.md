---
title: "L'outline du parent passe au-dessus : un cadre brun et quatre barres grises en 99 caractères"
ref: 2025-12-13
permalink: /fr/2025/12/13/l-outline-du-parent-passe-au-dessus/
description: "Comment les outlines de html et de body, l'un sur l'autre, dessinent le cadre brun et les quatre barres grises de la cible CSS Battle du 13 décembre 2025."
target: /assets/targets/2025-12-13.png
target_url: https://cssbattle.dev/play/fI9lBlcOmGPyaCSXPUUy
colors: ["#482222", "#a33e52", "#d9d9d9"]
player: h_blierzt
chars: 99
score: 755.69
match: 100
code: |
  <stylE>*{margin:80;outline:var(--b,32q#482222)solid;*{background:#A33E52;margin:30-0;--b:64q#D9D9D9
---

La cible du 13 décembre montre un cadre brun foncé sur un fond rose foncé. Une barre grise longe chaque côté du cadre, à l'extérieur. Deux autres barres grises sont à l'intérieur, en haut et en bas. H_Bliertz dessine tout avec deux outlines : un brun autour de html, et un gris, deux fois plus épais, autour de body. Le brun est peint au-dessus, et il coupe le gris en quatre barres.

Les **Couleurs pédagogiques** permettent de distinguer les deux outlines.

{% include animations/2025-12-13.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                                    /* html et body */
  margin: 80;                          /* html : 240 × 140px */
  outline: var(--b, 32q#482222)solid;  /* 30px en brun, sauf si --b existe */
  * {                                  /* body seulement */
    background: #A33E52;               /* va à tout le canevas */
    margin: 30-0;                      /* 30px et 0 : 240 × 80px */
    --b: 64q#D9D9D9                    /* 60px en gris, pour body */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. Le style se retrouve dans head, qui n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux. Le `*` imbriqué vise ce qui est dans un autre élément, donc body mais pas html. Les deux règles donnent une marge à body : celle de la règle imbriquée vient après, c'est elle qui gagne.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 80 à 320 | 80 à 220 | 240 × 140px |
| body | 80 à 320 | 110 à 190 | 240 × 80px |

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre moins ses marges : 300 − 2 × 80 = 140px. body remplit html de la même façon : 140 − 2 × 30 = 80px.

### 2. Un outline, deux valeurs

`outline:var(--b,32q#482222)solid` vaut pour html et pour body. `--b` n'est défini que sur body :

- html n'a pas de `--b`, il prend donc la valeur de repli, `32q#482222` ;
- body prend sa propre valeur, `64q#D9D9D9`.

1Q est un quart de millimètre, soit 0,945px. `32q` fait 30,24px et `64q` fait 60,47px. Mon Chrome arrondit l'épaisseur des outlines vers le bas : 30px et 60px.

Un outline se dessine autour de la boîte et ne prend pas de place. html et body gardent les tailles du tableau, seules les zones peintes sont plus grandes :

| | x | y | taille |
| --- | --- | --- | --- |
| outline de html | 50 à 350 | 50 à 250 | 300 × 200px |
| outline de body | 20 à 380 | 50 à 250 | 360 × 200px |

body a 30px de moins que html en haut et en bas, et son outline a 30px de plus. Les deux outlines s'arrêtent donc à la même hauteur, y = 50 et y = 250.

### 3. html est peint en dernier

Les deux outlines se chevauchent. body est dans html, je m'attendrais donc à voir body au-dessus. C'est l'inverse : l'outline de html est peint par-dessus celui de body.

Je l'ai vérifié avec un brun à 50 % d'opacité (`#48222280`). Le gris se voit à travers tout le cadre, sur 26 400 pixels. Avec `position:relative` sur body, l'ordre change : le gris passe au-dessus, et il ne reste aucun pixel brun.

### 4. Il reste quatre barres

L'outline de body couvre 360 × 200 − 240 × 80 = 52 800 pixels. Le cadre brun en cache 26 400, exactement la moitié. L'autre moitié fait les quatre barres. Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| cadre brun | 50 à 350 | 50 à 250 | 300 × 200px, 30px d'épaisseur |
| barres des côtés | 20 à 50, 350 à 380 | 50 à 250 | 30 × 200px chacune |
| barres intérieures | 80 à 320 | 80 à 110, 190 à 220 | 240 × 30px chacune |
| centre rose | 80 à 320 | 110 à 190 | 240 × 80px |

Les barres des côtés sont la partie du gris qui dépasse du cadre. Les barres intérieures sont la partie qui tient entre la boîte de body et le cadre.

### 5. Un seul fond pour le canevas

html n'a pas de fond, celui de body va donc à tout le canevas. Il n'est pas peint une deuxième fois dans la boîte de body : avec un rose à 50 % d'opacité (`#A33E5280`), le centre a la même couleur que le reste du fond.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite un deuxième `outline`. Avec `outline:32q solid#482222` sur `*` et `outline:64q solid#D9D9D9` sur body, la même image prend 101 caractères.
- La valeur de repli évite un deuxième `--b`. Avec `--b:32q#482222;outline:var(--b)solid` dans la première règle, la même image prend 103 caractères.
- `solid` est en dehors de `var()`, il n'est donc écrit qu'une fois. Avec `32q solid#482222` et `64q solid#D9D9D9` dans la variable, la même image prend 106 caractères.
- Pas d'espace autour des couleurs. Un `#` termine l'unité `q`, et la parenthèse fermante termine la couleur. La variable garde sa valeur telle qu'elle est écrite, `64q#D9D9D9`. Avec un espace après la virgule, avant chaque `#` et avant `solid`, la même image prend 103 caractères.
- `32q` prend un caractère de moins que `30px`, et `64q` un de moins que `60px`. Avec les deux en pixels, la même image prend 101 caractères. Une unité de moins ne suffit pas : `31q` donne 29px et 996 pixels changent, `63q` donne 59px et 516 pixels changent.
- `30-0`, ce sont deux nombres, 30 et -0 : le signe moins commence le deuxième, sans espace. Mon Chrome calcule `30px 0px`. `30 0` a la même longueur et donne la même image.
- Le 0 compte. Avec `margin:30` (97 caractères), body ne fait que 180px de large, son outline s'arrête aux bords du cadre, et les barres des côtés disparaissent. 16 800 pixels changent.
- Les outlines ne prennent pas de place. Avec `border` à la place (98 caractères), html passe à 240 × 240px, et 66 000 pixels changent.
- La deuxième règle est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 101 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `80px` et `30px 0`, la même image prend 103 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 109 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : 0 pixel diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 72 440 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 30px de haut, body n'a aucune hauteur, et 40 200 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
