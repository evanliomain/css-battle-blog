---
title: "Le même -60 élargit deux boîtes : un cadre en gradins en 101 caractères"
ref: 2025-01-23
permalink: /fr/2025/01/23/le-meme-60-elargit-deux-boites/
description: "Comment une bordure sur html et body, et une marge négative sur body et un p vide, dessinent le cadre bleu en gradins de la cible CSS Battle du 23 janvier 2025."
target: /assets/targets/2025-01-23.png
target_url: https://cssbattle.dev/play/Yho8RtBZB9XFM4O2hSQq
colors: ["#a1e6e4", "#2f5a76"]
player: levito
chars: 101
score: 752.75
match: 100
code: |
  <P><style>&,&>*{margin:50 80;border:32q solid#2F5A76;*{margin:0-60;padding:25 60 5;background:#A1E6E4
---

La cible du 23 janvier montre un cadre bleu foncé épais sur un fond turquoise pâle. Ses angles sont taillés en gradins, comme en pixel art. Le trou du milieu a aussi des gradins, avec une encoche de chaque côté. Veit Lehmann donne la même bordure à html et à body, et une marge de -60px rend body plus large que html. Les mêmes -60px élargissent ensuite un p vide, qui coupe les deux encoches.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes : dans les vraies couleurs, html et body sont du même bleu.

{% include animations/2025-01-23.html lang=page.lang %}

## Le code, aéré

```css
<P>                             /* body > p, vide : les encoches */
<style>
&, & > * {                      /* html et body, pas p */
  margin: 50 80;                /* html : 240 × 200px */
  border: 32q solid#2F5A76;     /* 30px */
  * {                           /* body et p, pas html */
    margin: 0 -60;              /* 60px de plus de chaque côté */
    padding: 25 60 5;           /* haut, côtés, bas */
    background: #A1E6E4         /* le canevas, et la couleur de p */
```

## Comment ça marche

### 1. Deux règles, trois mélanges

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style reçoivent aussi certaines règles, mais ils ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre : html, body et p.

En dehors de toute autre règle, `&` vise html. Donc :

- `&,&>*` vise html et ses enfants : html et body ;
- le `*` imbriqué vise tout ce qu'ils contiennent : body et p.

body reçoit les deux règles, avec deux marges différentes. Les deux sélecteurs ont la même spécificité, c'est donc le dernier qui gagne : `0-60`. Je l'ai vérifié en écrivant la règle imbriquée en premier : body garde alors `50 80`.

Voici ce que Chrome calcule :

| | bordure | marge | marge intérieure | fond |
| --- | --- | --- | --- | --- |
| html | 30px | 50px 80px | 0 | aucun |
| body | 30px | 0 -60px | 25px 60px 5px | oui |
| p | aucune | 0 -60px | 25px 60px 5px | oui |

Et la place de chaque boîte :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 80 à 320 | 50 à 250 | 240 × 200px |
| body | 50 à 350 | 80 à 220 | 300 × 140px |
| p | 80 à 320 | 135 à 165 | 240 × 30px |

### 2. html est le cadre haut

Un `q` est un quart de millimètre, `32q` font donc 30,24px. Chrome arrondit une bordure au nombre entier de pixels en dessous : 30px.

Les marges laissent 400 − 2 × 80 = 240px de large. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 50 = 200px.

### 3. body est le cadre large

Dans les bordures de html, il reste 180 × 140px. Les marges de -60px font dépasser body des deux côtés : 180 + 2 × 60 = 300px. En mode quirks, body remplit aussi la hauteur de html : 140px.

body est plus large que html de 60px, et moins haut de 60px. Cela fait 30px de chaque côté, l'épaisseur de la bordure. Le contour des deux cadres réunis forme les gradins.

### 4. body ne cache pas les côtés de html

body a un fond, et il est peint par-dessus html. Il devrait cacher les côtés gauche et droit de html, qui passent à l'intérieur de body.

Ce n'est pas le cas. html n'a pas de fond, donc celui de body va sur tout le canevas, et body reste transparent. Les côtés de html se voient à l'intérieur, de x = 80 à 110 et de x = 290 à 320. Ils forment les gradins du trou.

Je l'ai vérifié : avec un fond sur html aussi, body peint le sien dans sa boîte, les côtés sont cachés, et 3 000 pixels changent.

### 5. p coupe les encoches

La même marge et la même marge intérieure servent encore une fois, sur p :

- la marge intérieure de body place p à 80 + 30 + 25 = 135px du haut. Sur les côtés, elle laisse 240 − 2 × 60 = 120px ;
- la marge de p l'élargit de 60px de chaque côté : 120 + 2 × 60 = 240px. Il va de x = 80 à x = 320, comme html ;
- p est vide, sa hauteur vient donc seulement de sa propre marge intérieure : 25 + 5 = 30px.

Le fond de p reste sur p, dans la couleur du canevas. p est peint en dernier, et il cache 30px au milieu de chaque côté de html. Ce sont les deux encoches.

Dans body, les 5px du bas ne déplacent rien. Dans p, les 60px des côtés ne se voient pas. Chaque boîte se sert de sa part de la même marge intérieure.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| haut du cadre | 80 à 320 | 50 à 80 |
| milieu du cadre | 50 à 350 | 80 à 220 |
| bas du cadre | 80 à 320 | 220 à 250 |
| trou | 110 à 290 | 110 à 190 |
| encoches | 80 à 110, 290 à 320 | 135 à 165 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `&,&>*` évite de donner la bordure à p. Avec `*` seul (97 caractères), p la reçoit aussi : p fait 90px de haut, il agrandit html et body en hauteur, et 21 000 pixels changent. Avec un `border:0` ajouté pour p, la même image prend 108 caractères.
- `&,&>*` fait quatre caractères de moins que `html,body`, qui donne la même image en 105 caractères.
- Les règles sont imbriquées. Écrites l'une après l'autre, `&,&>*{` et `* *{`, la même image prend 103 caractères.
- La règle imbriquée doit venir en dernier. Placée avant la marge et la bordure (101 caractères aussi), elle perd la marge de body, et 32 100 pixels changent.
- Les -60px servent deux fois. Avec `margin:0` (98 caractères), body ne fait que 180px de large, p ne couvre plus qu'un seul côté de html, et 13 200 pixels changent.
- La troisième valeur de la marge intérieure règle la hauteur de p. Avec `25 60` (99 caractères), p fait 50px de haut, il agrandit html et body de 20px, et 10 800 pixels changent. Avec `15 60` (99 caractères aussi), p a la bonne hauteur, mais il est placé 10px trop haut, et 1 200 pixels changent.
- Le 60 est pour body. Avec `25 0 5` (100 caractères), p fait 360px de large, il coupe aussi les côtés de body, et 1 800 pixels changent.
- Sans la marge intérieure (85 caractères), p n'a pas de hauteur. Il n'y a pas d'encoches, et 1 800 pixels changent : 2 × 30 × 30. Sans la balise p (98 caractères), l'image est la même que sans la marge intérieure.
- `32q` fait un caractère de moins que `30px`, qui donne la même image en 102 caractères.
- Les marges, extérieures et intérieures, n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 113 caractères.
- `0-60` n'a pas besoin d'espace : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 102 caractères. C'est pareil avec un espace avant le `#` de la bordure.
- Le `P` majuscule de `<P>` n'économise rien. Majuscules et minuscules se valent dans un nom de balise, et `<p>` donne la même image en 101 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 111 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), le code officiel donne exactement la cible : aucun pixel ne diffère. Tout tient dans la fenêtre, la page ne défile donc pas.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité, extérieures et intérieures, sont ignorées, et 59 472 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, chacun perd 20px de haut, et 9 600 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
