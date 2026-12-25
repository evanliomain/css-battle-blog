---
title: "Un p se glisserait dans le h1 : dix barres en 108 caractères"
ref: 2025-01-27
permalink: /fr/2025/01/27/un-p-se-glisserait-dans-le-h1/
description: "Comment cinq balises vides et une seule bordure de 7.5ch dessinent les dix barres de la cible CSS Battle du 27 janvier 2025, et pourquoi les rangées courtes ne sont pas toutes des p."
target: /assets/targets/2025-01-27.png
target_url: https://cssbattle.dev/play/rqBO1WR1Blg09ojxrzHn
colors: ["#469dba", "#f5e3b5"]
player: gunnar
chars: 108
score: 742.9
match: 100
code: |
  <p><h1><h4><h1><h4><style>* *{background:#469DBA;*{margin:15-8 30;height:30;border-inline:7.5ch solid#F5E3B5
---

La cible du 27 janvier montre cinq rangées de barres beiges sur un fond bleu. Dans chaque rangée, une barre est collée au bord gauche et une autre au bord droit. Les barres font 60px de long, puis 120px, tour à tour. Gunnar Bittersmann utilise une balise vide par rangée, et la même bordure pour toutes. La balise fixe la taille du texte, et la taille du texte fixe la longueur des barres. Les rangées courtes qui suivent un h1 sont des h4, pas des p : un p se retrouverait dans le h1.

Les **Couleurs pédagogiques** permettent de distinguer les balises.

{% include animations/2025-01-27.html lang=page.lang %}

## Le code, aéré

```css
<p><h1><h4><h1><h4>                 /* cinq boîtes vides, l'une sous l'autre */
<style>
* * {                               /* tout sauf html */
  background: #469DBA;              /* celui de body remplit le canevas */
  * {                               /* un niveau plus bas : p, h1 et h4 */
    margin: 15 -8 30;               /* haut, côtés, bas */
    height: 30;
    border-inline: 7.5ch solid#F5E3B5   /* 60px, ou 120px sur h1 */
```

## Comment ça marche

### 1. Cinq balises, aucune fermée

Les cinq balises ne sont jamais fermées. C'est l'analyseur HTML du navigateur qui s'en charge, avec deux règles :

- un titre, de h1 à h6, ferme un p ouvert ;
- un titre ferme aussi le titre juste avant lui, s'il est encore ouvert.

`<h1>` ferme donc le p, `<h4>` ferme le h1, et ainsi de suite. J'ai regardé la page que Chrome construit : p, h1, h4, h1 et h4 se suivent dans body. La balise `<style>` se retrouve dans le dernier h4. Elle n'est pas affichée, et h4 reste vide.

### 2. Deux sélecteurs, un niveau d'écart

`* *` vise tout élément placé dans un autre : tout sauf html. body en fait partie. html n'a pas de fond, celui de body va donc à tout le canevas.

Le `*` imbriqué vise ce qui est à l'intérieur de ces éléments. body n'est que dans html, il est donc laissé de côté. Les marges, la hauteur et la bordure ne vont qu'aux cinq rangées (et à style, qui n'est pas affiché). Dans mon Chrome, body garde sa marge de 8px par défaut, et n'a pas de bordure.

### 3. Une rangée tous les 60px

`15-8 30` se lit comme trois valeurs : 15px en haut, -8px sur les côtés, 30px en bas.

- **En haut**, les 15px de p et les 8px de body se touchent. Ils fusionnent, et la plus grande marge gagne : la première rangée commence à y = 15.
- **Entre deux rangées**, les 30px de l'une et les 15px de la suivante fusionnent aussi. Il reste 30px. Une rangée fait 30px de haut, il y en a donc une tous les 30 + 30 = 60px.
- **En bas**, la dernière rangée s'arrête à y = 285. Il reste 15px de bleu dans le canevas. Avec la dernière marge, la page fait 315px de haut : elle dépasse du canevas de 15px.

### 4. -8 pour toucher les bords

Le code ne parle jamais de la marge de 8px de body. Elle laisse 400 − 2 × 8 = 384px aux rangées. Avec -8px de chaque côté, chaque rangée les récupère : elle va de x = 0 à x = 400.

### 5. La balise choisit la longueur des barres

`border-inline` règle les bordures gauche et droite. Les rangées sont vides, on ne voit donc d'elles que leurs bordures.

`1ch` est la largeur d'un 0 dans la police de l'élément. Le navigateur donne à chaque balise sa propre taille de texte, et le code n'y touche pas. Les titres sont aussi en gras, mais en Times, la police par défaut de mon Chrome, le 0 gras est aussi large que le 0 normal : la moitié de la taille du texte. Je mesure :

| | taille du texte | largeur du 0 | `7.5ch` | reste au milieu |
| --- | --- | --- | --- | --- |
| p | 16px | 8px | 60px | 280px |
| h1 | 32px | 16px | 120px | 160px |
| h4 | 16px | 8px | 60px | 280px |

h1 est deux fois plus grand que p, comme les barres longues par rapport aux courtes. h4 est le seul titre de la même taille que p.

### 6. Pourquoi pas encore un p ?

p et h4 donnent la même rangée, et `<p>` prend un caractère de moins. Mais un p ne ferme qu'un autre p. Après un h1 ouvert, il se place dedans.

Avec `<p><h1><h4><h1><p>`, le dernier p est dans le second h1. Trois choses changent :

- il prend la taille de texte du h1, ses bordures font donc 120px de large elles aussi ;
- sa marge du haut fusionne avec celle du h1 : il est dans la rangée 4, de x = 112 à x = 352 ;
- ses deux bordures se rejoignent, et bouchent le milieu de la rangée.

La rangée 4 devient une barre de 400px de long, et la rangée 5 disparaît. Le h4 ferme le h1, il a donc sa propre rangée.

La première balise n'a pas de titre avant elle. Là, un p suffit.

### 7. Face à la cible

| rangées | y | barres, en x |
| --- | --- | --- |
| 1, 3, 5 | 15 à 45, 135 à 165, 255 à 285 | 0 à 60 et 340 à 400 |
| 2, 4 | 75 à 105, 195 à 225 | 0 à 120 et 280 à 400 |

Le code donne exactement ces valeurs.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- h4 coûte un caractère de plus que p, mais il ferme le h1. Avec `<p><h1><h4><h1><p>` (107 caractères), 8 400 pixels changent. Avec `<p><h1><p><h1><p>` (106 caractères), il ne reste que trois rangées, et 24 000 pixels changent. Avec des p et un `</h1>` après chaque h1, la même image prend 116 caractères.
- Un p en première place économise un caractère. Avec h4 à cet endroit, la même image prend 109 caractères.
- Les autres titres n'ont pas la bonne taille. Avec h2 à la place de h1 (108 caractères), les barres longues font 90px, et 3 600 pixels changent. Avec h5 à la place de h4 (108 caractères), les deux dernières rangées courtes ont des barres de 49px, et 1 320 pixels changent.
- `7.5ch` donne deux longueurs d'un coup. Avec `60px` (107 caractères), toutes les barres sont courtes, et 7 200 pixels changent. Avec `h1{border-width:0 30vw` en plus pour les longues, la même image prend 130 caractères.
- Ici, `ch` remplace un demi `em`, en plus court. Avec `3.75em`, la même image prend 109 caractères.
- `* *` laisse html de côté, pour que le `*` imbriqué laisse body de côté. Avec un seul `*` à la place (106 caractères), body reçoit aussi les marges et la bordure. Les rangées sont repoussées à 44px des bords, et 23 760 pixels changent.
- Les règles sont imbriquées. Avec `* *{` et `* * *{` l'une après l'autre, la même image prend 112 caractères. Avec `*{` et `* * *{`, elle en prend 110.
- Le `-8` agit sur les rangées, sans parler de body. Avec `margin:0` sur body et `15 0 30` sur les rangées, la même image prend 117 caractères. Avec `15 0 30` seul (108 caractères), les barres s'arrêtent à 8px des bords, et 4 800 pixels changent.
- La marge a besoin de ses trois valeurs. Avec `15-8` (105 caractères), il y a une rangée tous les 45px. Avec `30-8` (105 caractères), les rangées sont 15px trop bas. Dans les deux cas, 25 200 pixels changent.
- `border-inline` règle les deux côtés ensemble. Avec `border:solid#F5E3B5` et `border-width:0 7.5ch`, la même image prend 116 caractères.
- `15-8` et `solid#F5E3B5` se passent d'espace. Avec l'un ou l'autre de ces espaces, la même image prend 109 caractères.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, et l'espace qu'il faut alors avant `-8px`, la même image prend 117 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 118 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code donne la cible : aucun pixel ne diffère.

La longueur des barres dépend de la police par défaut. Avec Arial sur html, les barres font 66px et 133px, et 2 640 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées. Les rangées n'ont plus de hauteur, tout est bleu, et 25 200 pixels changent. Avec un doctype et `px`, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
