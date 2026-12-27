---
title: "Deux ombres autour d'une boîte invisible : un viseur en 119 caractères"
lang: fr
ref: 2026-12-26
permalink: /fr/2026/12/26/deux-ombres-autour-d-une-boite-invisible/
description: "Comment html, le body et deux ombres décalées dessinent un carré entre deux équerres, avec un zoom qui raccourcit tous les nombres, dans la cible CSS Battle du 26 décembre 2026."
target: /assets/targets/2026-12-26.png
target_url: https://cssbattle.dev/play/dSdIrfe4V4DveRxjhZdM
colors: ["#1d3557", "#e63976", "#dce8f2"]
player: evanliomain
chars: 119
score: 728.67
match: 100
code: |
  <body bgcolor=1d3557><style>&{zoom:3.32;margin:22%44q;background:#58b3;box-shadow:-8q -8q 0 1q#1d3557,8q 8q 0 1q#e63976
---

La cible du 26 décembre ressemble à un viseur : un carré bleu marine entre deux équerres, une marine en haut à gauche et une rose en bas à droite, sur un fond bleu très clair. Je la dessine avec les deux boîtes que toute page possède déjà. Le `body` est le carré. `html` est l'espace clair autour, et ses deux ombres dépassent de chaque côté pour faire les équerres.

Avec les **couleurs pédagogiques**, on voit la boîte de `html`, qui ne se distingue pas du fond sur le canevas.

{% include animations/2026-12-26.html lang=page.lang %}

## Le code, aéré

```css
<body bgcolor=1d3557>        /* marine : le carré du centre */
<style>
& {                          /* html */
  zoom: 3.32;
  margin: 22% 44q;           /* un carré de 124 */
  background: #58b3;         /* bleu à 20 % : le fond clair */
  box-shadow:
    -8q -8q 0 1q #1d3557,    /* équerre marine, vers le haut et la gauche */
    8q 8q 0 1q #e63976;      /* équerre rose, vers le bas et la droite */
}
```

## Comment ça marche

### 1. html, un carré de 124

`&`, en dehors de toute autre règle, vise `html`. Le canevas fait 400 × 300, et la page n'a pas de doctype : elle tourne en mode quirks, où `html` remplit la hauteur que ses marges lui laissent.

Une marge en % se compte toujours sur la largeur, même en haut et en bas. `22%` vaut 88px : il reste 300 − 88 − 88 = 124 de haut.

Les côtés utilisent `44q`. Un `q` vaut 0,945px : `44q` font 41,57px, et le zoom les porte à 138,02px. Il reste 400 − 138,02 − 138,02 = 123,97 de large.

Le zoom ne change pas la marge en % : j'ai mesuré la même hauteur, 124, avec et sans lui. Les deux sens se règlent donc séparément.

### 2. Le body, un carré de 71

Le `body` garde sa marge de 8px par défaut. Le zoom la porte à 26,56px de chaque côté. En mode quirks, le `body` remplit aussi la hauteur de `html` : il mesure 70,9 × 70,9, au centre de `html`. Chrome le cale sur des pixels entiers, et il est peint de 165 à 235, comme dans la cible.

Le carré du centre ne coûte donc ni marge ni taille, seulement sa couleur.

### 3. Un fond qui sert deux fois

`bgcolor` peint le `body` en marine. Seul, il peindrait tout : quand `html` n'a pas de fond, le navigateur donne celui du `body` au canevas entier. J'ai retiré `background:#58b3` pour vérifier, et le canevas devient bien marine.

Avec `background:#58b3`, le canevas prend la couleur de `html`, et le marine reste dans le `body`.

`#58b3` est l'écriture courte de `#5588bb33` : un bleu opaque à 20 %. Sur la page blanche, j'ai mesuré `#dde7f1`. La cible est à `#dce8f2` : un niveau d'écart sur chaque canal, et le site compte 100 %.

### 4. Deux ombres, deux équerres

Chaque ombre est une copie du carré de 124. La première part de 25,10px vers le haut et la gauche, la seconde de 25,10px vers le bas et la droite. Une ombre n'est jamais peinte sous sa propre boîte : chaque carré perd la partie que `html` recouvre. Il reste un L.

La quatrième valeur, `1q`, est l'étalement. Elle agrandit l'ombre de 3,14px de chaque côté, et règle les équerres avec le décalage :

| | Calcul | Résultat | Cible |
| --- | --- | --- | --- |
| Épaisseur d'une barre | 25,10 + 3,14 | 28,23px | 28px |
| Retrait au bout d'une barre | 25,10 − 3,14 | 21,96px | 22px |

Le retrait est la distance entre le bout d'une barre et le bord de `html`. Deux inconnues, deux valeurs : le décalage et l'étalement suffisent.

Les deux ombres se croisent, mais seulement sous `html`, là où rien n'est peint. Leur ordre n'a pas d'importance.

### 5. Pourquoi 3.32

Le zoom multiplie trois choses d'un coup : les marges de côté, la marge par défaut du `body` et les ombres. Grâce à lui, `8q` tient lieu de 25px et `1q` de 3px. Et 8 × 3,32 donne la marge qu'il faut au carré du centre.

## Notes de golf

- Aucune balise pour les formes : `html` et le `body` suffisent. `<body>` n'est écrit que pour porter `bgcolor`.
- `bgcolor=1d3557` se passe de `#` et de guillemets.
- `22%44q` : un `%` termine une valeur, pas besoin d'espace.
- `8q` et `1q` sont plus courts que `25px` et `3px`, grâce au zoom.
- `1q#1d3557` : le `#` commence aussi une nouvelle valeur, sans espace.
- `#58b3` fait 5 caractères, `#dce8f2` en fait 7.
- La règle n'est pas fermée.

## Si vous l'essayez chez vous

Les bords extérieurs des équerres ne tombent pas sur des pixels entiers : l'écart va jusqu'à 0,24px. Dans mon Chrome, ça donne une ligne de pixels un peu floue autour d'elles. Le site compte 100 % pour ce code.
