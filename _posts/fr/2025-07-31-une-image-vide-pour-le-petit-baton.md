---
title: "Une image vide pour le petit bâton : un grand 4 en 134 caractères"
ref: 2025-07-31
permalink: /fr/2025/07/31/une-image-vide-pour-le-petit-baton/
description: "Comment html, body et une image vide, tous réduits à leurs bordures, dessinent le grand 4 jaune de la cible CSS Battle du 31 juillet 2025."
target: /assets/targets/2025-07-31.png
target_url: https://cssbattle.dev/play/s5JJeOyW26MkBy88YSn9
colors: ["#23384c", "#f0cd48"]
player: jrojko
chars: 134
score: 711.53
match: 100
code: |
  <img><style>*{margin:125 110;background:#23384C;border:solid 27q#F0CD48;*{margin:-130 105;border-radius:1in;*{margin:-25-155;height:99
---

La cible du 31 juillet montre un grand 4 jaune sur un fond bleu nuit. Il a un petit bâton à gauche, un grand à droite, et une barre entre les deux. Le haut du bâton de gauche est rond, comme les deux bouts de celui de droite. Juraj Rojko donne la même bordure épaisse à html, à body et à une image vide. Il ne reste de place à l'intérieur d'aucune des trois boîtes : chacune se réduit à sa bordure, et chacune dessine un trait du 4.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2025-07-31.html lang=page.lang %}

## Le code, aéré

```css
<img>                         /* body > img, sans rien à afficher */
<style>
* {                           /* html, body et img */
  margin: 125 110;            /* html : 180 × 50px */
  background: #23384C;
  border: solid 27q#F0CD48;   /* 25px dans mon Chrome */
  * {                         /* body et img */
    margin: -130 105;         /* body : 50 × 260px */
    border-radius: 1in;       /* réduit à 25px */
    * {                       /* img */
      margin: -25-155;        /* 25px vers le haut, 155px vers la gauche */
      height: 99              /* 149px avec les bordures */
```

## Comment ça marche

### 1. Trois règles imbriquées pour trois boîtes imbriquées

Le navigateur ajoute html et body autour de img. La balise `<style>` se retrouve aussi dans body, mais elle n'est pas affichée. Il reste trois boîtes, l'une dans l'autre : html, body et img.

Chaque `*` placé dans un autre descend d'au moins un niveau :

- la première règle vise html, body et img ;
- la deuxième vise body et img ;
- la troisième vise img.

Le fond et la bordure sont écrits une seule fois, pour tout le monde. body et img partagent les coins arrondis. Pour les marges, chaque règle remplace la précédente.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 110 à 290 | 125 à 175 | 180 × 50px |
| body | 240 à 290 | 20 à 280 | 50 × 260px |
| img | 110 à 160 | 20 à 169 | 50 × 149px |

### 2. Une bordure de 27q fait 25px

Un `q` est un quart de millimètre, soit 0,945px. `27q` fait 25,51px. Chrome arrondit une bordure au pixel entier inférieur, et je mesure 25px. Deux bordures côte à côte font 50px, l'épaisseur de tous les traits du 4.

### 3. html fait la barre

Sur les côtés, il reste 400 − 2 × 110 = 180px. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 125 = 50px.

La bordure du haut et celle du bas prennent tout. L'intérieur de html fait 130px de large et 0px de haut. Les deux bordures se touchent, et la barre est pleine.

### 4. body fait le grand bâton

L'intérieur de html commence à x = 135. Avec une marge de 105px, body commence à x = 135 + 105 = 240. L'intérieur de html ne fait que 130px de large, moins que les deux marges réunies. L'intérieur de body ne peut pas descendre sous 0, il ne reste donc que ses bordures gauche et droite : 50px.

En mode quirks, body remplit aussi la hauteur de html, moins ses propres marges. Elles sont négatives, elles s'ajoutent donc : 0 + 2 × 130 = 260px. À partir de y = 150, body monte jusqu'à 20 et descend jusqu'à 280.

### 5. L'arrondi s'arrête à 25px

`1in` fait 96px. Deux arrondis de 96px ne tiennent pas sur un côté de 50px, le navigateur les réduit donc à 25px chacun. Le haut et le bas de body deviennent des demi-disques. html ne reçoit pas cet arrondi : la barre garde ses coins carrés.

### 6. img fait le petit bâton

Un `<img>` sans `src` n'a rien à afficher. Dans mon Chrome, son intérieur fait 0px de large, et il ne reste que ses bordures : 50px de large, comme body.

Sans marge, img commencerait à l'intérieur des bordures de body, à x = 265 et y = 45. `margin:-25-155` la remonte de 25px et la décale de 155px vers la gauche, jusqu'à x = 110 et y = 20. C'est le bord gauche de la barre, et le haut du bâton de droite.

La hauteur fait 25 + 99 + 25 = 149px. img s'arrête à y = 169, dans la barre, qui descend jusqu'à 175. Son bout rond du bas est posé sur la barre, dans le même jaune, il ne se voit donc pas. Le coin carré en bas à gauche du 4 est celui de html.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| bâton de gauche, au-dessus de la barre | 110 à 160 | 20 à 125 | 50 × 105px |
| barre | 110 à 290 | 125 à 175 | 180 × 50px |
| bâton de droite | 240 à 290 | 20 à 280 | 50 × 260px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel. Les nombres de pixels ne comptent pas les écarts d'un seul niveau sur 255.

- Les règles sont imbriquées. Écrites côte à côte, avec `*{`, `* *{` et `* * *{`, la même image prend 140 caractères.
- Le fond est dans la règle commune. Avec un `&{background:#23384C}` pour html seul, la même image prend 136 caractères.
- `<img>` prend deux caractères de plus que `<p>`, mais ne s'étire pas. Avec `<p>` (132 caractères), la boîte remplit l'espace ouvert par ses marges négatives : elle fait 310px de large, et 17 957 pixels changent. En corrigeant cela avec `margin:-25 105 0-155`, la même image prend 138 caractères.
- Sans `<img>` et sans sa règle, le code prend 102 caractères. 5 016 pixels changent : le bâton de gauche, au-dessus de la barre.
- `27q` prend un caractère de moins que `25px`, qui donne la même image en 135 caractères. Avec `26q`, la bordure fait 24px et 1 995 pixels changent. Avec `28q`, elle fait 26px et 2 182 pixels changent.
- `1in` prend un caractère de moins que `25px`, qui donne la même image en 135 caractères. Avec `24px`, les bouts ne sont plus tout à fait des demi-disques, et 310 pixels changent.
- L'arrondi est dans la deuxième règle. Dans la première (134 caractères aussi), la barre s'arrondit également : le coin en bas à gauche du 4 disparaît, et 163 pixels changent.
- Pas d'espace dans `-25-155` : le signe moins suffit. Avec un espace, la même image prend 135 caractères.
- Le bout du bas de img doit seulement rester dans la barre, sa hauteur peut donc tenir en deux chiffres. Avec `height:80`, aucun pixel ne change de plus d'un niveau. Avec `height:106`, le bout rond dépasse sous la barre, et 14 pixels changent.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 149 caractères. Il faut aussi remettre l'espace : Chrome refuse `-25px-155px`.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 135 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 145 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 244 pixels diffèrent de la cible de plus d'un niveau sur 255. Ils sont tous sur les trois bouts ronds, à moins de 1px de la courbe. Les bords rectilignes sont identiques. Le bleu de l'image cible est `#23384b`, à un niveau de celui du code.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées, et 48 800 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur et s'arrête à y = 173, et il manque les 5 016 pixels du bâton de droite sous la barre. Le juge de CSS Battle donne 100 % au code officiel.
