---
title: "Trois balises vides, trois hauteurs de ligne : une imprimante en 147 caractères"
ref: 2025-12-03
permalink: /fr/2025/12/03/trois-balises-vides-trois-hauteurs-de-ligne/
description: "Comment trois boîtes vides, faites seulement d'une bordure en lh et d'une ombre nette, dessinent l'imprimante de la cible CSS Battle du 3 décembre 2025."
target: /assets/targets/2025-12-03.png
target_url: https://cssbattle.dev/play/v72DYjuoXnGlxoqWRrtf
colors: ["#c8ad17", "#222222", "#eeeeee"]
player: emohdaziz
chars: 147
score: 698.53
match: 100
code: |
  <p><h2><h5><stYle>&{background:#c8ad17;margin:67 152;*{*{border:1.3lh solid#eee;box-shadow:0 0 0 5vw#222}h2{margin:-22-50;border-radius:12Q 12Q 0 0
---

La cible du 3 décembre montre une imprimante sur un fond jaune moutarde. Elle est gris clair, avec un épais contour foncé. Du papier dépasse en haut, le corps a deux coins arrondis, et une feuille sort en bas. Mohamed Ali la dessine avec trois balises vides : p, h2 et h5. Aucune hauteur n'est écrite. Chaque boîte n'est faite que de sa bordure, et la bordure suit la hauteur de ligne de la balise.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2025-12-03.html lang=page.lang %}

## Le code, aéré

```css
<p><h2><h5>                     /* trois boîtes vides, l'une après l'autre */
<stYle>
& {                             /* html */
  background: #c8ad17;
  margin: 67 152;               /* une colonne étroite au milieu */
  * {
    * {                         /* p, h2 et h5 */
      border: 1.3lh solid#eee;  /* 23, 36 et 19px dans mon Chrome */
      box-shadow: 0 0 0 5vw#222 /* un anneau foncé de 20px d'épaisseur */
    }
    h2 {
      margin: -22-50;           /* plus près des autres, et plus large */
      border-radius: 12Q 12Q 0 0
```

## Comment ça marche

### 1. Trois balises, jamais fermées

`<h2>` ferme le p ouvert, et `<h5>` ferme le h2 ouvert. Les trois boîtes sont donc sœurs, dans body. La balise `<style>` se retrouve dans h5, mais elle n'est pas affichée : h5 reste vide.

En dehors de toute autre règle, `&` vise html. Le premier `*` vise tout ce qui est dans html. Le second vise ce qui est dans ces éléments : p, h2, h5 et style. body n'est pas concerné, car son seul parent est html.

### 2. Une colonne de 80px

html a une marge de 152px à gauche et à droite. body garde la marge de 8px du navigateur. Il reste 400 − 2 × 152 − 2 × 8 = 80px de large, de x = 160 à x = 240.

En haut, 67 + 8 = 75px. p a une marge de 16px par défaut, mais la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, cette première marge ne compte pas, et p commence à y = 75.

### 3. Une bordure, trois hauteurs

Une boîte vide n'a pas de hauteur. Avec une bordure, celle du haut et celle du bas se touchent, et la boîte est deux fois plus haute que la bordure n'est épaisse.

`1lh` est la hauteur de ligne de l'élément. Les titres ont leur propre taille de texte, `1.3lh` change donc d'une balise à l'autre. Dans mon Chrome, je mesure :

| | taille du texte | hauteur de ligne | 1.3lh | bordure | hauteur de la boîte |
| --- | --- | --- | --- | --- | --- |
| p | 16px | 18px | 23,4px | 23px | 46px |
| h2 | 24px | 28px | 36,4px | 36px | 72px |
| h5 | 13,28px | 15px | 19,5px | 19px | 38px |

Chrome ne garde que les pixels entiers d'une bordure. Les bordures gauche et droite ont la même couleur : la boîte ressemble à un simple rectangle gris clair.

### 4. Le contour est une ombre

`box-shadow:0 0 0 5vw#222` n'a ni décalage ni flou. Sa dernière longueur, 5 % de 400px, la fait dépasser de 20px de chaque côté. Chaque boîte a donc un anneau foncé autour d'elle, et cet anneau ne prend pas de place dans la page.

### 5. h2 s'élargit et se rapproche

`-22-50` est lu comme deux valeurs, `-22` et `-50`.

- Sur les côtés, -50px élargit h2 : 80 + 2 × 50 = 180px, de x = 110 à x = 290.
- En haut, les 16px de marge de p et les -22px de h2 se combinent : 16 − 22 = -6px. h2 commence 6px au-dessus du bas de p, à y = 115.
- En bas, h5 a une marge par défaut de 22,18px. Avec les -22px de h2, il ne reste presque rien. h5 commence juste sous h2.

`12Q` fait 11,34px. Seuls les deux coins du haut de h2 sont arrondis. L'anneau suit la même courbe, en plus grand.

### 6. L'ordre des balises fait l'empilement

Les boîtes sont peintes dans l'ordre du code, chacune avec son ombre.

- L'anneau de h2 commence à y = 95. Il cache le bas de p et de son anneau. Seuls 20px du gris de p restent visibles.
- L'anneau de h5 est peint par-dessus h2. Il fait une encoche dans le bas de l'imprimante.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| papier, avec son contour | 140 à 260 | 55 à 95 | 120 × 40px visibles |
| gris du papier | 160 à 240 | 75 à 95 | 80 × 20px |
| imprimante, avec son contour | 90 à 310 | 95 à 205 | 220 × 110px |
| gris de l'imprimante | 110 à 290 | 115 à 185 | 180 × 70px |
| feuille, avec son contour | 140 à 260 | 165 à 245 | 120 × 80px |
| gris de la feuille | 160 à 240 | 185 à 225 | 80 × 40px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `1.3lh` donne trois hauteurs d'un coup. Avec `23px` pour tout le monde (146 caractères), les trois boîtes font 46px de haut, et 11 652 pixels changent. Avec `border-width:36` en plus sur h2 et `border-width:19` sur h5, la même image prend 181 caractères.
- Le choix des balises fixe les tailles. Avec h4 à la place de h5 (147 caractères aussi), la feuille fait 46px de haut, et 1 600 pixels changent. Avec h6, elle fait 32px de haut, et 1 200 pixels changent.
- `outline:5vw solid#222` prend trois caractères de moins que l'ombre. Mais les contours `outline` sont peints après toutes les boîtes : celui de p traverse l'imprimante, et 4 431 pixels changent.
- Le second `*{` laisse body de côté. Sans lui (145 caractères), body reçoit aussi une bordure et un anneau, et 28 265 pixels changent. Avec `p,h2,h5{` à la place de `*{*{`, la même image prend 151 caractères.
- Les règles sont imbriquées. Écrites côte à côte, avec `* * *{` pour les trois boîtes, la même image prend 149 caractères.
- La marge de h2 fait deux choses. Sans elle (133 caractères), h2 est aussi étroit que les autres et ne remonte pas, et 25 338 pixels changent. Avec `-22` seul (144 caractères), h2 ne fait que 124px de large, et 9 307 pixels changent.
- L'arrondi coûte 26 caractères. Sans lui (121 caractères), 520 pixels changent.
- Les trois balises ne sont pas fermées. Avec `</p>`, `</h2>` et `</h5>`, la même image prend 161 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 156 caractères. `-22-50` se passe d'espace, mais pas `-22px -50px`.
- `5vw` prend un caractère de moins que `20px`, qui donne la même image en 148 caractères.
- Pas d'espace avant les deux `#`. Avec ces espaces, la même image prend 149 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 158 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 871 pixels diffèrent de la cible. 720 d'entre eux sont sur des bords horizontaux placés 2px trop bas : le bas de l'imprimante, à l'intérieur et à l'extérieur, et le haut de la feuille, à l'intérieur et à l'extérieur. Dans mon Chrome, h2 fait 72px de haut et h5 38px. La cible montre 70px et 40px. Si je fixe les bordures à 35px pour h2 et à 20px pour h5, ces 720 pixels sont justes. Les 151 autres restent : ils sont tous sur les bords des deux coins arrondis.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 78 796 pixels changent. Avec un doctype et `px`, la marge de p compte de nouveau : toute l'imprimante descend de 8px, et 9 110 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
