---
title: "50px à droite, 50px plus haut, deux fois : trois L violets en 108 caractères"
ref: 2025-03-01
permalink: /fr/2025/03/01/50px-a-droite-50px-plus-haut-deux-fois/
description: "Comment trois boîtes vides, html, body et p, partagent une seule ombre et dessinent les trois L violets de la cible CSS Battle du 1er mars 2025."
target: /assets/targets/2025-03-01.png
target_url: https://cssbattle.dev/play/3cjONxWcsCd7qXH8C6Cx
colors: ["#4b4d88", "#5aed9c"]
player: velmurugan
chars: 108
score: 742.9
match: 100
code: |
  <p><style>*{margin:130 50%40%140;padding:40;box-shadow:-32q 32q#4B4D88;background:#5AED9C;*{margin:-90 10 10
---

La cible du 1er mars montre trois L violets identiques sur un fond vert menthe. Ils sont placés en escalier sur une diagonale, du bas à gauche vers le haut à droite. Velmurugan Sivaprakasam utilise trois boîtes vides, html, body et p, et leur donne à toutes la même ombre violette. L'ombre est décalée et n'est pas dessinée sous sa boîte : il en reste un L. Chaque boîte est 50px plus à droite que la précédente, et 50px plus haut.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes et leurs ombres.

{% include animations/2025-03-01.html lang=page.lang %}

## Le code, aéré

```css
<p>                                  /* html > body > p : trois boîtes */
<style>
* {                                  /* tous les éléments */
  margin: 130 50% 40% 140;           /* html commence en (140 ; 130) */
  padding: 40;                       /* 80 × 80px, sans rien dedans */
  box-shadow: -32q 32q #4B4D88;      /* 30,24px vers la gauche et le bas */
  background: #5AED9C;               /* le canevas */
  * {                                /* ce qui est dans html : body et p */
    margin: -90 10 10                /* 50px à droite, 50px plus haut */
```

## Comment ça marche

### 1. Trois boîtes

Le navigateur ajoute html, head et body, et range la balise style dans le p. head et style ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre : html, body et p.

Le premier `*` les vise toutes. Le second est imbriqué, il ne vise donc qu'un élément placé dans un autre : body et p, mais pas html. Les deux règles ont le même poids et l'imbriquée vient en dernier, ce sont donc ses marges qui gagnent.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 140 à 220 | 130 à 210 | 80 × 80px |
| body | 190 à 270 | 80 à 160 | 80 × 80px |
| p | 240 à 320 | 30 à 110 | 80 × 80px |

### 2. html : rien que du padding

Dans une marge, les pourcentages se calculent toujours sur la largeur, même en haut et en bas. Ici, `50%` fait 200px à droite, et `40%` fait 160px en bas.

- En largeur, il reste 400 − 140 − 200 = 60px. C'est moins que les deux paddings de 40px.
- En hauteur, la page n'a pas de doctype, elle est donc en mode quirks, où html remplit la hauteur de la fenêtre. Il reste 300 − 130 − 160 = 10px, encore moins que les paddings.

Le contenu ne peut pas descendre sous 0, et le padding ne rétrécit pas. La boîte fait donc 40 + 0 + 40 = 80px de côté, à partir de (140 ; 130).

### 3. L'ombre fait le L

L'ombre a la taille de la boîte : 80 × 80px. `-32q 32q` la décale vers la gauche et vers le bas. Un `q` est un quart de millimètre, 32q font donc 30,24px.

Une ombre n'est jamais dessinée sous sa propre boîte, même quand la boîte est transparente. J'ai vérifié : avec un fond transparent sur body et p, aucun pixel ne change. Il reste une bande à gauche et une bande en bas, de 30,24px d'épaisseur. Ensemble, elles font un L.

C'est important pour html. Son fond va à tout le canevas, pas à sa boîte. L'ombre est quand même coupée le long des bords de la boîte.

### 4. 50px à droite, 50px plus haut

body part du contenu de html. C'est 40px à l'intérieur de la boîte, au point (180 ; 170). Ses marges le décalent ensuite :

- 40 + 10 = 50px vers la droite ;
- 40 − 90 = -50px, donc 50px vers le haut.

p a les mêmes marges, et body a le même padding. p fait donc le même déplacement, à partir de body. Les paddings séparent les marges : elles ne fusionnent pas.

### 5. La marge du bas retient body

En mode quirks, body remplit aussi la hauteur de html, moins ses propres marges. Le contenu de html fait 0px de haut. Les -90px du haut donnent 90px à body, et les 10px du bas en retirent 10 : 0 + 90 − 10 = 80px. C'est exactement la place des deux paddings, la boîte garde donc ses 80px de haut.

Avec `margin:-90 10`, la marge du bas fait -90px aussi. body fait alors 0 + 90 + 90 = 180px de haut, et son ombre aussi.

### 6. Ce qui passe sur quoi

body est peint après html, et p après body. Le L de body passe sur la boîte de html, et celui de p sur la boîte de body. Aucune boîte ne couvre un L, et les trois L ne se touchent pas.

Sur la cible, je mesure :

| | x | y | épaisseur |
| --- | --- | --- | --- |
| L du bas | 110 à 190 | 160 à 240 | 30px |
| L du milieu | 160 à 240 | 110 à 190 | 30px |
| L du haut | 210 à 290 | 60 à 140 | 30px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'ombre est écrite une fois pour trois boîtes. Le p coûte 3 caractères. Sans lui (105 caractères), le L du haut disparaît et 4 061 pixels changent.
- Le `*{` imbriqué remplace `}* *{`, qui donne la même image en 110 caractères. Sans cette seconde règle (89 caractères), body et p prennent les marges de html, et 11 532 pixels changent.
- `32q` prend un caractère de moins que `30px`. Avec `-30px 30px`, le code prend 110 caractères. 663 pixels changent, tous sur les bords extérieurs des L. Avec `31q` (108 caractères), l'ombre se décale de 29,29px et 1 314 pixels changent.
- Les deux pourcentages n'ont pas besoin d'un espace après eux. Avec `margin:130 200 160 140`, la même image prend 110 caractères.
- La marge de droite garde html étroit. Avec `margin:130 140` (102 caractères), html fait 120px de large, son L s'allonge, et 1 271 pixels changent.
- La troisième valeur de `margin:-90 10 10` coûte 3 caractères. Sans elle (105 caractères), body fait 180px de haut et 5 361 pixels changent.
- Le fond reste dans la règle commune, même si seul html en a besoin. Avec `&{background:#5AED9C}` dans une règle à part, la même image prend 110 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 120 caractères.
- Pas d'espace avant le `#` de l'ombre. Avec un espace, la même image prend 109 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 118 caractères.

## Si vous l'essayez chez vous

Les couleurs du fichier de la cible sont un peu bruitées : 5 072 pixels ne sont ni exactement le vert, ni exactement le violet, tous à 6px au plus des bords des L. Dans mon Chrome (version 159 au moment d'écrire), 5 282 pixels du code officiel diffèrent de la cible.

Le bruit n'est pas la seule raison : 32q font 0,24px de plus que 30px. Chaque L va 0,24px trop loin à gauche et en bas, ce qui donne une ligne pâle le long du bord extérieur. Il s'arrête aussi 0,24px trop tôt en haut et à droite. Avec `30px` à la place de `32q`, les bords tombent sur des pixels entiers, et seuls les 5 072 pixels bruités diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 18 473 pixels changent. Avec un doctype et des `px`, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
