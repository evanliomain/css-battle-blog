---
title: "Plus le titre est grand, plus la barre est courte : une fenêtre d'application en 206 caractères"
ref: 2025-12-17
permalink: /fr/2025/12/17/plus-le-titre-est-grand-plus-la-barre-est-courte/
description: "Comment trois images vides, trois titres vides et une variable CSS dessinent les pastilles et les barres de la cible CSS Battle du 17 décembre 2025."
target: /assets/targets/2025-12-17.png
target_url: https://cssbattle.dev/play/PD1RVCBVhUGKYXTqJOpR
colors: ["#45b45b", "#194247", "#fabc0d", "#e3473c"]
player: levito
chars: 206
score: 656.15
match: 100
code: |
  <img><img y><img><h1 y><h2><h4><style>*{padding:10;background:var(--b,#45B45B)}&>*{&,img{margin:0 10 4%0;border-radius:5vw}margin:50 60;background:#194247}[y]{--b:#FABC0D;+*{--b:#E3473C;~*{margin:10 0 0 5em
---

La cible du 17 décembre montre une fenêtre d'application sombre aux coins arrondis, sur un fond vert. En haut à gauche, trois pastilles : verte, jaune et rouge. En dessous, trois barres, jaune, rouge et verte, s'arrêtent au même endroit à droite, et chacune est plus longue que celle du dessus. Veit Lehmann dessine les pastilles avec trois images vides et les barres avec trois titres vides. Les trois titres ont la même marge gauche, `5em`, mais pas la même taille de police : chaque barre a donc sa propre longueur.

Les **Couleurs pédagogiques** permettent de distinguer la fenêtre, les images et les titres.

{% include animations/2025-12-17.html lang=page.lang %}

## Le code, aéré

```css
<img><img y><img>               /* les trois pastilles */
<h1 y><h2><h4>                  /* les trois barres */
<style>
* {
  padding: 10;                  /* 10 + 0 + 10 = 20px */
  background: var(--b,#45B45B)  /* vert, sauf si --b existe */
}
& > * {                         /* body */
  &, img {                      /* body et les images */
    margin: 0 10 4%0;           /* 10px à droite, 9,6px en dessous */
    border-radius: 5vw          /* 20px */
  }
  margin: 50 60;                /* body seul : remplace la marge du dessus */
  background: #194247
}
[y] {                           /* deuxième image, h1 */
  --b: #FABC0D;
  + * {                         /* troisième image, h2 */
    --b: #E3473C;
    ~ * {                       /* h1, h2, h4 */
      margin: 10 0 0 5em        /* 1em = 32px, 24px, 16px */
```

## Comment ça marche

### 1. Six éléments vides, tous frères

Le navigateur ajoute html, head et body. Les trois images et les trois titres sont tous des enfants de body. Aucun titre n'est fermé, mais le début d'un nouveau titre ferme le précédent : h1, h2 et h4 sont donc frères. La balise `<style>` se retrouve dans h4, et elle n'est pas affichée.

Les images n'ont pas de fichier et les titres n'ont pas de texte. Dans mon Chrome, leur contenu fait 0px de haut. `padding:10` ajoute 10px de chaque côté, chacun fait donc 20px de haut. Les images font aussi 20px de large. Les titres sont des blocs : ils prennent la largeur disponible.

### 2. body fait la fenêtre

En dehors de toute autre règle, `&` vise html, donc `&>*` vise ses enfants : head, qui n'est pas affiché, et body.

html a un padding de 10px, comme tout le reste. body y ajoute une marge de `50 60`. La fenêtre commence à x = 10 + 60 = 70 et à y = 10 + 50 = 60. Sa largeur est de 400 − 2 × 70 = 260px. La page n'a pas de doctype, elle est donc en mode quirks, où body remplit la hauteur restante : 300 − 2 × 60 = 180px.

### 3. Les pastilles partagent une règle avec la fenêtre

`&,img` vise body et les images qu'il contient. Tous reçoivent `border-radius:5vw`, soit 5 % des 400px du canevas : 20px. C'est le rayon des coins de la fenêtre. Une image ne fait que 20px de large, il n'y a donc pas la place pour deux rayons de 20px. Le navigateur les réduit à 10px, et l'image devient un disque.

La règle donne aussi une marge à tous, mais `margin:50 60` vient après, avec la même spécificité : c'est elle qui gagne sur body. Les images gardent la leur : 10px à droite, entre les pastilles, et 4 % en dessous. Dans une marge, un pourcentage est une part de la largeur du parent. Ici, c'est l'intérieur de body, 240px, et 4 % donnent 9,6px.

### 4. Même marge, trois longueurs

`[y]+*~*` vise les frères qui suivent la troisième image : h1, h2 et h4. Ils reçoivent tous `margin:10 0 0 5em`.

Dans une marge, 1em est la taille de police de l'élément lui-même. Le navigateur en donne une différente à chaque titre, et peu importe qu'il n'y ait pas de texte. Toutes les barres s'arrêtent à x = 320, 10px avant le bord de la fenêtre. Seul leur début change :

| | taille de police | marge gauche | x | largeur |
| --- | --- | --- | --- | --- |
| h1 | 32px | 160px | 240 à 320 | 80px |
| h2 | 24px | 120px | 200 à 320 | 120px |
| h4 | 16px | 80px | 160 à 320 | 160px |

Plus le titre est grand, plus la barre est courte.

Les pastilles s'arrêtent à y = 90. Viennent ensuite les 9,6px sous les images et les 10px au-dessus de h1 : la première barre commence donc à y = 109,6. Chrome la peint à 110. Les barres suivantes arrivent 30px et 60px plus bas : 20px de barre et 10px de marge à chaque fois.

### 5. Un seul fond, quatre couleurs

Chaque élément a le fond `var(--b,#45B45B)` : la valeur de `--b`, ou du vert si `--b` n'existe pas.

- html, la première image et h4 n'ont pas de `--b`. Ils sont verts, et le fond de html couvre tout le canevas.
- `[y]` vise la deuxième image et h1 : jaune.
- `[y]+*` vise l'élément qui suit chacun d'eux, la troisième image et h2 : rouge.
- body a son propre fond, le `#194247` sombre.

Une variable se transmet aux enfants, pas aux frères. C'est pour cela que h4, juste après le h2 rouge, redevient vert.

Sur la cible, je mesure :

| | x | y | couleur |
| --- | --- | --- | --- |
| fenêtre | 70 à 330 | 60 à 240 | `#194247` |
| pastilles | 80 à 100, 110 à 130, 140 à 160 | 70 à 90 | verte, jaune, rouge |
| première barre | 240 à 320 | 110 à 130 | `#fabc0d` |
| deuxième barre | 200 à 320 | 140 à 160 | `#e3473c` |
| troisième barre | 160 à 320 | 170 à 190 | `#45b45b` |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les trois longueurs ne coûtent qu'une déclaration. Avec trois `h1` à la place de `h1`, `h2` et `h4` (206 caractères aussi), toutes les barres font 80px de large, et 2 400 pixels changent.
- `--b` est plus court à écrire que `background`, et il est défini deux fois. Avec `background` dans chaque règle et sans variable, la même image prend 211 caractères.
- L'attribut `y` sert deux fois, et la règle qui le suit aussi. Un seul sélecteur colore une pastille et une barre.
- `~*` est à l'intérieur de `+*` : il part donc de la troisième image et ne vise que les titres. Placé un niveau plus haut, dans `[y]` (206 caractères aussi), il vise aussi la troisième image, qui passe de x = 140 à x = 220, et 672 pixels changent.
- Avec `h1,h2,h4{` à la place du `~*{` imbriqué, la même image prend 213 caractères.
- `<p>` prend un caractère de moins que `<h4>` et a la même taille de police, 16px. Mais un `<p>` ne ferme pas h2 : il se retrouve dedans, il hérite du rouge, et 8 960 pixels changent.
- `4%0` se passe d'espace. Avec `10 0`, la même image prend 207 caractères.
- `5vw` prend un caractère de moins que `20px`, qui donne la même image en 207 caractères. L'unité est nécessaire : le mode quirks n'accepte pas `border-radius:10`. Plus rien n'est arrondi, et 820 pixels changent.
- `&,img` est à l'intérieur de `&>*`. Avec deux règles côte à côte, `&>*,img{` et `&>*{`, la même image prend 208 caractères.
- `margin:50 60` doit venir après cette règle imbriquée. Avec les deux déclarations de body écrites en premier (207 caractères), body prend la marge des images, et 68 602 pixels changent.
- Il n'y a pas d'espace entre les images. Un espace est du texte, et il prend de la place : avec un espace après chacune des deux premières images (208 caractères), les pastilles s'écartent, les barres descendent, et 3 472 pixels changent.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 216 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 217 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 353 pixels diffèrent de la cible. Ils sont tous sur les bords des quatre coins arrondis et des trois pastilles, à moins de 1px de la courbe. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 49 914 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il ne fait que 143,6px de haut, les barres sont 4px plus bas, et 12 310 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
