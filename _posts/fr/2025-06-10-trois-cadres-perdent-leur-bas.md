---
title: "Trois cadres perdent leur bas : une arche à gradins et une petite en 125 caractères"
ref: 2025-06-10
permalink: /fr/2025/06/10/trois-cadres-perdent-leur-bas/
description: "Comment body, p et h2 partagent une liste de deux ombres, un cadre bleu et une gomme jaune, pour dessiner les deux arches de la cible CSS Battle du 10 juin 2025."
target: /assets/targets/2025-06-10.png
target_url: https://cssbattle.dev/play/um7i7cUKqD7IVLYsP486
colors: ["#eeb850", "#243d83"]
player: selenit
chars: 125
score: 721.52
match: 100
code: |
  <p><h2><style>*{padding:15%0 .1;margin:35;*{background:#EEB850;box-shadow:0 23q#EEB850,0 0 0 5vw#243D83;*{margin:4.2%5ch -170
---

La cible du 10 juin montre le contour bleu de deux arches sur un fond jaune. La grande a une marche de chaque côté, la petite est un simple U à l'envers, à l'intérieur. Les deux sont ouvertes en bas. Ilya Streltsyn les dessine avec trois boîtes, body, p et h2, qui partagent les deux mêmes ombres. La bleue fait un cadre autour de chaque boîte. La jaune glisse vers le bas et cache le bas du cadre.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes et leurs ombres jaunes. La **Vue large** montre jusqu'où irait body sans le `.1` du padding.

{% include animations/2025-06-10.html lang=page.lang %}

## Le code, aéré

```css
<p><h2>                          /* deux boîtes vides dans body */
<style>
* {
  padding: 15% 0 .1;             /* html : 60px, body : 49,5px, p et h2 : 39px */
  margin: 35;                    /* html et body */
  * {                            /* body, p et h2 */
    background: #EEB850;         /* le canevas, grâce à body */
    box-shadow:
      0 23q#EEB850,              /* 21,73px plus bas : cache le bas */
      0 0 0 5vw#243D83;          /* le cadre de 20px */
    * {                          /* p et h2 */
      margin: 4.2% 5ch -170      /* 5ch : 40px sur p, 60px sur h2 */
```

## Comment ça marche

### 1. Trois règles imbriquées, quatre boîtes

Le navigateur ajoute html, head et body. Un h2 ne peut pas être dans un p, donc `<h2>` ferme le p : p et h2 se suivent dans body. La balise `<style>` se retrouve dans h2. head et style ne sont pas affichés.

Chaque `*` imbriqué descend d'un niveau :

- `*` vise html et tout ce qu'il contient : le padding, et la marge de 35px ;
- `* *` laisse html de côté : body, p et h2 reçoivent le fond et les ombres ;
- `* * *` laisse aussi body de côté : p et h2 reçoivent une autre marge.

html n'a pas de fond, celui de body va donc à tout le canevas.

Dans mon Chrome, les boîtes sont ici :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 35 à 365 | 35 à 265 | 330 × 230px |
| body | 70 à 330 | 130 à 229,9 | 260 × 99,9px |
| p | 110 à 290 | 190,4 à 229,5 | 180 × 39,1px |
| h2 | 130 à 270 | 70,4 à 109,5 | 140 × 39,1px |

### 2. Un seul 15 % pour trois tailles

Un padding en % est une part de la largeur du parent. Le même 15 % diminue donc d'un niveau à l'autre :

- html : 15 % des 400px du canevas, soit 60px ;
- body : 15 % des 330px de html, soit 49,5px ;
- p et h2 : 15 % des 260px de body, soit 39px.

Les 60px de html poussent body vers le bas : 35 + 60 + 35 = 130. p et h2 sont vides, leur padding fait donc toute leur hauteur.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de html, moins ses marges. Il s'arrête à y = 229,9.

### 3. Un seul 5ch pour deux largeurs

`5ch` fait cinq fois la largeur d'un 0. Cela dépend de la police de chaque boîte. Dans mon Chrome, p a une police de 16px et h2 une police de 24px : `5ch` fait donc 40px sur p et 60px sur h2. h2 est 40px moins large que p.

### 4. h2 remonte au-dessus de p

h2 vient après p, il devrait donc être en dessous. Mais p a une marge de -170px en bas. Elle fusionne avec la marge du haut de h2, 4,2 % de 260px, soit 10,9px : −170 + 10,9 = -159,1px. h2 commence donc 159,1px au-dessus du bas de p. Il se retrouve exactement 120px plus haut que p, et 60px plus haut que le bord supérieur de body.

### 5. Un cadre, puis une gomme

`0 0 0 5vw` est une ombre sans décalage ni flou, avec une extension de 5 % de 400px : 20px. Elle dépasse d'autant de chaque côté, chaque boîte a donc un cadre bleu. Une ombre n'est jamais peinte sous sa propre boîte, mais ici cela ne se verrait pas : les boîtes sont jaunes.

`0 23q` est une copie jaune de la boîte, 21,73px plus bas. Dans une liste d'ombres, la première est au-dessus, celle-ci couvre donc la bleue. Elle a la largeur de la boîte : elle cache le bas du cadre entre les deux côtés, sans toucher aux côtés. Chaque cadre devient un U à l'envers.

### 6. Deux cadres, un seul contour

p et h2 sont peints après body. Le cadre de h2 descend jusqu'à y = 130, comme la barre du haut du cadre de body. Entre x = 130 et x = 270, l'ombre jaune de h2 couvre cette barre. Les deux cadres se rejoignent, et leur contour est l'arche à gradins.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| grande arche | 50 à 350 | 110 à 250 |
| sa marche du haut | 110 à 290 | à partir de 50 |
| petite arche | 90 à 310 | 170 à 250 |

Tous les traits font 20px d'épaisseur.

### 7. À quoi sert le .1

h2 a aussi une marge de -170px en bas, et c'est la dernière boîte de body. Avec un padding de 0 en bas, rien ne sépare cette marge de celle de body : les deux fusionnent. body gagne alors 170px, jusqu'à y = 400, et les côtés de la grande arche descendent jusqu'en bas du canevas.

Un dixième de pixel de padding suffit à séparer les deux marges.

Il rend aussi p un peu plus haut. p s'arrête à y = 229,5, son cadre s'arrête donc à 249,5, et mon Chrome le peint jusqu'à 250. Sans le `.1` sur p, le cadre s'arrête à 249,4, et les côtés de la petite arche perdent 1px.

## Notes de golf

Ci-dessous, un pixel compte comme changé s'il diffère de plus de 8 sur un canal par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change.

- Le `.1` coûte un caractère de plus qu'un `0`. Avec `15%0 0` (124 caractères), 2 040 pixels changent.
- La balise h2 remplace une deuxième marge. Avec deux p, `<p><p>` (124 caractères), les deux boîtes font 180px de large, et 4 800 pixels changent. Écrite avec deux marges, `4.2%60 -170` puis `p{margin-inline:5ch`, la même image prend 144 caractères.
- Les règles sont imbriquées. Côte à côte, avec `*{`, `* *{` et `p,h2{`, la même image prend 130 caractères.
- L'ombre jaune doit être la première. Avec les deux ombres inversées (125 caractères aussi), les cadres restent fermés, et 7 200 pixels changent.
- `4.2%` sert au dernier pixel. Avec `4%` (123 caractères), h2 monte de 1px, les côtés de la petite arche perdent 1px, un trait fin apparaît sous h2, et 500 pixels changent.
- `5vw` prend un caractère de moins que `20px`, et `23q` un de moins que `22px`. Chacune de ces deux valeurs donne la même image en 126 caractères.
- Pas d'espace après un `%`, ni avant un `#`. Avec les deux espaces après `%`, la même image prend 127 caractères. Avec les deux avant `#`, elle en prend aussi 127.
- En mode quirks, `.1`, `35` et `-170` n'ont pas besoin d'unité. Avec `px`, la même image prend 131 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>`, la même image prend 136 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), toutes les formes sont identiques à la cible. 400 pixels ont un niveau d'écart sur le canal bleu : `#eeb84f` au lieu de `#eeb850`. Ce sont deux lignes de 1px de haut, à y = 131 et y = 251, là où finissent les ombres jaunes. Cela ne se voit pas à l'œil nu.

La page ne doit pas avoir de doctype. Avec un doctype, les paddings et les marges qui contiennent un nombre sans unité sont ignorés, et 36 000 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, la grande arche s'arrête à y = 200, et 2 000 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
