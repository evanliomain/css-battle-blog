---
title: "La marge au-dessus des fentes arrondit le dôme : une méduse en 125 caractères"
ref: 2024-11-01
permalink: /fr/2024/11/01/la-marge-au-dessus-des-fentes-arrondit-le-dome/
description: "Comment une même bordure double sur html et body, et la marge du haut d'un body vide, dessinent le dôme et les quatre fentes de la cible CSS Battle du 1er novembre 2024."
target: /assets/targets/2024-11-01.png
target_url: https://cssbattle.dev/play/qDnn5lLE6fVaXW37g0Tc
colors: ["#e38f66", "#515697"]
player: selenit
chars: 125
score: 721.52
match: 100
code: |
  <style>&{border-radius:9in}*{background:#E38F66;border:double 3in#515697;margin:-276-268;*{border-width:0 108;margin:60%36-20
---

La cible du 1er novembre montre un grand dôme orange sur un fond bleu-violet. Il descend jusqu'en bas du canevas, où quatre fentes sont découpées. On dirait une méduse. Ilya Streltsyn donne la même bordure double à html et à body. Celle de html fait le tour du dôme, celle de body fait les fentes. La marge du haut de body met les fentes à leur place, et elle a un deuxième rôle : elle rend html plus haut, et le dôme en a besoin pour être rond.

La **Vue large** montre html en entier, bien plus grand que le canevas, et les **Couleurs pédagogiques** permettent de distinguer les deux bordures.

{% include animations/2024-11-01.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html */
  border-radius: 9in            /* 864px, réduits à 468px */
}
* {                             /* html et body */
  background: #E38F66;          /* va à tout le canevas */
  border: double 3in#515697;    /* 288px : une ligne, un vide, une ligne */
  margin: -276-268;             /* html dépasse du canevas */
  * {                           /* body seulement */
    border-width: 0 108;        /* seulement les côtés, 108px */
    margin: 60%36-20            /* 216px, 36px, -20px */
```

## Comment ça marche

### 1. Deux boîtes, une bordure

Il n'y a qu'une balise `<style>`. Le navigateur ajoute html, head et body, et head n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur.

- `&`, en dehors de toute autre règle, vise html.
- `*` vise les deux boîtes. Elles ont le même fond, la même bordure et les mêmes marges.
- Le `*` imbriqué vise ce qui est dans un autre élément : body, mais pas html. Il donne à body ses propres épaisseurs de bordure et ses propres marges.

Le fond de html va à tout le canevas, qui est donc orange. Tout le bleu-violet vient des bordures.

`3in` fait 3 × 96 = 288px. `double` partage une bordure en trois : une ligne, un vide, une ligne. Ici, chaque partie fait 96px d'épaisseur.

### 2. html est bien plus grand que le canevas

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est en pixels. Les marges négatives rendent html plus grand que la fenêtre : 400 + 2 × 268 = 936px de large.

Sur les côtés et en haut, la bordure est un peu plus épaisse que ce qui dépasse :

- à gauche, elle va de x = -268 à x = 20, et le canevas en montre les 20 derniers pixels ;
- en haut, elle va de y = -276 à y = 12, et le canevas en montre les 12 derniers.

L'intérieur de html commence là : 360px de large, avec le haut à y = 12. C'est le dôme. Ce que le canevas montre autour, c'est la ligne intérieure. Le vide et la ligne extérieure sont plus loin.

### 3. Un rayon qui dépend de la boîte

`9in` fait 864px, c'est trop pour cette boîte. Le navigateur réduit alors le rayon à la moitié du plus petit côté. Le rayon intérieur est ce qui reste une fois la bordure enlevée.

Pour avoir les 180px du dôme, le rayon extérieur doit faire 180 + 288 = 468px. C'est la moitié de 936px, la largeur de html. La largeur donne donc le bon rayon, à condition que html soit au moins aussi haut que large.

Avec les marges seules, ce n'est pas le cas : 300 + 2 × 276 = 852px. Le rayon serait de 426px, et de 138px à l'intérieur. Le dôme serait trop plat.

### 4. La marge de body rend html plus haut

Une marge en `%` est une part de la largeur du parent, même en haut. Pour body, c'est 60 % de 360 = 216px. body commence à y = 12 + 216 = 228, et c'est là que commencent les fentes.

Mais body est vide. Dans mon Chrome, sa marge du haut s'ajoute alors à la hauteur de html. J'ai mesuré html avec plusieurs marges du haut sur body :

| marge du haut de body | hauteur de html |
| --- | --- |
| 0 | 852px |
| 10px | 862px |
| 100px | 952px |
| 60 %, donc 216px | 1 068px |

Avec 1 068px, la hauteur n'est plus le plus petit côté. La largeur prend le relais, le rayon fait 468px, et le dôme est rond.

Si je mets un point avant `<style>`, body n'est plus vide. Il garde sa place et sa taille, mais html ne fait que 852px de haut, le rayon intérieur 138px, et 12 554 pixels changent. Avec le même point et `height:492` sur html, html retrouve ses 1 068px. Le dôme revient, et seuls 8 pixels changent : le point.

La hauteur gagnée sert aussi en bas. Les coins du bas de html sont tout aussi arrondis, et leur courbe commence à y = 792 − 468 = 324, sous le canevas. Sur le canevas, les côtés du dôme restent droits.

### 5. La même bordure, plus fine

body fait 360 − 2 × 36 = 288px de large, de x = 56 à x = 344. `border-width:0 108` retire ses bordures du haut et du bas, et laisse 108px de chaque côté. C'est toujours une bordure `double` : 108 ÷ 3 = 36px par partie.

| | x | couleur |
| --- | --- | --- |
| ligne extérieure | 56 à 92 | bleu-violet |
| vide | 92 à 128 | orange |
| ligne intérieure | 128 à 164 | bleu-violet |
| intérieur | 164 à 236 | orange |
| ligne intérieure | 236 à 272 | bleu-violet |
| vide | 272 à 308 | orange |
| ligne extérieure | 308 à 344 | bleu-violet |

Les quatre lignes sont les quatre fentes. Avec 0 comme marge du bas, body ferait 60px de haut, et il s'arrêterait à y = 288. Avec `-20`, il fait 80px de haut et descend jusqu'à y = 308, sous le bord du canevas.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| dôme | 20 à 380 | 12 à 300, côtés droits à partir de 192 |
| fentes de gauche | 56 à 92, 128 à 164 | 228 à 300 |
| fentes de droite | 236 à 272, 308 à 344 | 228 à 300 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La bordure est écrite une fois, avec sa couleur, et body ne change que ses épaisseurs. Avec une bordure dans la règle de html, et `border-inline:double 108px#515697` dans celle de body, la même image prend 138 caractères.
- `double` donne deux fentes par côté. Avec `solid` (124 caractères), elles se rejoignent, et 5 191 pixels changent.
- Le 0 de `0 108` retire les bordures du haut et du bas de body. Sans lui (123 caractères), body a une bordure de 108px en haut, et 8 178 pixels changent.
- `60%` évite un espace. Avec `216 36-20`, la même image prend 126 caractères. `59%` et `61%` déplacent le haut des fentes, et chacun change 576 pixels.
- La marge du bas doit descendre au moins à -12px. Avec `-12`, l'image et la longueur sont les mêmes. Avec `-9` (124 caractères), les fentes s'arrêtent 3px trop tôt, et 432 pixels changent.
- Sans cette troisième valeur, `margin:60%36` (122 caractères) met aussi 216px en bas. body n'a plus de hauteur, html revient à 852px, et 21 509 pixels changent.
- Les deux marges de html ne sont pas égales. Avec `-276` seul (121 caractères), 9 411 pixels changent. Avec `-268` seul (121 aussi), 4 800.
- `9in` est une grande longueur en trois caractères. `468px` suffit tout juste : même image, 127 caractères. `4in` est trop petit, et 10 491 pixels changent. Avec `50%`, les coins deviennent des quarts d'ellipse, et 6 379 pixels changent.
- Le rayon a sa propre règle, car body ne doit pas l'avoir. Avec le rayon dans la règle de `*` (123 caractères), les fentes extérieures ont des coins arrondis, et 1 314 pixels changent. Avec `border-radius:0` sur body pour réparer, la même image prend 139 caractères.
- La règle courte vient en premier. Avec `&{border-radius:9in` à la fin, il faut fermer deux accolades avant elle, et la même image prend 126 caractères.
- Les signes moins séparent les nombres de `-276-268` et de `60%36-20`, et le `%` termine son nombre. Il ne faut pas d'espace avant le `#` non plus. Avec un espace à un seul de ces quatre endroits, la même image prend 126 caractères.
- Les nombres n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, il faut remettre deux espaces, et la même image prend 137 caractères.
- La règle de body est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 127 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 135 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 693 pixels diffèrent de la cible. 687 d'entre eux sont sur la courbe du dôme, à moins de 1px d'elle. Les bords rectilignes sont identiques.

Les six autres sont dans les deux coins du haut du canevas, trois de chaque côté, et ils sont en partie orange. Le coin est à 277px du centre du dôme, et la ligne intérieure s'arrête à 180 + 96 = 276px : c'est là que commence le vide. Avec `4in` et des marges de -372px et -364px, la ligne est plus épaisse, les deux coins sont bleu-violet, et il ne reste que les pixels de la courbe : 687.

Cachez les barres de défilement : html dépasse largement du canevas à droite et en bas. Avec des barres visibles de 15px, html est plus petit, et 19 725 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les nombres sans unité sont ignorés, et 67 948 pixels changent. Ajouter `px` ne suffit pas : body n'a plus de hauteur, html ne fait que 772px de haut, et 37 077 pixels changent. Avec aussi `height:492px` sur html et `height:80px` sur body, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
