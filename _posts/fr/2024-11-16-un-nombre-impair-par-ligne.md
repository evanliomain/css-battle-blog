---
title: "Un nombre impair par ligne : un damier de neuf blocs en 143 caractères"
ref: 2024-11-16
permalink: /fr/2024/11/16/un-nombre-impair-par-ligne/
description: "Comment neuf p vides, trois par ligne, et un attribut nu sur un p sur deux dessinent le damier de la cible CSS Battle du 16 novembre 2024."
target: /assets/targets/2024-11-16.png
target_url: https://cssbattle.dev/play/b90MzSKUFfU70JyfP0UP
colors: ["#eeb850", "#243d83", "#6592cf"]
player: gunnar
chars: 143
score: 702.36
match: 100
code: |
  <p><p b><p><p b><p><p b><p><p b><p><style>p{float:left;--b:#EEB850;padding:15 35;margin:52-17-7 52}[b]{--b:#243D83}*{background:var(--b,#6592CF
---

La cible du 16 novembre montre neuf petits rectangles sur un fond bleu clair, en trois lignes de trois. Le jaune orangé et le bleu foncé alternent, comme sur un damier. Gunnar Bittersmann dessine chaque rectangle avec un p vide, et en marque un sur deux. Le code ne dit jamais sur quelle ligne se trouve un p. Il y en a trois par ligne, un nombre impair, et chaque ligne commence donc par l'autre couleur.

Les **Couleurs pédagogiques** permettent de distinguer les p marqués des autres, et la **Vue large** montre le quatrième p, qui ne tient pas sur la ligne.

{% include animations/2024-11-16.html lang=page.lang %}

## Le code, aéré

```css
<p><p b><p>                     /* neuf p vides, un sur deux a un b */
<p b><p><p b>
<p><p b><p>
<style>
p {
  float: left;                  /* trois par ligne */
  --b: #EEB850;                 /* jaune orangé */
  padding: 15 35;               /* 70 × 30px, autour de rien */
  margin: 52 -17 -7 52          /* haut, droite, bas, gauche */
}
[b] { --b: #243D83 }            /* bleu foncé pour les p marqués */
* {                             /* html, body et les neuf p */
  background: var(--b,#6592CF   /* la couleur de --b, sinon bleu clair */
```

## Comment ça marche

### 1. Neuf p, l'un après l'autre

Un nouveau `<p>` ferme le précédent. Les neuf p sont donc frères, tous directement dans body. La balise `<style>` se retrouve dans le dernier. Elle n'est pas affichée, et n'y change rien.

`float:left` range les p à partir de la gauche. Un p flottant prend la taille de son contenu, et ici elle est de 0 × 0px. Il ne reste que le padding : 2 × 35 = 70px de large, et 2 × 15 = 30px de haut.

### 2. Le premier p fixe le départ

body a une marge de 8px par défaut, il va donc de x = 8 à x = 392 : 384px de large. La marge du haut et la marge de gauche d'un p font toutes les deux 52px. Le premier p commence à 8 + 52 = 60px, dans les deux sens. La marge du haut d'un flottant ne fusionne pas avec celle de body.

### 3. Deux marges négatives fixent les écarts

La marge de gauche de 52px convient au premier p, mais elle est trop grande entre deux p : la cible a des écarts de 35px. La marge de droite reprend la différence : 52 − 17 = 35px. Celle du bas fait pareil entre deux lignes : 52 − 7 = 45px.

Le pas est donc de 35 + 70 = 105px en largeur, et de 45 + 30 = 75px en hauteur.

| | première colonne | deuxième colonne | troisième colonne |
| --- | --- | --- | --- |
| x | 60 à 130 | 165 à 235 | 270 à 340 |

| | première ligne | deuxième ligne | troisième ligne |
| --- | --- | --- | --- |
| y | 60 à 90 | 135 à 165 | 210 à 240 |

Ce sont les mesures de mon rendu, et aussi celles de la cible.

### 4. Trois tiennent, pas un quatrième

Avec ses marges, un p prend 105px. Trois p prennent 315px, et body fait 384px de large. Quatre prendraient 420px, le quatrième p passe donc à la ligne suivante.

Il reste un peu de place. J'ai essayé d'autres marges de droite : il y a trois p par ligne de -25 à 6, donc pour un pas de 97 à 128px. Avec -26, le pas est de 96px, et quatre p remplissent exactement les 384px.

### 5. Un nombre impair par ligne fait le damier

Dans le code, un p avec un `b` vient toujours après un p sans `b`. Les p marqués sont le 2e, le 4e, le 6e et le 8e.

| ligne | | | |
| --- | --- | --- | --- |
| première | 1 | 2 `b` | 3 |
| deuxième | 4 `b` | 5 | 6 `b` |
| troisième | 7 | 8 `b` | 9 |

Trois est un nombre impair. Quand une ligne finit par une couleur, la suivante commence par l'autre. Avec quatre p par ligne, chaque ligne commencerait par la même couleur, et les couleurs s'aligneraient en colonnes. C'est ce que j'obtiens avec une marge de droite de -42px.

### 6. Un seul fond, trois couleurs

`background:var(--b,#6592CF)` prend la couleur de `--b`. S'il n'y en a pas, il prend le bleu clair, après la virgule.

- html et body n'ont pas de `--b` : ils sont bleu clair. Le fond de html va à tout le canevas, et body, par-dessus, a la même couleur.
- `p{--b:#EEB850}` donne le jaune orangé aux p.
- `[b]{--b:#243D83}` donne le bleu foncé aux p marqués. `[b]` vise n'importe quelle balise qui a un attribut `b`, même sans valeur. Un sélecteur d'attribut pèse plus lourd qu'un nom de balise. Il gagne donc contre `p`, quel que soit l'ordre des deux règles.

Le `b` de l'attribut et le `--b` de la variable n'ont aucun rapport. Avec `--z` comme nom de variable, l'image est la même.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le fond n'est écrit qu'une fois. Avec `background:#EEB850`, `background:#243D83` et `&{background:#6592CF`, la même image prend 149 caractères.
- Le bleu clair est dans la valeur de repli. Avec `&{--b:#6592CF}` et `var(--b)`, la même image prend 149 caractères.
- L'attribut nu coûte deux caractères, quatre fois. Avec neuf p tout simples et `p:nth-child(2n)` à la place de `[b]`, la même image prend 147 caractères.
- Sans le `p` devant, `:nth-child(2n)` (146 caractères) vise aussi body, qui vient en deuxième dans html, après head. body devient bleu foncé, et 90 156 pixels changent.
- Sans aucun `b` dans les balises (135 caractères), les neuf rectangles sont jaune orangé, et 8 400 pixels changent.
- Une seule règle fixe le départ et les écarts. Avec `margin:45 0 0 35` sur les p, seuls les écarts sont bons. Il faut aussi `&{margin:7 17}` pour tout mettre en place, et la même image prend 156 caractères.
- Sans le -17 et le -7, avec `margin:52` (135 caractères), un p prend 174px. Il n'y en a que deux par ligne, et 19 556 pixels changent.
- Il faut les quatre valeurs. Avec `margin:52-17 52` (141 caractères), la marge de gauche fait aussi -17px. Les neuf p se retrouvent sur une seule ligne, en se recouvrant, et 19 080 pixels changent.
- `padding:15 35` donne la largeur et la hauteur d'un coup. Avec `height:30;width:70`, la même image prend 148 caractères.
- Sans `float:left` (132 caractères), chaque p prend toute une ligne, et 34 220 pixels changent.
- Le signe moins sépare deux nombres. Avec des espaces dans `52 -17 -7`, la même image prend 145 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, ces espaces deviennent nécessaires, et la même image prend 157 caractères.
- Les p ne sont pas fermés. Avec `</p>` après les huit premiers, la même image prend 175 caractères.
- Rien n'est fermé à la fin, pas même la parenthèse de `var(`. Avec `)}</style>` en plus, la même image prend 153 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés. Les neuf p n'ont plus de taille, et il ne reste que le bleu clair : 18 900 pixels changent. Avec `px` en plus, aucun pixel ne diffère. Le juge de CSS Battle donne 100 % au code officiel.
