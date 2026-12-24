---
title: "Aucun fond, huit ombres : deux croissants et un disque coupé en 139 caractères"
ref: 2025-04-26
permalink: /fr/2025/04/26/aucun-fond-huit-ombres/
description: "Comment une seule liste de quatre ombres, partagée par html et body, peint tous les pixels de la cible CSS Battle du 26 avril 2025."
target: /assets/targets/2025-04-26.png
target_url: https://cssbattle.dev/play/c29cz9hPNzRT3nTtLPsD
colors: ["#282828", "#ea3323"]
player: levito
chars: 139
score: 706.34
match: 100
code: |
  <style>*{margin:25%190;box-shadow:inset 0 0 0 16q#282828,-5vw 0,5vw 0,0 0 0 1in#282828;color:EA3323;*{zoom:2;margin:-5-25;border-radius:1in
---

La cible du 26 avril montre deux croissants rouge vif sur un fond gris anthracite, de chaque côté d'un anneau sombre. Dans l'anneau, un petit disque rouge est coupé en deux par une barre verticale sombre. Veit Lehmann ne déclare aucun fond. html et body partagent une liste de quatre ombres, et ces ombres peignent tout, même le gris du canevas. body est un anneau, devant, et on voit html à travers son trou.

Les **Couleurs pédagogiques** permettent de distinguer les huit ombres, et la **Vue large** montre jusqu'où la dernière dépasse du canevas.

{% include animations/2025-04-26.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: 25%190;               /* html : 20 × 100px, au centre */
  box-shadow:
    inset 0 0 0 16q#282828,     /* 1. gris, dans la boîte */
    -5vw 0,                     /* 2. une copie rouge à gauche */
    5vw 0,                      /* 3. une copie rouge à droite */
    0 0 0 1in#282828;           /* 4. gris, tout autour */
  color: EA3323;                /* le rouge des ombres 2 et 3 */
  * {                           /* body */
    zoom: 2;                    /* double toutes ses longueurs */
    margin: -5-25;              /* 120 × 120px, dépasse de html */
    border-radius: 1in          /* le plus rond possible : un disque */
```

## Comment ça marche

### 1. Deux boîtes au centre

Le navigateur ajoute html, head et body autour de la balise `<style>`. head et style ne sont pas affichés. Il reste html et body.

Le `*` extérieur vise les deux. Le `*` intérieur ne vise que les éléments placés dans un autre : sa règle s'applique à body, pas à html. Elle vient après la première, body prend donc la marge `-5-25`.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge sans unité y est lue en pixels, et les deux boîtes remplissent la hauteur disponible.

- html : `25%` fait 25 % des 400px du canevas, donc 100px. 400 − 2 × 190 = 20px de large, 300 − 2 × 100 = 100px de haut.
- body : `zoom:2` double ses marges, qui passent à -10px et -50px. 20 + 2 × 50 = 120px de large, 100 + 2 × 10 = 120px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 190 à 210 | 100 à 200 | 20 × 100px |
| body | 140 à 260 | 90 à 210 | 120 × 120px |

Avec le zoom, `border-radius:1in` fait 192px. C'est trop grand pour body : le navigateur réduit ce rayon à 60px, la moitié du côté. body est un disque.

### 2. Une liste, deux tailles

Chaque boîte a les quatre ombres. Le zoom double celles de body :

| | html | body |
| --- | --- | --- |
| 1. intérieure, `16q` | 15,12px | 30,24px |
| 2 et 3. copies, `5vw` | 20px | 40px |
| 4. élargie, `1in` | 96px | 192px |

`5vw` fait 5 % de la largeur du canevas, mais cette longueur est doublée aussi : sur body, `-5vw` donne exactement la même image que `-20px`.

Les ombres 2 et 3 n'ont pas de couleur. Elles prennent celle du texte, `color`. `EA3323` n'a pas de `#` : le mode quirks l'accepte.

### 3. html fait la barre et le rouge du disque

L'ombre intérieure fait 15,12px d'épaisseur de chaque côté, et html n'a que 20px de large. Elle remplit toute la boîte : c'est la barre sombre.

Les deux copies de html sont juste à côté : l'une de x = 170 à x = 190, l'autre de x = 210 à x = 230. Ce sont des bandes rouges de 100px de haut.

La quatrième ombre est un rectangle gris autour du tout, de x = 94 à x = 306 et de y = 4 à y = 296.

### 4. body est un anneau au trou transparent

body vient après html, ses ombres sont donc peintes par-dessus. Son ombre intérieure fait 30,24px d'épaisseur. Elle laisse un trou rond de 120 − 2 × 30,24 = 59,52px de large.

body n'a pas de fond, et une ombre extérieure n'est jamais peinte sous sa propre boîte. Rien de body ne se trouve donc dans le trou, et on y voit html : une bande rouge, la barre sombre, une bande rouge. Le bord du trou leur donne leurs côtés ronds. L'anneau cache le reste, y compris les bouts des bandes.

### 5. Les croissants sont les restes de deux disques

Les deux copies de body sont des disques rouges de 60px de rayon, centrés à x = 160 et x = 240. Chacun est coupé par la boîte de body, où aucune ombre extérieure n'est peinte. Il reste un croissant de chaque côté, de 40px d'épaisseur au milieu.

### 6. Le canevas est peint par une ombre

La quatrième ombre de body part d'un disque de 60px de rayon et s'élargit de 192px. C'est encore un disque, de 252px de rayon. Le centre du canevas est à 250px de ses coins : tout est couvert, avec 2px de marge.

Dans une liste d'ombres, la première est au-dessus. Le gris vient en dernier, il reste donc derrière les croissants.

Il couvre aussi la quatrième ombre de html, sauf à un endroit. Dans mon Chrome, l'anneau et les ombres extérieures ne se rejoignent pas parfaitement le long du bord de body, et on devine ce qu'il y a derrière. Sans la quatrième ombre de html, c'est le blanc de la page, et 400 pixels changent légèrement.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| croissants | 100 à 180, 220 à 300 | 90 à 210 |
| anneau, à l'extérieur | 140 à 260 | 90 à 210 |
| petit disque | 170 à 230 | 120 à 180 |
| barre | 190 à 210 | dans le disque |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `zoom:2` permet aux deux boîtes de partager une seule liste. Sans le zoom, avec une deuxième liste pour body, et ses marges et ses ombres doublées à la main, la même image prend 199 caractères.
- Sans `zoom:2;` (132 caractères), body fait 70 × 110px et sa dernière ombre ne couvre plus le canevas. 64 157 pixels changent.
- La dernière ombre remplace un fond. Sans elle (122 caractères), le canevas est blanc, et 99 957 pixels changent.
- `1in` suffit tout juste pour les coins. Avec `2cm` (139 caractères aussi), le rayon ne fait que 211,2px, et 7 245 pixels changent.
- L'ordre compte. Avec la dernière ombre placée avant les deux rouges (139 caractères aussi), elle les couvre, et 11 432 pixels changent.
- Le rouge est écrit une seule fois, dans `color`. Écrit dans les deux ombres à la place, la même image prend 140 caractères.
- `EA3323` marche sans son `#`. Avec le `#`, la même image prend 140 caractères.
- `16q` prend un caractère de moins que `15px`. Avec `15px` (140 caractères), le trou fait 60px de large, et 192 pixels changent sur son bord.
- `5vw` prend un caractère de moins que `20px`. Avec `20px` dans les deux ombres, la même image prend 141 caractères.
- `25%` est aussi long que `100`, mais le nombre suivant peut toucher le `%`. Avec `100 190`, la même image prend 140 caractères.
- `-5-25` se passe d'espace : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 140 caractères.
- body a besoin de ses deux marges. Avec `margin:-5` (136 caractères), il ne fait que 40px de large, et 14 678 pixels changent.
- La deuxième règle est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 141 caractères.
- Pas d'espace avant le `#` des deux gris. Avec ces deux espaces, la même image prend 141 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 149 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 151 pixels diffèrent de la cible. Ils sont tous sur les bords des formes rondes, à moins de 1px de la courbe. Les côtés de la barre sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 48 289 pixels changent. Ajouter `px` et le `#` ne suffit pas : html et body ne remplissent plus la hauteur, les deux font 0px de haut, et 18 822 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
