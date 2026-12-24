---
title: "Le titre a une bordure plus épaisse : un lit en 134 caractères"
ref: 2025-09-23
permalink: /fr/2025/09/23/le-titre-a-une-bordure-plus-epaisse/
description: "Comment une seule bordure ouverte en bas, sur html, body et un h2 vide, dessine le lit de la cible CSS Battle du 23 septembre 2025."
target: /assets/targets/2025-09-23.png
target_url: https://cssbattle.dev/play/xmaTBk6K7VFRqdAH2lgu
colors: ["#f8fddd", "#9f6766", "#8ab8b6"]
player: emohdaziz
chars: 134
score: 711.53
match: 100
code: |
  <h2><stYle>*{color:9F6766;border:2.8ex solid;border-bottom:0;margin:5%60;*{margin:40 30 20;background:#ce02;*{color:8AB8B6;scale:3.5 5
---

La cible du 23 septembre ressemble à un lit vu de face. Sur un fond crème, il y a un grand rectangle bleu-gris, un arceau brun rouge au-dessus et quatre petits pieds en dessous. Mohamed Ali écrit une seule bordure, ouverte en bas, pour trois boîtes emboîtées. Sur html et body, elle fait l'arceau et les pieds. Sur un h2 vide, la bordure est plus épaisse : elle remplit toute la boîte, et `scale` transforme cette boîte en grand rectangle.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2025-09-23.html lang=page.lang %}

## Le code, aéré

```css
<h2>                      /* body > h2, vide, avec une police plus grande */
<stYle>
* {                       /* html, body et h2 */
  color: 9F6766;          /* aussi la couleur de la bordure */
  border: 2.8ex solid;    /* 20px sur html et body, 30px sur h2 */
  border-bottom: 0;       /* ouverte en bas */
  margin: 5%60;           /* html : 20px et 60px */
  * {                     /* body et h2 */
    margin: 40 30 20;     /* haut, côtés, bas */
    background: #ce02;    /* un jaune-vert translucide : le crème */
    * {                   /* h2 seulement */
      color: 8AB8B6;      /* une bordure bleu-gris */
      scale: 3.5 5        /* 80 × 30px devient 280 × 150px */
```

## Comment ça marche

### 1. Trois boîtes, une règle de plus à chaque niveau

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans h2. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et h2.

Les trois `*` sont imbriqués :

- le premier vise tout ;
- le deuxième vise ce qui est dans un autre élément : body et h2, mais pas html ;
- le troisième est un niveau plus bas : il ne reste que h2.

Les trois boîtes ont la même bordure. Elle n'a pas de couleur à elle, elle prend donc le `color` de sa boîte : brun sur html et body, bleu-gris sur h2.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 60 à 340 | 20 à 280 | 280 × 260px |
| body | 110 à 290 | 80 à 260 | 180 × 180px |
| h2, avant `scale` | 160 à 240 | 140 à 170 | 80 × 30px |
| h2, après `scale` | 60 à 340 | 80 à 230 | 280 × 150px |

### 2. html et body font deux arceaux

`5%60`, ce sont deux valeurs, `5%` et `60`. Une marge en pourcentage se calcule sur la largeur, même en haut et en bas : 5 % de 400 font 20px. Sur les côtés, 400 − 2 × 60 = 280px.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 20 = 260px. body fait pareil dans html. La bordure du haut de html prend 20px, il reste donc 240px, et 240 − 40 − 20 = 180px.

`border-bottom:0` retire la bordure du bas. Chaque boîte est un arceau : une barre en haut et deux côtés qui descendent jusqu'au bas de la boîte. Les côtés de html s'arrêtent à y = 280, ceux de body à y = 260.

### 3. Le même 2.8ex, 20px puis 30px

`ex` est la hauteur d'un petit x dans la police de la boîte. html et body ont la police de la page, en 16px. Le navigateur donne à h2 une police 1,5 fois plus grande, en 24px, et en gras. Dans mon Chrome :

| | 1ex | 2.8ex | bordure |
| --- | --- | --- | --- |
| html, body | 7,17px | 20,1px | 20px |
| h2 | 11,05px | 30,9px | 30px |

L'épaisseur d'une bordure est arrondie au pixel entier inférieur.

### 4. h2 n'est que bordure

h2 a les marges de body : 30px sur les côtés, 40px en haut. body a 180 − 2 × 20 = 140px à l'intérieur, h2 fait donc 140 − 2 × 30 = 80px de large. Ses deux bordures de côté prennent 60px, et il reste 20px entre les deux. Mais h2 est vide : son contenu n'a pas de hauteur. La boîte a la hauteur de sa bordure du haut, 30px.

Là où deux bordures se rejoignent, le coin est coupé en diagonale. Ici, la bordure du haut est un trapèze, et chaque bordure de côté est un triangle. Ensemble, elles remplissent les 80 × 30px, sans trou.

`scale:3.5 5` multiplie la largeur par 3,5 et la hauteur par 5. Le centre reste en (200 ; 155). Le résultat fait 280 × 150px, exactement la largeur de html.

### 5. Les pieds sont ce qui dépasse

h2 vient en dernier, il est donc peint par-dessus les deux arceaux. Il couvre tout de y = 80 à y = 230, entre x = 60 et x = 340. Toute la barre du haut de body est dessous.

Sous y = 230, on ne voit que le bout des quatre côtés :

- sur html, 280 − 230 = 50px, à x = 60 et x = 320 ;
- sur body, 260 − 230 = 30px, à x = 110 et x = 270.

Chaque pied fait 20px de large. Au-dessus de y = 80, il reste le haut de html : l'arceau.

### 6. Une couleur translucide pour le crème

`#ce02` est la forme courte de `#ccee0022` : un jaune-vert avec un alpha de 34 ÷ 255, soit 13 %. Le fond de body va à tout le canevas, car html n'en a pas. Sur le blanc de la page, il donne un crème, `#f8fddd` dans mon rendu.

Il n'est pas peint une deuxième fois dans body : le crème est le même dedans et dehors. h2 a aussi ce fond, mais sa bordure le cache en entier. Avec `background:0` sur h2, aucun pixel ne change.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La bordure est écrite une seule fois pour les trois boîtes. Seule sa couleur change sur h2, avec `color`. Avec les couleurs dans les bordures, `2.8ex solid#9F6766` puis `border-color:#8AB8B6`, la même image prend 136 caractères.
- Les deux couleurs de `color` se passent de leur `#` : le mode quirks l'accepte. Avec les deux `#`, la même image prend 136 caractères.
- `<h2>` prend un caractère de plus que `<p>`, mais sa police rend la bordure plus épaisse. Avec `<p>` (133 caractères), le rectangle ne fait que 100px de haut, et 14 000 pixels changent.
- `2.8ex` prend un caractère de plus que `20px`. Avec `20px` (133 caractères), h2 a aussi une bordure de 20px, et les mêmes 14 000 pixels changent.
- `3ex` économise deux caractères (132), mais donne des bordures de 21px et de 33px. 6 592 pixels changent.
- `border-bottom:0` ouvre les arceaux. Sans lui (118 caractères), h2 fait 60px de haut, donc 300px après `scale`, et 36 400 pixels changent.
- `border:2.8ex solid;border-bottom:0` est plus court qu'une liste d'épaisseurs. Avec `border:solid;border-width:2.8ex 2.8ex 0`, la même image prend 139 caractères.
- `5%60` se passe d'espace après le `%`. Avec `20 60`, la même image prend 135 caractères.
- La troisième valeur de `margin:40 30 20` fixe la longueur des pieds intérieurs. Avec `40 30` (131 caractères), body s'arrête à y = 240, ces pieds font 10px de haut au lieu de 30px, et 800 pixels changent.
- `scale` prend deux valeurs. Avec `scale:5` (130 caractères), le rectangle fait 400px de large, toute la largeur du canevas, et 18 000 pixels changent.
- `#ce02` prend deux caractères de moins que le crème lui-même. Avec `#F8FDDD`, la même image prend 136 caractères.
- Le fond attend le deuxième niveau. Placé dans la première règle, avant `color` (134 caractères aussi), celui de html va au canevas, et body le peint une deuxième fois. Le crème devient plus foncé entre les deux pieds intérieurs, `#f2fbbf`, et 4 200 pixels changent.
- Les règles sont imbriquées. Avec les trois règles côte à côte, `*{`, `* *{` et `* * *{`, la même image prend 140 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 142 caractères.
- Les noms de balises ne tiennent pas compte des majuscules. Avec `<style>` à la place de `<stYle>`, l'image et la longueur sont les mêmes.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 145 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), chaque bord tombe sur le même pixel que sur la cible. Le bleu-gris et le brun sont identiques. Seul le crème est un peu différent : `#f8fddd` dans mon rendu, `#f7fcdc` sur la cible, soit un niveau sur 255 pour chaque canal. Avec `#F7FCDC` à la place de `#ce02`, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les couleurs sans `#` et les marges sans unité sont ignorées, et 86 560 pixels changent. Ajouter `#` et `px` ne suffit pas : html ne remplit plus la hauteur de la fenêtre, les quatre pieds disparaissent, et 3 200 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
