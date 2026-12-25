---
title: "Trois ellipses, une seule visible : une bulle de discussion en 127 caractères"
ref: 2025-04-14
permalink: /fr/2025/04/14/trois-ellipses-une-seule-visible/
description: "Comment un seul dégradé radial, partagé par html, body et un h1, dessine la bulle et sa queue dans la cible CSS Battle du 14 avril 2025."
target: /assets/targets/2025-04-14.png
target_url: https://cssbattle.dev/play/xXDaiGvFSCsm5mnGYLZj
colors: ["#330", "#469dba"]
player: beo
chars: 127
score: 719.23
match: 100
code: |
  <h1> <style>*{+*{margin:135 115;*{margin:8 0-45-25}border-top:dotted+32q#330}background:radial-gradient(7%19q,#469DBA,17ex,#330
---

La cible du 14 avril montre une bulle de discussion, celle qui dit que quelqu'un est en train d'écrire. Sur un fond olive très sombre, il y a une grande ellipse bleu turquoise avec une petite queue carrée en bas à gauche, et trois points sombres alignés au milieu. Beo donne le même dégradé radial à html, à body et à un h1. Sur html, il dessine la grande ellipse. Sur les deux autres, l'ellipse est plus grande que la boîte, et on ne voit que du bleu uni : le h1 fait la queue. Les points sont la bordure du haut de body.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre les ellipses qui ne tiennent pas dans leur boîte.

{% include animations/2025-04-14.html lang=page.lang %}

## Le code, aéré

```css
<h1>&nbsp;                       /* une ligne de texte invisible */
<style>
* {                              /* html, body et h1 */
  + * {                          /* body, qui suit head */
    margin: 135 115;             /* 170px de large */
    * {                          /* h1 */
      margin: 8 0-45-25          /* dépasse de 25px à gauche */
    }
    border-top: dotted+32q#330   /* body : trois points de 30px */
  }
  background: radial-gradient(
    7%19q,                       /* rayons ; html : 28 et 18px */
    #469DBA,
    17ex,                        /* un repère ; html : 122px dans mon Chrome */
    #330
```

## Comment ça marche

### 1. Trois boîtes

Le navigateur ajoute html, head et body. L'espace insécable et la balise `<style>` se retrouvent dans le h1. head et style ne sont pas affichés, il reste donc trois boîtes : html, body et h1.

Les règles sont imbriquées :

- `*` vise tous les éléments. Les trois boîtes reçoivent le dégradé.
- `+*` à l'intérieur veut dire `* + *`, un élément juste après un autre. body suit head, et c'est le seul. Il reçoit la marge `135 115` et la bordure du haut.
- Le dernier `*` vise ce qui est dans body, donc le h1 (et style, qui n'est pas affiché). Il reçoit la marge `8 0-45-25`.

La bordure vient après la règle intérieure dans le code, mais elle appartient toujours à `+*`. Le h1 n'a pas de bordure.

Dans mon Chrome, les boîtes sont ici :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 115 à 285 | 135 à 210 | 170 × 75px |
| h1 | 90 à 285 | 173 à 210 | 195 × 37px |

### 2. Une petite ellipse

`7%19q` donne les deux rayons de l'ellipse. Le premier fait 7 % de la largeur de la boîte : 28px sur html. Le second fait 19q, soit 17,95px. Le centre est celui de la boîte, donc (200 ; 150) sur html.

Avec seulement deux couleurs, `radial-gradient(7%19q,#469DBA,#330` dessine une petite tache floue : bleue au centre, olive sombre 28px plus loin.

### 3. Un repère bien après la fin

Il n'y a pas de couleur à côté de `17ex`. Ce n'est pas un arrêt de couleur, c'est un repère : l'endroit où le mélange entre les deux couleurs est à moitié fait. `ex` est la hauteur d'un x minuscule. Sur html, dans mon Chrome, `17ex` font 122,05px.

La dernière couleur n'a pas de position. Elle irait à la fin de l'ellipse, à 28px du centre. Mais un arrêt de couleur ne peut pas venir avant un repère écrit plus tôt, il recule donc lui aussi jusqu'à 122,05px. Le repère et l'arrêt sont maintenant au même endroit, et il ne reste pas de place pour un mélange. Tout ce qui est avant est bleu, tout ce qui est après est `#330`, avec un bord net entre les deux.

La grande ellipse garde les proportions de la petite : 122,05 × 17,95 / 28 = 78,2px. Dans mon rendu, je mesure 122 et 78,2px. Sur la cible, les rayons font 125 et 80px.

### 4. Deux ellipses qui ne tiennent pas

`7%` et `17ex` dépendent de la boîte, l'ellipse n'est donc pas la même partout :

| | 7 % de la largeur | 17ex | rayons finaux | moitié de la boîte |
| --- | --- | --- | --- | --- |
| html | 28px | 122,05px | 122 × 78px | 200 × 150px |
| body | 11,9px | 122,05px | 122 × 184px | 85 × 22,5px |
| h1 | 13,65px | 250,48px | 250 × 329px | 97,5 × 18,5px |

Pour body, je compte la boîte sans sa bordure : 170 × 45px. Le h1 a une police de 32px, le double de celle de body, son `17ex` est donc environ deux fois plus long.

Sur body et sur le h1, le bord de l'ellipse tombe en dehors de la boîte. Il ne reste pas un seul pixel sombre : les deux boîtes sont d'un bleu uni. Le dégradé de body se répète aussi sous sa bordure, l'espace entre les points est donc bleu lui aussi.

### 5. Trois points

`32q` font 30,24px. Une bordure est arrondie au pixel entier du dessous : 30px. Le `+` est seulement le signe du nombre.

Une bordure en pointillés dessine des points aussi larges qu'elle est épaisse. Dans 170px, il y a la place pour trois points de 30px, et le navigateur les répartit régulièrement : 40px entre deux points. Ils sont centrés sur x = 130, 200 et 270, à y = 150, le centre de la grande ellipse. Ils sont en `#330`, comme le canevas, et ressemblent à des trous.

### 6. La queue

Le h1 a une marge gauche de -25px. Il commence à x = 90, 25px avant body, et finit à x = 285 comme lui. L'espace insécable compte comme du texte : il donne au h1 une ligne, de 37px de haut dans mon Chrome. Un espace normal au début d'un bloc est supprimé, et le h1 ferait 0px de haut.

Le h1 a le même bleu que l'ellipse. Sur la cible, on n'en voit que le coin en bas à gauche, entre x = 90 et l'ellipse, jusqu'à y = 210.

body est encore plus discret. Derrière les points et autour, son bleu est le même que celui de la grande ellipse. Si je retire le fond de body, aucun pixel ne change.

### 7. Une page de 300px pile

La grande ellipse est centrée dans html, il faut donc que html fasse 300px de haut. De haut en bas, il y a la marge de body (135), sa bordure (30), puis le h1 avec sa marge du haut (8 + 37). Cela fait 210px.

En bas, les marges du h1 et de body se touchent et fusionnent. Une marge négative est alors soustraite : 135 − 45 = 90px. Le total fait 300px. Le 45, ce sont les 8 + 37 du h1, repris.

Sans le -45, html fait 345px de haut. Le centre de l'ellipse descend à y = 172,5, et les points ne sont plus au milieu.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| ellipse | 75 à 325 | 70 à 230 | 250 × 160px |
| queue | à partir de 90 | jusqu'à 210 | coupée par l'ellipse |
| points | 115 à 145, 185 à 215, 255 à 285 | 135 à 165 | 30px chacun |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé pour la bulle et la queue. Sans les fonds de body et du h1, 367 pixels changent : la queue disparaît.
- Le repère fait le bord net en cinq caractères, `17ex` et sa virgule. Sans lui (122 caractères), il ne reste que la petite tache floue, et 28 429 pixels changent.
- La façon habituelle d'écrire un bord net est `#469DBA 17ex,#330 0`. Elle donne la même image en 129 caractères. `#469DBA 17ex,#330` la donne aussi, en 127 : là, `17ex` est un arrêt de couleur.
- `17ex` prend un caractère de moins que `125px`.
- `7%19q` ne sert qu'aux proportions. Avec `19q` seul (125 caractères), la forme est un cercle, et 16 461 pixels changent. `28px 19q` donne la même image en 130 caractères.
- L'espace insécable ne prend qu'un caractère. Sans lui (126 caractères), le h1 fait 0px de haut, et 341 pixels changent : la queue disparaît. Écrit `&nbsp;`, la même image prend 132 caractères. Avec `height:37` sur le h1 à sa place, elle en prend 136.
- Le h1 est là pour sa grande ligne. Avec `<p>` (126 caractères), la ligne fait 18px de haut, la queue s'arrête à y = 191, et 320 pixels changent.
- Sans le -45, avec `margin:8 0 0-25` (126 caractères), la grande ellipse descend, et 10 640 pixels changent. Sans toute la règle du h1 (108 caractères), 8 745 pixels changent.
- `32q` prend un caractère de moins que `30px`, qui donne la même image.
- Le dégradé vient en dernier, sa parenthèse peut donc rester ouverte. Avec le dégradé en premier, la même image prend 128 caractères.
- Les règles sont imbriquées. Côte à côte, avec `*+*{`, `h1{` puis `*{`, la même image prend 129 caractères.
- La bordure placée après la règle intérieure n'a pas besoin de `;` devant elle, car une accolade la précède. Avec la bordure avant la règle intérieure, la même image prend 128 caractères.
- Pas d'espace après le `%`, ni avant un `-`, ni avant le `#` de la bordure. Chacun ferait 128 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 138 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 137 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), la grande ellipse est un peu plus petite que sur la cible : 122 × 78px au lieu de 125 × 80px. Si je donne à chaque pixel la plus proche des deux couleurs, 1 399 pixels diffèrent. 1 350 sont le long de l'ellipse, et 49 sur les bords des points, à moins de 0,3px. Avec `125px` à la place de `17ex`, 187 pixels diffèrent.

À cause de cette ellipse plus petite, le coin en bas à droite de body et du h1 se voit aussi un peu : 26 pixels dépassent. Les bords rectilignes de la queue sont identiques à ceux de la cible. L'olive sombre est `#333300` dans mon rendu et `#343400` sur la cible, un niveau d'écart.

Avec un doctype, les marges sans unité sont ignorées, et 44 586 pixels changent. Avec un doctype et `px`, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
