---
title: "Même disque, autres couleurs : un carré et un cercle en 123 caractères"
lang: fr
ref: 2026-12-30
permalink: /fr/2026/12/30/meme-disque-autres-couleurs/
description: "Comment un seul dégradé radial fixe, peint par html puis par le body avec d'autres couleurs, dessine le carré et le disque de la cible CSS Battle du 30 décembre 2026."
target: /assets/targets/2026-12-30.png
target_url: https://cssbattle.dev/play/cU7agbqpGoBslUfvEleI
colors: ["#ffc145", "#1d4866", "#f15b45", "#db75"]
player: emohdaziz
chars: 123
score: 723.86
match: 100
code: |
  <style>*{margin:20 80 55 45;*{--a:#ffc145,74Q,#1d4866}background:5ch 5ch fixed radial-gradient(1Q,var(--a,#f15b45,74Q,#db75
---

La cible du 30 décembre, c'est un carré bleu nuit et un disque rouge sur un fond crème. Le disque est centré sur le coin en bas à droite du carré, et le quart qu'ils partagent est jaune. Mohamed Ali ne dessine jamais ce quart. La page peint un disque rouge sur du crème, puis le `body`, qui est le carré, peint le même disque au même endroit avec deux autres couleurs : jaune sur bleu.

Gardez les **couleurs pédagogiques** pour voir les deux boîtes, `html` et le `body`, et l'endroit où chacune mettrait son disque sans `fixed`.

{% include animations/2026-12-30.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                            /* html et body */
  margin: 20 80 55 45;         /* haut, droite, bas, gauche, en px */
  * {                          /* le body seul */
    --a: #ffc145,              /* jaune */
         74Q,
         #1d4866               /* bleu */
  }
  background:
    5ch 5ch                    /* 40px à droite, 40px en bas */
    fixed                      /* placé depuis la fenêtre, pas depuis la boîte */
    radial-gradient(1Q,
      var(--a,                 /* le body lit --a, html lit la suite : */
        #f15b45,               /* rouge */
        74Q,                   /* 69,9px */
        #db75                  /* crème, une fois sur du blanc */
```

## Comment ça marche

### 1. Un disque au bord net

Le dégradé a deux couleurs, avec une longueur entre les deux : `#f15b45,74Q,#db75`. Une longueur seule est une indication : elle dit où placer le milieu du mélange.

Ici, il n'y a pas de mélange du tout. Le dégradé est un cercle de rayon `1Q`, donc sa dernière couleur devrait être à 0,94px. L'indication, à 74Q, est bien plus loin, et un dégradé ne revient jamais en arrière : la dernière couleur est poussée à 74Q elle aussi. L'indication et la dernière couleur sont au même point, donc le rouge reste uni jusqu'à 74Q = 69,9px, et l'autre couleur commence là.

### 2. Une image de la taille de la fenêtre

Avec `fixed`, le dégradé ne dépend plus de la boîte qui le porte. Son image prend la taille de la fenêtre, 400 × 300, et son centre est en (200, 150).

`5ch 5ch` est la position de cette image. Dans la police par défaut, `ch` vaut 8px : l'image se décale de 40px dans les deux sens, et le centre du disque arrive en (240, 190). L'image se répète, donc les bandes de 40px libérées en haut et à gauche sont crème aussi. Les disques des copies restent hors du canevas.

### 3. Une marge, deux boîtes

`*` donne la même marge à `html` et au `body` :

| Boîte | Gauche | Haut | Droite | Bas | Taille |
| --- | --- | --- | --- | --- | --- |
| fenêtre | 0 | 0 | 400 | 300 | 400 × 300 |
| `html` | 45 | 20 | 320 | 245 | 275 × 225 |
| `body` | 90 | 40 | 240 | 190 | 150 × 150 |

Le `body` est le carré de la cible. La boîte de `html`, elle, ne se voit jamais : le fond de `html` couvre toujours tout le canevas.

### 4. Deux disques au même endroit

Les deux boîtes ont le même fond. Sans `fixed`, chacune le placerait depuis ses propres bords : le disque de `html` serait centré en (222,5 ; 172,5), celui du `body` en (205 ; 155). Avec `fixed`, les deux sont en (240, 190), et c'est aussi le coin en bas à droite du `body`. Le `body` ne montre que la partie du disque qui est dans sa boîte : un quart.

### 5. Deux paires de couleurs

`var(--a, …)` veut dire « prends `--a`, ou ce qui suit la première virgule s'il n'existe pas ». Le `*` imbriqué ne vise qu'un élément placé dans un autre : le `body` reçoit `--a`, `html` non. `html` peint du rouge sur du crème, le `body` peint du jaune sur du bleu, par-dessus.

La variable contient plus qu'une couleur : elle porte toute la liste, `#ffc145,74Q,#1d4866`.

## Notes de golf

- `#db75` est une couleur avec de la transparence : `#ddbb77` à un tiers. Sur la page blanche, elle donne le crème de la cible, qui prendrait sept caractères avec `#f3e8d2`.
- Une seule marge suffit pour les deux boîtes, car `fixed` coupe le lien entre la marge de `html` et le disque. `45` est donc simplement la moitié des 90px qu'il faut au `body` à gauche, et les trois autres valeurs marchent pareil.
- `1Q` fait deux choses en deux caractères : il impose un cercle, et il est assez petit pour donner le bord net.
- `74Q` vaut 69,92px, avec un caractère de moins que `70px`.
- Les marges n'ont pas d'unité : sans doctype, le navigateur les lit en pixels.
- `background` vient en dernier, après la règle imbriquée. Le code peut s'arrêter à `#db75` : ni `))`, ni `}`, ni `</style>`.
