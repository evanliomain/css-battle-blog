---
title: "Un anneau qui change de couleur avec la police : deux tuyaux courbés en 168 caractères"
ref: 2026-01-28
permalink: /fr/2026/01/28/un-anneau-qui-change-de-couleur/
description: "Comment une police plus petite sur body change des arches claires en U foncés dans la cible CSS Battle du 28 janvier 2026."
target: /assets/targets/2026-01-28.png
target_url: https://cssbattle.dev/play/IelG3AfXdK0yZrjmfuVV
colors: ["#b6ebe7", "#9382e4", "#5e2bb7"]
player: emohdaziz
chars: 168
score: 680.66
match: 100
code: |
  <style>*{background:radial-gradient(1Q,#b6ebe7,5vw,#9382e4 0 2.78lh,#5e2bb7 0 53Q,#b6ebe7)400%30lh/35ch 60vw;*{margin:45%40 0;box-shadow:0 32Q 0 32Q#5e2bb7;font:1ch/.5"
---

La cible du 28 janvier montre deux tuyaux violets, en miroir, sur un fond turquoise pâle. Chacun monte du bord du bas, se courbe en une arche violet clair, puis plonge dans un U violet foncé. Mohamed Ali écrit un seul fond pour html et body. body a une police deux fois plus petite, et cela suffit à changer les arches claires en U foncés.

Avec les **Couleurs pédagogiques**, les arches, body, les U et l'ombre ont chacun leur couleur. La **Vue large** montre les tuiles entières, et la partie de l'ombre qui passe sous le canevas.

{% include animations/2026-01-28.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  background: radial-gradient(
    1Q,                          /* un cercle minuscule */
    #b6ebe7,
    5vw,                         /* pâle jusqu'à 20px */
    #9382e4 0 2.78lh,            /* clair : sur html seulement */
    #5e2bb7 0 53Q,               /* foncé : jusqu'à 50,08px */
    #b6ebe7                      /* pâle au-delà */
  ) 400% 30lh / 35ch 60vw;       /* position / taille de la tuile */
  * {                            /* body */
    margin: 45% 40 0;
    box-shadow: 0 32Q 0 32Q #5e2bb7;   /* les deux barres */
    font: 1ch / .5 "             /* police deux fois plus petite */
```

## Comment ça marche

### 1. Deux boîtes, aucun élément

Le code n'a qu'un `<style>`. Le navigateur le range dans head, qui ne s'affiche pas. Il reste html et body.

Le `*` extérieur donne le fond aux deux. Le `*` intérieur se lit `* *` : tout élément placé dans un autre. html n'est dans rien, seul body reçoit donc les marges, l'ombre et la police.

### 2. Un seul texte, deux tailles

Le fond mélange des unités qui suivent la police (`lh`, `ch`) et d'autres qui n'en dépendent pas (`vw`, `Q`).

- Sur html, la police est celle par défaut. Dans mon Chrome, `1lh` fait 18px et `1ch` fait 8px.
- Sur body, `font:1ch/.5"` règle la taille de police sur le `1ch` de html, donc 8px, et la hauteur de ligne sur la moitié. `1lh` fait maintenant 4px, et `1ch` fait 4px.

| | html | body |
| --- | --- | --- |
| `2.78lh` | 50,04px | 11,12px |
| `30lh` | 540px | 120px |
| `35ch` | 280px | 140px |
| `5vw` | 20px | 20px |
| `53Q` | 50,08px | 50,08px |
| `60vw` | 240px | 240px |

### 3. Un anneau aux bords nets

`1Q` est le rayon du cercle, moins de 1px. Les arrêts sont tous donnés en longueurs, ils vont donc bien plus loin. La dernière couleur n'a pas de position. Elle se place normalement au bout du rayon, mais un arrêt ne peut pas venir avant le précédent : elle commence donc à 53Q.

- `5vw`, seul entre deux couleurs, est un repère : il déplace le milieu du fondu. La couleur suivante demande `0`, ce qui est trop tôt, elle est donc repoussée à 20px elle aussi. Il ne reste aucune place pour un fondu : tout est pâle jusqu'à 20px.
- Le `0` de la couleur foncée est repoussé de la même façon, à la fin de la couleur claire.

Sur html, la couleur claire va de 20 à 50,04px. Il ne reste que 0,04px à la foncée.

Sur body, la couleur claire devrait s'arrêter à 11,12px, mais elle ne peut pas commencer avant 20. Sa largeur est nulle. La couleur foncée prend tout l'anneau, de 20 à 50,08px.

### 4. La même position pour les deux

Avec un pourcentage, le décalage est la place libre, la boîte moins la tuile, multipliée par ce pourcentage.

- html : (400 - 280) × 4 = 480px. Les tuiles se répètent tous les 280px, il y en a donc une à x = 200 et une à x = -80. Les anneaux sont centrés à x = 60 et 340.
- body commence à x = 40 et fait 320px de large : (320 - 140) × 4 = 720px, soit x = 760. Les tuiles se répètent tous les 140px, il y en a donc une à x = 60 et une à x = 200. Les anneaux sont centrés à x = 130 et 270.

En hauteur, html commence à y = 0 et body à y = 180. `30lh` place une tuile à y = 540 pour html, et à y = 180 + 120 = 300 pour body. Une rangée fait 240px de haut, les deux boîtes ont donc une rangée de y = 60 à 300. Tous les centres sont à y = 180.

### 5. body coupe les anneaux

La marge `45%40 0` place le haut de body à 45 % de 400 = 180px, et laisse 40px de chaque côté. La page n'a pas de doctype : dans mon Chrome, body s'étire alors tout seul jusqu'à y = 300. Il fait 320 × 120px.

- Son bord haut passe juste par tous les centres. Les anneaux de body ne montrent que leur moitié basse : les deux U.
- Son fond est opaque. De x = 40 à 360, il cache la moitié basse des anneaux de html : il reste les arches.

### 6. Une ombre pour les barres

`box-shadow:0 32Q 0 32Q` n'a pas de flou. Sa dernière longueur l'agrandit de 30,24px de tous les côtés, et la deuxième la descend d'autant. Son haut reste donc à y = 180, au niveau de body.

Elle dépasse de body à gauche et à droite, de x = 9,76 à 40 et de x = 360 à 390,24, et elle continue sous le bas du canevas. Ce sont les deux barres. Elles couvrent aussi ce qui restait de la moitié basse des anneaux clairs.

### 7. Sur la cible

Les arches et les U font 30px d'épaisseur, avec un rayon extérieur de 50px et un rayon intérieur de 20px. Les arches sont centrées en (60 ; 180) et (340 ; 180), les U en (130 ; 180) et (270 ; 180). Les barres vont de x = 10 à 40 et de x = 360 à 390, et descendent à partir de y = 180.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change.

- Le fond est écrit une fois pour deux boîtes. Avec `&` à la place du premier `*` (168 caractères aussi), body n'a pas de fond : les U disparaissent, la moitié basse des anneaux clairs revient, et 9 744 pixels changent.
- Ce sont les unités qui font le tri. Avec `50px` à la place de `2.78lh` (166 caractères), les U sont clairs eux aussi, et 6 596 pixels changent. Avec `60px` à la place de `30lh` (168 caractères), les U disparaissent, et 6 612 pixels changent.
- `2.78lh` doit rester juste sous `53Q`. Avec `2.8lh` (167 caractères), les anneaux clairs vont jusqu'à 50,4px, et 116 pixels changent.
- Le `"` seul à la fin est un nom de police vide. Sans lui (167 caractères), mon Chrome ignore tout le `font` : body garde la police de html, les U disparaissent, et 6 612 pixels changent. Avec une lettre, `.5 a` a besoin d'un espace : la même image prend 169 caractères.
- La hauteur de ligne compte. Avec `font:1ch"` (165 caractères), les U quittent y = 180, et 8 860 pixels changent.
- Un arrêt à `0` évite de réécrire la position. Avec `#9382e4 5vw 2.78lh`, la même image prend 170 caractères. Avec `#5e2bb7 2.78lh 53Q`, elle en prend 173.
- `1Q` ne laisse aucune place au fondu de la dernière couleur. Sans lui (165 caractères), le dégradé s'étale sur toute la tuile, et 99 046 pixels changent.
- La marge du bas doit être à `0`. Avec `45%40` (166 caractères), le bas reçoit 45 % aussi, et body n'a plus de hauteur. L'ombre devient une bande pleine, et 16 628 pixels changent.
- `45%` se passe d'espace après lui. Avec `180 40`, la même image prend 169 caractères. C'est pareil avec un espace après `400%`, ou devant le `#` de l'ombre.
- `60vw` fait un caractère de moins que `240px`, qui donne la même image.
- `*` est court pour viser body. Avec `body` à sa place, la même image prend 171 caractères.
- Rien n'est fermé à la fin. Avec `"}}</style>`, la même image prend 179 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 700 pixels diffèrent de la cible de plus de 8 sur un canal.

- 240 sont le long des bords extérieurs des barres, en deux colonnes de 120. L'ombre dépasse de 0,24px de chaque côté. Avec `30px` à la place de `32Q` aux deux endroits (170 caractères), ces colonnes sont identiques à la cible.
- Les 460 autres sont sur les courbes. Un dessin propre avec les rayons de la cible en diffère encore sur 749 pixels, tous sur les courbes.

Les 0,04px de couleur foncée qui restent sur html se voient : 16 pixels au bord extérieur des arches sont violet foncé dans mon rendu.

La page est plus haute que le canevas. Si votre navigateur affiche une barre de défilement qui prend de la largeur, les pourcentages changent : avec une barre de 15px, les arches se décalent de 60px vers la gauche, les U aussi, et un morceau de troisième U apparaît à droite. Avec un doctype, body ne s'étire plus : même avec `40px`, il n'a pas de hauteur, et l'ombre est une bande pleine. Le juge de CSS Battle donne 100 % au code officiel.
