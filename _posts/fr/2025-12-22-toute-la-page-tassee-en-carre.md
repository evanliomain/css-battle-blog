---
title: "Toute la page tassée en carré : deux carrés mordus en 115 caractères"
ref: 2025-12-22
permalink: /fr/2025/12/22/toute-la-page-tassee-en-carre/
description: "Comment la page elle-même, tassée en carré, ses deux ombres et un body agrandi deviennent les deux carrés mordus de la cible CSS Battle du 22 décembre 2025."
target: /assets/targets/2025-12-22.png
target_url: https://cssbattle.dev/play/L7GbFcLzQxnefKaDh4zJ
colors: ["#fef6e2", "#ed736e"]
player: emohdaziz
chars: 115
score: 733.67
match: 100
code: |
  <stYle>*{background:#fef6e2}&{color:ED736E;scale:.3.4;box-shadow:26lh 9lh,-26lh -9lh;*{border-radius:50%;scale:1.74
---

La cible du 22 décembre montre deux carrés corail sur un fond crème, l'un contre le bord gauche, l'autre contre le bord droit. Au milieu, un grand disque de la couleur du fond mord un coin de chacun. Mohamed Ali n'utilise aucune balise pour les formes. La page elle-même est tassée en carré, ses deux ombres sont les carrés corail, et body est le disque.

Les **Couleurs pédagogiques** montrent le disque : dans les vraies couleurs, on ne voit que ses deux morsures.

{% include animations/2025-12-22.html lang=page.lang %}

## Le code, aéré

```css
<stYle>
* {                          /* html et body */
  background: #fef6e2;
}
& {                          /* html */
  color: ED736E;             /* la couleur des ombres */
  scale: .3 .4;              /* 400 × 300 devient 120 × 120 */
  box-shadow:
    26lh 9lh,                /* le carré de droite */
    -26lh -9lh;              /* le carré de gauche */
  * {                        /* body */
    border-radius: 50%;      /* une ellipse */
    scale: 1.74;             /* plus grande que html */
```

## Comment ça marche

### 1. Deux boîtes

Seuls html et body sont affichés. La balise style est dans le head, qui reste caché.

La page n'a pas de doctype, elle est donc en mode quirks, et les deux boîtes remplissent la hauteur de la fenêtre. html mesure 400 × 300px. body a par défaut une marge de 8px de chaque côté, il mesure donc 384 × 284px. Les deux ont leur centre en (200 ; 150), le milieu du canevas.

Le fond de html couvre tout le canevas. Son échelle ne le réduit pas : quand je donne un fond vert à html, le vert va jusqu'aux quatre bords.

### 2. Une page carrée

Un `&` hors de toute autre règle vise la racine de la page, html. `scale:.3.4` contient deux nombres, .3 pour la largeur et .4 pour la hauteur. Le second point suffit à les séparer.

html rétrécit autour de son centre : 400 × 0,3 = 120, et 300 × 0,4 = 120. Le rectangle de la fenêtre devient un carré de 120px, de (140 ; 90) à (260 ; 210).

### 3. Deux copies du carré

Une ombre sans flou ni étalement est une copie de la boîte. Dans mon Chrome, `1lh`, la hauteur d'une ligne, vaut ici 18px. `26lh 9lh` fait donc 468px vers la droite et 162px vers le bas.

L'échelle de html s'applique aussi à ses ombres et à leurs décalages. Les copies sont donc aussi des carrés de 120px, et elles se rapprochent :

| | avant l'échelle | après |
| --- | --- | --- |
| `26lh` | 468px | 140,4px |
| `9lh` | 162px | 64,8px |

J'obtiens ces deux carrés :

| ombre | x | y |
| --- | --- | --- |
| `-26lh -9lh` | -0,4 à 119,6 | 25,2 à 145,2 |
| `26lh 9lh` | 280,4 à 400,4 | 154,8 à 274,8 |

Sur la cible, le carré de gauche s'arrête à x = 120 et va de y = 25 à 145. Celui de droite commence à x = 280 et va de y = 155 à 275.

Les ombres ne donnent pas de couleur. Elles prennent celle du texte, `ED736E`.

### 4. Une ellipse qui devient un disque

`border-radius:50%` fait de body une ellipse, aussi large et aussi haute que sa boîte. Deux échelles s'appliquent ensuite, la sienne et celle de html :

- largeur : 384 × 1,74 × 0,3 = 200,45px
- hauteur : 284 × 1,74 × 0,4 = 197,66px

C'est presque un cercle. Le petit écart vient de la marge de 8px : elle retire la même longueur à la largeur et à la hauteur, body n'a donc pas tout à fait les proportions de html. Sur la cible, les morsures suivent un cercle de 100px de rayon, centré sur le canevas.

### 5. Les morsures

body est dans html, il est donc peint par-dessus les ombres de html. Il a la couleur du fond. Là où il recouvre un carré, il semble le découper.

Le disque est plus large que le carré de html, et le cache entièrement. La morsure de gauche va de (119,6 ; 91) à (99,9 ; 145,2). Celle de droite est la même après un demi-tour.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule échelle fait trois choses : elle rend la page carrée, elle ramène les ombres dans le canevas, et elle rend body presque rond. Sans elle (104 caractères), les ombres et le bord de body sont tous hors du canevas, et il ne reste que du crème.
- `.3.4` se passe d'espace. Avec un espace, la même image prend 116 caractères.
- `lh` donne des longueurs courtes. Avec `468px 162px,-468px -162px`, la même image prend 121 caractères. Avec `117vw 54vh,-117vw -54vh`, elle en prend 119.
- Le corail est écrit une seule fois, dans `color`. Avec `#ED736E` à la fin de chaque ombre à la place, la même image prend 116 caractères.
- `ED736E` n'a pas de `#` : le mode quirks l'accepte dans `color`. Avec le `#`, la même image prend 116 caractères.
- `*` donne le fond à html et à body. Avec le fond sur html seulement (113 caractères), body est transparent, les morsures disparaissent, et 1 586 pixels changent.
- `50%` suit la forme de la boîte. `9in` est aussi court, mais il donne le même rayon dans les deux sens. L'ellipse devient une boîte aux bouts ronds, et 494 pixels changent.
- `1.74` a besoin de ses deux décimales. Avec `1.7` (114 caractères), le disque mesure 195,84 × 193,12px, et 496 pixels changent. Avec `1.8` (114 caractères), 717 pixels changent.
- `&` prend trois caractères de moins que `html` : avec `html`, la même image prend 118 caractères.
- Les règles sont imbriquées. Avec `}*>*{` pour body, la même image prend 117 caractères. Avec `}body{`, elle en prend 118.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 125 caractères.

## Si vous l'essayez chez vous

Le crème de la cible est `rgb(254 246 227)`, à un niveau de celui du code, `rgb(254 246 226)`. Dans mon Chrome (version 159 au moment d'écrire), 95 151 pixels diffèrent donc de la cible, dont 90 517 d'un seul niveau. 705 pixels diffèrent de plus de 20 niveaux, 89 au plus. 682 d'entre eux sont à moins de 1px du bord d'une forme.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 8px de haut, et la couleur est ignorée : il ne reste des carrés qu'une fine ligne noire, et 28 175 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
