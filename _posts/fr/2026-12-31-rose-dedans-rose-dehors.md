---
title: "Rose dedans, rose dehors : deux gouttes en 169 caractères"
lang: fr
ref: 2026-12-31
permalink: /fr/2026/12/31/rose-dedans-rose-dehors/
description: "Comment un seul dégradé, lu à 4 % puis à 4 % de 4 %, dessine les deux gouttes aux couleurs échangées de la cible CSS Battle du 31 décembre 2026."
target: /assets/targets/2026-12-31.png
target_url: https://cssbattle.dev/play/cF2b9lCyA39qeFMY80Bo
colors: ["#d512", "#e0477d", "#3b2c85"]
player: evanliomain
chars: 169
score: 679.9
match: 100
code: |
  <p><style>*{margin:150 130;*{margin:-60 80;padding:60;scale:-1;border-radius:50%0 50%50%;font:4%a}background:#d512 radial-gradient(#e0477d 34em,#3b2c85 0 860em,#e0477d 0
---

La cible du 31 décembre, ce sont deux gouttes côte à côte, les pointes à l'opposé l'une de l'autre : une rose avec un disque violet dedans, une violette avec un disque rose dedans. Je dessine les deux avec la même règle et le même dégradé : rose, violet, rose. Seule la taille de police change. Le `body` est à 4 % de la taille normale et montre les deux premières couleurs. Le paragraphe est à 4 % de ces 4 %, et il montre les deux dernières.

Gardez la **vue large** : le paragraphe commence hors du canevas. Avec les **couleurs pédagogiques**, une loupe montre ce qu'il reste du premier rose à la fin.

{% include animations/2026-12-31.html lang=page.lang %}

## Le code, aéré

```css
<p>
<style>
* {                               /* html, body et p */
  margin: 150 130;                /* html : 140 × 0 */
  * {                             /* body et p */
    margin: -60 80;
    padding: 60;                  /* 120 × 120 */
    scale: -1;                    /* demi-tour */
    border-radius: 50% 0 50% 50%; /* une goutte, pointe en haut à droite */
    font: 4% a                    /* 0,64px, puis 0,0256px */
  }
  background: #d512 radial-gradient(
    #e0477d 34em,                 /* rose */
    #3b2c85 0 860em,              /* violet */
    #e0477d 0                     /* rose à nouveau */
```

## Comment ça marche

### 1. Une liste, deux tailles de police

Tous les rayons du dégradé sont en `em`, donc ils suivent la taille de police de chaque boîte. `font:4%a` est un pourcentage de la police du parent, et il se cumule d'un niveau à l'autre : 16px sur `html`, 0,64px sur le `body`, 0,0256px sur le `<p>`.

| | `1em` | Le premier rose s'arrête à `34em` | Le violet s'arrête à `860em` |
| --- | --- | --- | --- |
| `body` | 0,64px | 21,8px | 550px |
| `<p>` | 0,0256px | 0,9px | 22px |

Une goutte fait 120px de large, et son coin pointu est à 85px du centre. Sur le `body`, on voit un disque rose de 22px, puis du violet jusqu'aux bords : le dernier rose est trop loin. Sur le `<p>`, le premier rose n'est qu'un point, puis vient un disque violet de 22px, et le dernier rose remplit tout le reste. Les couleurs sont échangées, et je n'écris rien en double pour les deux boîtes.

### 2. Un fond sans hauteur

Le dégradé est écrit dans le premier `*`, donc `html` le reçoit aussi. Et le fond de `html` est peint sur tout le canevas. À 16px, `34em` vaut 544px : le canevas devrait être tout rose.

Les marges l'évitent. 150px en haut et 150px en bas prennent les 300px du canevas, donc `html` fait 140px de large et 0px de haut. Le dégradé se dessine dans une tuile de la taille de cette boîte. Sans hauteur, pas de tuile, et rien à répéter. La couleur, elle, n'a pas besoin de tuile : `#d512` couvre seule le canevas. J'ai vérifié avec un seul pixel de hauteur : le canevas devient rose.

### 3. Deux carrés qui ne prennent pas de place

Le `body` et le `<p>` sont vides. `padding:60` de chaque côté fait un carré de 120 × 120. Les marges de `-60` en haut et en bas reprennent exactement ces 120px, donc `html` garde sa hauteur de 0.

À gauche, la marge est de 80px. `html` commence à x = 130, donc le `body` commence à 210. C'est la place de la goutte de droite.

### 4. Un demi-tour pour aller à gauche

Le `<p>` part du contenu du `body`, un point en (270, 150). Avec ses 80px, il va de x = 350 à 470, en grande partie hors du canevas.

`scale:-1` retourne une boîte de gauche à droite et de haut en bas, ce qui fait un demi-tour autour de son centre. Quand le `body` tourne, le `<p>` tourne avec lui et arrive de l'autre côté, de 70 à 190. C'est la place de la goutte de gauche.

### 5. Les pointes suivent

Le `border-radius` laisse le coin en haut à droite pointu. Le `body` tourne une fois, et sa pointe passe en bas à gauche. Le `<p>` tourne deux fois, une fois avec le `body` et une fois tout seul : sa pointe revient en haut à droite. C'est ce que demande la cible.

## Notes de golf

- `#d512` est un orange foncé à 13 % d'opacité. Sur la page blanche, il donne le crème de la cible, à un niveau près sur deux canaux, avec deux caractères de moins que `#fbe8e0`.
- `34em` et `860em` ne sont pas exactement dans un rapport de 25. Ce n'est pas nécessaire : l'un règle le disque rose du `body`, l'autre le disque violet du `<p>`.
- `a` est le nom d'une police qui n'existe pas. `font` veut un nom après la taille, et une lettre suffit.
- Pas d'espace après `%` : `50%0 50%50%` et `4%a`.
- Dans le dégradé, `0` veut dire « juste là où la couleur d'avant s'arrête ». Les bords sont nets.
- Le code s'arrête à `#e0477d 0` : ni `)`, ni `}`, ni `</style>`.

## Si vous l'essayez chez vous

Zoomez sur la goutte de gauche : le premier rose est toujours là, un point de moins de 2px de large au milieu du disque violet. Le site donne quand même 100 %.
