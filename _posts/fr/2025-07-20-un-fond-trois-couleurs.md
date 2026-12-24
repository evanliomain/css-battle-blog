---
title: "Un fond, trois couleurs : une créature verte en 169 caractères"
ref: 2025-07-20
permalink: /fr/2025/07/20/un-fond-trois-couleurs/
description: "Comment body, deux p vides et deux images vides, tous colorés par une seule variable, dessinent la créature verte de la cible CSS Battle du 20 juillet 2025."
target: /assets/targets/2025-07-20.png
target_url: https://cssbattle.dev/play/ac2SNqo7qJxHBNMsyUA3
colors: ["#fade8b", "#48bf7d", "#ffffff"]
player: levito
chars: 169
score: 679.9
match: 100
code: |
  <p><p><img><img><style>*{background:var(--b,#FADE8B);*{--b:#48BF7D;margin:85 150;padding:20;border-radius:1in;*{margin:70-40-150;*{--b:#FFF;margin:-88-318 0 170;zoom:.37
---

La cible du 20 juillet montre une petite créature verte sur un fond jaune pâle : un dôme avec deux yeux blancs, posé sur deux bourrelets arrondis de la même largeur. Veit Lehmann dessine le dôme avec body, chaque bourrelet avec un p vide, et chaque œil avec une image vide. Le fond n'est écrit qu'une fois : une variable lui donne sa couleur selon le niveau. Une marge négative fait remonter le second p au-dessus du premier.

Les **Couleurs pédagogiques** permettent de distinguer les boîtes, et la **Vue large** montre où serait le second p s'il ne remontait pas.

{% include animations/2025-07-20.html lang=page.lang %}

## Le code, aéré

```css
<p>                               /* le bourrelet du bas */
<p><img><img>                     /* celui du haut, avec les deux yeux dedans */
<style>
* {                               /* html et tout ce qu'il contient */
  background: var(--b,#FADE8B);   /* jaune quand il n'y a pas de --b */
  * {                             /* body et tout ce qu'il contient */
    --b: #48BF7D;                 /* vert */
    margin: 85 150;               /* body : 100 × 130px */
    padding: 20;
    border-radius: 1in;           /* 96px, réduit selon la boîte */
    * {                           /* les deux p et ce qu'ils contiennent */
      margin: 70 -40 -150;        /* 140px de large, et le second p remonte */
      * {                         /* les deux img */
        --b: #FFF;                /* blanc */
        margin: -88 -318 0 170;
        zoom: .37                 /* pour le padding et les marges */
```

## Comment ça marche

### 1. Un niveau de plus à chaque `*`

Le navigateur ajoute html, head et body. Le second `<p>` ferme le premier, les deux p sont donc côte à côte dans body. Les deux img et la balise `<style>` se retrouvent dans le second p. head et style ne sont pas affichés.

Un `*` dans un autre `*` vise tout ce qui a au moins un parent. Chaque niveau d'imbrication laisse donc de côté les boîtes les plus extérieures :

| règle | boîtes concernées |
| --- | --- |
| `*` | html, body, p, img |
| `* *` | body, p, img |
| `* * *` | p, img |
| `* * * *` | img |

Quand deux de ces règles donnent la même propriété, la plus profonde gagne, car elle vient en dernier. Ce qu'elle ne change pas reste : les img gardent le padding et le rayon écrits pour body.

| | x | y | taille |
| --- | --- | --- | --- |
| body | 150 à 250 | 85 à 215 | 100 × 130px |
| premier p | 130 à 270 | 175 à 215 | 140 × 40px |
| second p | 130 à 270 | 135 à 175 | 140 × 40px |
| première img | 212,9 à 227,7 | 122,4 à 137,2 | 14,8 × 14,8px |
| seconde img | 172,9 à 187,7 | 122,4 à 137,2 | 14,8 × 14,8px |

### 2. Un fond, trois couleurs

`background:var(--b,#FADE8B)` veut dire : prends la couleur de `--b`, ou le jaune s'il n'y en a pas.

- html n'a pas de `--b`. Il prend le jaune, et son fond va à tout le canevas.
- body et les deux p ont `--b:#48BF7D`. Ils sont verts.
- Les deux img ont `--b:#FFF`. Elles sont blanches.

Une variable descend vers les enfants, elle ne remonte jamais vers le parent. Le vert de body n'atteint donc pas html.

### 3. body fait le dôme

150px de chaque côté laissent 400 − 2 × 150 = 100px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 85 = 130px.

`1in` fait 96px. Deux coins de 96px côte à côte demanderaient 192px, et body ne fait que 100px de large. Le navigateur réduit le rayon à 50px, et le haut de body est un demi-cercle. Le bas est arrondi aussi, mais le premier p le cache.

### 4. Deux p vides font les bourrelets

Le padding de body laisse 60px aux p. Leurs marges de -40px sur les côtés les élargissent à 60 + 2 × 40 = 140px, padding compris. Ils n'ont pas de hauteur à eux : leur padding fait 20 + 20 = 40px. Le rayon est réduit à 20px, chaque p est donc une pilule.

Le premier p commence 70px sous le padding de body : 85 + 20 + 70 = 175. Il finit à y = 215.

Le second p vient après lui dans le code, mais il est dessiné au-dessus. Deux marges qui se touchent n'en font qu'une, et quand l'une des deux est négative, elles s'additionnent : 70 − 150 = -80px. Le second p commence à 215 − 80 = 135 et finit à y = 175, là où le premier commence.

### 5. Deux images vides font les yeux

Une img sans source est vide ici : 0 × 0px, plus son padding. Sans le zoom, cela donne des disques de 40px de large, et le premier est à x = 320 et y = 67, en dehors du dôme.

Les images se suivent sur la même ligne. Avec ses marges, chacune prend 170 + 40 − 318 = -108px. Le total est négatif, la seconde image n'arrive donc pas à droite de la première, mais 108px à sa gauche.

`zoom:.37` multiplie tout cela par 0,37, marges comprises :

- les disques passent à 40 × 0,37 = 14,8px ;
- le premier commence 170 × 0,37 = 62,9px après le bord gauche du contenu de p, à x = 212,9 ;
- le second commence 108 × 0,37 = 39,96px à sa gauche ;
- la marge du haut devient -88 × 0,37 = -32,56px. Elle fait remonter les yeux au-dessus du bourrelet, sur le dôme.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| dôme | 150 à 250 | 85 à 135 | 100 × 50px |
| bourrelet du haut | 130 à 270 | 135 à 175 | 140 × 40px |
| bourrelet du bas | 130 à 270 | 175 à 215 | 140 × 40px |
| œil gauche | 173 à 188 | 122 à 137 | 15 × 15px |
| œil droit | 213 à 228 | 122 à 137 | 15 × 15px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite d'écrire `background` trois fois. Avec `background:#FADE8B`, `background:#48BF7D` et `background:#FFF`, la même image prend 174 caractères.
- Les règles sont imbriquées. Avec les quatre règles écrites côte à côte, `*{`, `* *{`, `p{` et `img{`, la même image prend 173 caractères.
- `zoom:.37` permet aux img de reprendre le padding de 20px. Avec `margin:-33-118 0 63;padding:7.4` et sans zoom, la même image prend 171 caractères.
- Sans le zoom (160 caractères), les disques gardent 40px de large, l'un sur le bord du dôme et l'autre en dehors. 3 019 pixels changent.
- Les -150px font toute la remontée. Avec `margin:70-40` (165 caractères), le second p commence à y = 285, body s'étire vers le bas pour le suivre, et 10 712 pixels changent.
- Les -318px séparent les yeux. Avec `margin:-88 0 0 170` (167 caractères), les deux img tombent au même endroit. Il ne reste que l'œil droit, et 243 pixels changent.
- Un seul rayon sert à toutes les boîtes. `1in` prend un caractère de moins que `50px`, qui donne la même image en 170 caractères. Sans rayon (151 caractères), tout est carré, et 2 188 pixels changent.
- Les deux `<p>` ne sont pas fermés. Avec `</p>` après le premier, la même image prend 173 caractères.
- Un signe moins suffit à séparer deux nombres. Avec des espaces dans `70 -40 -150` et `-88 -318`, la même image prend 172 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, ces espaces redeviennent nécessaires, et la même image prend 190 caractères.
- Rien n'est fermé à la fin. Avec `}}}}</style>` en plus, la même image prend 181 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées à beaucoup d'endroits. Pour comparer, je donne à chaque pixel la plus proche des trois couleurs. Dans mon Chrome (version 159 au moment d'écrire), 116 pixels diffèrent alors de la cible : 88 le long des bords des formes vertes et 28 autour des yeux. Ils sont tous à moins de 0,7px d'un bord.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, il ne reste qu'une bande verte en haut, et 21 509 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, le second p devient plus haut, et 3 211 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
