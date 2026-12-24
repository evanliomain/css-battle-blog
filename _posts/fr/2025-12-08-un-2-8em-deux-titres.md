---
title: "Un 2.8em, deux titres : une table et deux carrés en 117 caractères"
ref: 2025-12-08
permalink: /fr/2025/12/08/un-2-8em-deux-titres/
description: "Comment trois titres vides avec la même bordure dessinent la bande, les deux carrés et les deux barres de la cible CSS Battle du 8 décembre 2025."
target: /assets/targets/2025-12-08.png
target_url: https://cssbattle.dev/play/lhbxjlVW3vpeGb7nOD9i
colors: ["#7dddeb", "#2a4cac"]
player: selenit
chars: 117
score: 731.15
match: 100
code: |
  <h6><h3><h1><style>&{background:#7DDDEB;* *{border:solid 32q#2A4CAC;margin:40 22-20}h6,h1{height:2.8em;border-block:0
---

La cible du 8 décembre montre une large bande bleu foncé sur un fond bleu clair. Deux barres verticales descendent sous ses extrémités, comme les pieds d'une table. Deux petits carrés sont posés au-dessus des mêmes extrémités. Ilya Streltsyn dessine le tout avec trois titres vides, un par rangée, et leur donne la même bordure. Le premier et le dernier perdent leurs bordures du haut et du bas, et reçoivent la même hauteur : `2.8em`. La taille de leur texte n'est pas la même : l'un fait donc des carrés, l'autre de longues barres.

Les **Couleurs pédagogiques** permettent de distinguer les trois titres, et la **Vue large** montre le dernier dépasser du canevas avant de trouver sa place.

{% include animations/2025-12-08.html lang=page.lang %}

## Le code, aéré

```css
<h6><h3><h1>                       /* trois rangées, toutes dans body */
<style>
& {                                /* html */
  background: #7DDDEB;             /* va à tout le canevas */
  * * {                            /* les titres, pas body */
    border: solid 32q#2A4CAC;      /* 30,24px, dessinés sur 30px */
    margin: 40 22-20               /* haut 40, côtés 22, bas -20 */
  }
  h6, h1 {
    height: 2.8em;                 /* 30px pour h6, 89,6px pour h1 */
    border-block: 0                /* il ne reste que les côtés */
```

## Comment ça marche

### 1. Trois titres, l'un après l'autre

Aucun titre n'est fermé dans le code. Mais le début d'un titre ferme le titre déjà ouvert : h6, h3 et h1 sont donc tous les trois des enfants de body. La balise `<style>` se retrouve dans h1, et elle n'est pas affichée.

En dehors de toute autre règle, `&` vise html. À l'intérieur de `&{…}`, `* *` vise les éléments qui sont dans un autre élément de html. body est un enfant direct de html, il n'est donc pas visé. Les titres sont dans body, ils le sont donc.

### 2. Une marge pour les côtés, le haut et les écarts

`22-20` se lit comme deux valeurs : 22 et -20. La marge fait donc 40px en haut, 22px sur les côtés et -20px en bas.

- **Les côtés** : body garde sa marge par défaut de 8px. 8 + 22 = 30px, et chaque titre fait 400 − 2 × 30 = 340px de large.
- **Le haut** : la marge de body et celle de h6 se touchent, elles fusionnent donc. La plus grande gagne, et h6 commence à y = 40.
- **Les écarts** : la marge du bas d'un titre et celle du haut du suivant fusionnent aussi. Quand l'une est négative, elles s'additionnent : 40 − 20 = 20px.

### 3. Le même 2.8em, deux hauteurs

Dans `height`, 1em est la taille du texte de l'élément. Le navigateur en donne une différente à chaque titre, même s'il n'y a pas de texte.

| | taille du texte | 2.8em |
| --- | --- | --- |
| h6 | 10,72px | 30,02px |
| h1 | 32px | 89,6px |

Sur la cible, les carrés font 30px de haut et les barres 90px. La taille du texte de h1 fait presque trois fois celle de h6, une seule valeur suffit donc pour les deux.

`border-block:0` retire les bordures du haut et du bas de h6 et de h1. Il ne reste que celles de gauche et de droite, larges de 30px. Entre elles, il n'y a pas de fond : le bleu clair de html se voit. h6 fait les deux carrés, et h1 les deux barres.

Les deux règles donnent une bordure à h6 et à h1. La seconde gagne parce qu'un nom de balise pèse plus lourd que n'importe quel nombre de `*`. L'ordre ne compte pas : si j'échange les deux règles, aucun pixel ne change.

### 4. La bande n'est que de la bordure

h3 n'est pas dans la seconde règle. Il garde ses quatre bordures et n'a pas de hauteur. Il est vide, son contenu fait donc 0px de haut : la bordure du haut touche celle du bas. 30 + 30 = 60px, la hauteur de la bande.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| carrés (h6) | 30 à 60, 340 à 370 | 40 à 70 | 30 × 30px chacun |
| bande (h3) | 30 à 370 | 90 à 150 | 340 × 60px |
| barres (h1) | 30 à 60, 340 à 370 | 170 à 260 | 30 × 90px chacune |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule hauteur en em fait le travail de deux. Avec `height:30` pour les deux et `h1{height:90` ajouté à la fin, la même image prend 127 caractères.
- `2.8em` est la bonne valeur à une décimale près. Avec `2.7em`, 1 100 pixels changent, et avec `2.9em`, 1 040 pixels changent.
- La bande a besoin d'un h3, pas d'un `<p>`, plus court. Un p ne ferme pas h6, il se retrouve donc dedans : le code prend 116 caractères, et 32 240 pixels changent.
- `* *` laisse body de côté. Avec `*` tout seul (115 caractères), body reçoit aussi la bordure et la marge, et 52 200 pixels changent.
- Les règles sont imbriquées. Avec les trois règles côte à côte, `&{`, `* * *{` et `h6,h1{`, la même image prend 119 caractères.
- `&` prend trois caractères de moins que `html`.
- `border-block:0` est plus court que de redonner les épaisseurs. Avec `border-width:0 32q`, la même image prend 121 caractères.
- Les -20px séparent les écarts de la marge du haut. Avec `margin:20 22` (114 caractères), les écarts sont bons mais tout le dessin est 20px trop haut, et 18 400 pixels changent. Avec `margin:40 22` (114 caractères), le haut est bon mais les écarts font 40px.
- `32q` prend un caractère de moins que `30px`. Avec `31q`, les bordures ne font que 29px de large, et 1 152 pixels changent.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 124 caractères.
- Pas d'espace avant le `#` de la bordure, ni avant le signe moins de la marge. Avec l'un ou l'autre, la même image prend 118 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 127 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : aucun pixel ne diffère.

body descend 12px sous le canevas, la page peut donc défiler. Si votre cadre affiche une barre de défilement, elle prend de la largeur. Avec une barre de 15px, le côté droit du dessin se décale de 15px vers la gauche. Mes rendus cachent les barres de défilement.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 20 768 pixels changent. Avec un doctype et `px` sur les trois marges, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
