---
title: "La virgule qui disparaît sur body : une croix bleue sur blanc en 95 caractères"
ref: 2025-06-20
permalink: /fr/2025/06/20/la-virgule-qui-disparait-sur-body/
description: "Comment une seule règle box-shadow donne deux ombres à html et une à body, et dessine le rectangle blanc à croix bleue de la cible CSS Battle du 20 juin 2025."
target: /assets/targets/2025-06-20.png
target_url: https://cssbattle.dev/play/cWfGYKqrpqbCmDs1qoKx
colors: ["#eeb850", "#6592cf", "#ffffff"]
player: selenit
chars: 95
score: 761.74
match: 100
code: |
  <style>*{box-shadow:-5vw -5vw 0 5ch var(--s,inset#EEB850,5pc 0)inset#6592CF;*{margin:30%60;--s:
---

La cible du 20 juin montre un rectangle blanc sur un fond jaune orangé. Une croix bleue le traverse, avec sa barre verticale contre le bord gauche. Ilya Streltsyn écrit un seul `box-shadow` pour html et body. Une variable change le nombre d'ombres qu'il contient : deux sur html, pour le cadre et la barre verticale, et une seule sur body, pour la barre horizontale.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres, et la **Vue large** montre le trou de la deuxième qui glisse hors du canevas.

{% include animations/2025-06-20.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  box-shadow:
    -5vw -5vw 0 5ch             /* début de la première ombre */
    var(--s,                    /* html : pas de --s, donc le repli sert */
      inset#EEB850,             /* fin de l'ombre jaune, puis une virgule */
      5pc 0                     /* début de l'ombre bleue */
    )
    inset#6592CF;               /* fin de la dernière ombre, en bleu */
  * {                           /* body, dans html */
    margin: 30%60;              /* 280 × 60px, à partir de (60 ; 120) */
    --s:                        /* vide : ni repli, ni virgule */
```

## Comment ça marche

### 1. Deux boîtes et une page blanche

`*` vise html et body. Le `*` imbriqué ne vise que ce qui se trouve dans un autre élément, donc body mais pas html. head et la balise `<style>` sont visés aussi, mais ils ne sont pas affichés.

html n'a pas de marge et prend les 400 × 300px du canevas. La page n'a pas de doctype, elle est donc en mode quirks, et `60` sans unité est lu comme 60px. Les `30%` se comptent sur la largeur, même pour le haut et le bas : 30 % de 400 font 120px. body remplit la hauteur qui reste, 300 − 2 × 120 = 60px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 60 à 340 | 120 à 180 | 280 × 60px |

Aucune boîte n'a de fond. Le blanc, c'est la page elle-même.

### 2. Une règle, deux listes

`var(--s,…)` lit la variable `--s`. Si elle n'existe pas, c'est la valeur de repli qui sert : tout ce qui suit la première virgule. Ce repli peut contenir d'autres virgules, et c'est le cas ici.

Sur html, `--s` n'existe pas. Le repli s'insère, et sa virgule coupe la liste en deux. Voici ce que mon Chrome calcule, dans l'ordre :

1. `-20px -20px 0 40px`, interne, `#EEB850` ;
2. `80px 0`, interne, `#6592CF`.

Sur body, `--s:` déclare une valeur vide. Une variable vide existe bel et bien : le repli ne sert pas, et `var()` ne laisse rien. La virgule, le jaune et le `5pc 0` disparaissent. Le début et la fin de la liste se rejoignent en une seule ombre :

1. `-20px -20px 0 40px`, interne, `#6592CF`.

Les quatre mêmes premières valeurs servent au jaune sur html et au bleu sur body.

### 3. Le cadre jaune

Une ombre interne peint l'intérieur de sa boîte, sauf un trou. Au départ, le trou est aussi grand que la boîte. L'étalement le réduit de chaque côté, et les décalages le déplacent.

`5ch` fait 40px dans mon Chrome. Le trou de html fait donc 400 − 2 × 40 = 320px de large et 300 − 2 × 40 = 220px de haut. `5vw` fait 5 % de 400px : 20px. Les deux `-5vw` déplacent le trou vers la gauche et vers le haut. Le cadre fait alors 20px d'épaisseur à gauche et en haut, et 60px à droite et en bas.

### 4. La barre verticale

La deuxième ombre de html n'a pas d'étalement. `1pc` fait 16px, donc `5pc` déplace son trou de 80px vers la droite. Il reste une bande bleue de x = 0 à x = 80, sur toute la hauteur.

La première ombre d'une liste est peinte par-dessus les autres. Le cadre jaune couvre les 20 premiers pixels de la bande, son haut et son bas. Ce qui reste va de x = 20 à x = 80, et de y = 20 à y = 240.

### 5. La barre horizontale

Sur body, le même étalement de 40px est trop grand pour le trou : 60 − 2 × 40 est négatif. Il n'y a plus de trou, et l'ombre remplit tout body. Avec un étalement de 25px, une fente de 10px de haut resterait ouverte, de y = 125 à y = 135.

body est peint après html. Il couvre la bande bleue de x = 60 à x = 80, bleu sur bleu, et il s'arrête à x = 340, juste là où le jaune commence.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| rectangle | 20 à 340 | 20 à 240 | 320 × 220px |
| barre verticale | 20 à 80 | 20 à 240 | 60 × 220px |
| barre horizontale | 20 à 340 | 120 à 180 | 320 × 60px |
| blanc, en haut | 80 à 340 | 20 à 120 | 260 × 100px |
| blanc, en bas | 80 à 340 | 180 à 240 | 260 × 60px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite une deuxième liste. Avec un `box-shadow` sur `*`, un autre sur body (`inset 5in 0#6592CF`) et sans variable, la même image prend 112 caractères. Avec le bleu déplacé dans `color:6592CF`, écrit une seule fois, elle en prend 111.
- Le `--s:` vide coûte 5 caractères avec son point-virgule. Sans lui (90 caractères), body reçoit les deux ombres de html, devient jaune, et 16 800 pixels changent.
- html et body partagent des morceaux de la liste : les quatre premières valeurs au début, et `inset#6592CF` à la fin. Seul `inset#EEB850,5pc 0` est réservé à html.
- Un fond ne peut pas remplacer l'ombre de body. html n'en a pas, celui de body irait donc à tout le canevas. Avec `background:#6592CF` à la place de la deuxième liste (101 caractères), 58 400 pixels changent.
- Le jaune doit venir avant le bleu sur html. Avec deux listes séparées et l'ordre inversé, la bande bleue couvre le cadre à gauche, et 10 800 pixels changent.
- `-5vw` prend un caractère de moins que `-20px`, et il est là deux fois : avec `-20px -20px`, la même image prend 97 caractères. Avec `40px` pour `5ch`, ou `80px` pour `5pc`, elle en prend 96.
- `30%60` se passe d'espace, car le `%` sépare déjà les deux valeurs. Avec `120 60`, la même image prend 96 caractères.
- Pas d'espace avant un `#`. Avec un espace devant chaque couleur, la même image prend 97 caractères.
- Rien n'est fermé à la fin, même pas la variable vide. Avec `}}</style>` en plus, la même image prend 105 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc partout légèrement décalées : ses aplats sont `#edb850`, `#6591ce` et `#fefefe`. Pour comparer, j'associe chaque pixel à la plus proche des trois couleurs du code. Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère alors de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, 75 200 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
