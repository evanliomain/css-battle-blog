---
title: "Le même padding, quatre fois plus grand : un petit verre en 110 caractères"
ref: 2025-07-24
permalink: /fr/2025/07/24/le-meme-padding-quatre-fois-plus-grand/
description: "Comment un padding et un rayon partagés, plus un zoom sur un p vide, dessinent le petit verre de la cible CSS Battle du 24 juillet 2025."
target: /assets/targets/2025-07-24.png
target_url: https://cssbattle.dev/play/PlTclcAbU9L9EWDvbTQE
colors: ["#328fc1", "#3d2525"]
player: koda_pig
chars: 110
score: 740.2
match: 100
code: |
  <p><style>*{background:#328FC1;padding:5;border-radius:0 0 9q 9q}&>*{margin:93 170;background:#3D2525}p{zoom:4
---

La cible du 24 juillet montre un petit verre marron foncé au centre d'un fond bleu. Ses deux coins du bas sont arrondis. Le haut est creusé en bleu : le creux a des angles droits en haut et finit en demi-disque. koda_pig donne le même padding et les mêmes coins arrondis à toutes les boîtes. body, en marron, fait le verre. Un p vide, de la couleur du fond, fait le creux : un zoom de 4 agrandit son padding et ses coins.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes. Le verre est petit, l'animation le montre donc aussi 2,5 fois plus grand, à droite.

{% include animations/2025-07-24.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide : le creux */
<style>
* {                             /* html, body et p */
  background: #328FC1;          /* le canevas, et la couleur du creux */
  padding: 5;                   /* 5px */
  border-radius: 0 0 9q 9q      /* coins du bas : 8,5px */
}
& > * {                         /* body : 50 × 104px */
  margin: 93 170;
  background: #3D2525           /* le verre */
}
p {
  zoom: 4                       /* padding : 20px, rayon : 34px */
```

## Comment ça marche

### 1. Trois boîtes qui partagent tout

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

`*` leur donne à toutes le fond bleu, 5px de padding et deux coins arrondis en bas. La page n'a pas de doctype, elle est donc en mode quirks : un nombre sans unité est lu en pixels dans `padding` et dans `margin`. Le fond de html va à tout le canevas, ses coins arrondis ne se voient donc jamais.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 175 à 225 | 98 à 202 | 50 × 104px |
| p | 180 à 220 | 103 à 143 | 40 × 40px |

### 2. body fait le verre

En dehors de toute autre règle, `&` vise html. `&>*` vise ses enfants, head et body, et seul body est affiché.

Les marges de body commencent à l'intérieur du padding de html, les deux s'ajoutent donc :

- sur les côtés, 5 + 170 = 175px, ce qui laisse 400 − 2 × 175 = 50px ;
- en haut et en bas, 5 + 93 = 98px. En mode quirks, body remplit la hauteur de html, ce qui laisse 300 − 2 × 98 = 104px.

Le second fond remplace le bleu par du marron. `9q` fait 9 quarts de millimètre, soit 8,5px : ce sont les deux coins arrondis en bas du verre.

### 3. Sans le zoom, p est une bande

Le padding de body garde p à 5px de ses bords. p fait 50 − 2 × 5 = 40px de large.

p n'a aucun contenu visible. Sa hauteur vient seulement de son propre padding : 5 + 5 = 10px. Le navigateur donne à p une marge de 16px en haut et en bas, mais en mode quirks elle ne compte pas ici : p commence juste sous le padding de body, à y = 103.

### 4. Le zoom agrandit le padding et les coins

`zoom:4` multiplie les longueurs de p par 4 :

- son padding passe de 5 à 20px, p fait donc 20 + 20 = 40px de haut ;
- le rayon de ses coins passe de 8,5 à 34px.

La largeur ne bouge pas. Elle n'est pas écrite dans le code : p prend la place que body lui laisse, et c'est toujours 40px.

### 5. Deux coins trop grands font un demi-disque

Deux coins de 34px côte à côte demanderaient 68px, et p ne fait que 40px de large. Le navigateur les réduit alors jusqu'à ce qu'ils tiennent : 20px chacun. Les deux coins se rejoignent au milieu, et le bas de p est un demi-disque de 40px de large. J'ai vérifié : avec un rayon d'exactement 20px sur p, aucun pixel ne change.

p est peint par-dessus body, dans la couleur du canevas. Il cache le haut du verre, sauf un bord marron de 5px en haut et sur les côtés.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| verre | 175 à 225 | 98 à 202 | 50 × 104px |
| creux | 180 à 220 | 103 à 143 | 40 × 40px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `zoom:4` fait deux choses à la fois. Avec `padding:20;border-radius:0 0 50%50%` sur p à la place, la même image prend 139 caractères.
- Le padding sur `*` sert trois fois : il s'ajoute aux marges de body, il fait le bord marron, et il donne sa hauteur à p. Sans lui (100 caractères), body fait 60 × 114px, p n'a plus de hauteur, et 3 124 pixels changent.
- Sans la règle de p (101 caractères), le creux n'est qu'une bande de 10px de haut, et 1 106 pixels changent. Sans p du tout (98 caractères), il n'y a plus de creux, et 1 458 pixels changent.
- `&>*` prend un caractère de moins que `body`. Avec `body`, la même image prend 111 caractères.
- `&>*` doit venir après `*`. Avec les deux règles inversées (110 caractères aussi), c'est le bleu qui gagne sur body : le verre disparaît, et 3 790 pixels changent.
- `9q` prend un caractère de moins que `9px`, et il est écrit deux fois. Avec `9px` (112 caractères), 36 pixels changent, sur les coins du bas du verre.
- Le rayon a besoin de son unité, même en mode quirks. Avec `0 0 9 9` (108 caractères), la déclaration est ignorée, aucun coin n'est arrondi, et 260 pixels changent.
- Les deux zéros gardent les coins du haut à angle droit. Avec `9q` seul (103 caractères), le haut du verre et le haut du creux s'arrondissent aussi, et 266 pixels changent.
- Les marges et le padding n'ont pas d'unité. Avec `px`, la même image prend 116 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 119 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées : son fond est #318fc2, et non #328fc1. Dans mon Chrome (version 159 au moment d'écrire), le verre et le creux ont les mêmes bords que sur la cible. 42 pixels diffèrent de plus de 48 niveaux sur 255 : 2 sont les coins du haut du verre, les autres sont le long des bords arrondis.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, le verre disparaît, et 3 790 pixels changent. Ajouter `px` ne suffit pas : les marges de p comptent de nouveau, agrandies à 64px par le zoom. p descend de 64px, body passe à 178px de haut, et 6 466 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
