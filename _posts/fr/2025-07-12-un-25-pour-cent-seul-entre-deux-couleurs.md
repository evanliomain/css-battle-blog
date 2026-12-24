---
title: "Un 25 % seul entre deux couleurs : six rectangles et deux barres en 117 caractères"
ref: 2025-07-12
permalink: /fr/2025/07/12/un-25-pour-cent-seul-entre-deux-couleurs/
description: "Comment un seul dégradé conique répété, avec un 25 % isolé entre ses deux couleurs, dessine les six rectangles et les deux barres de la cible CSS Battle du 12 juillet 2025."
target: /assets/targets/2025-07-12.png
target_url: https://cssbattle.dev/play/zGV15jqNGthtIZSLT0KV
colors: ["#504b72", "#fffbcc"]
player: almostvanished
chars: 117
score: 731.15
match: 100
code: |
  <style>&{border:solid+5ch#504B72;background:repeating-conic-gradient(at 25vw 75%,#504B72,25%,#FE03 0 50%)0 0/55vw 5pc
---

La cible du 12 juillet montre six rectangles jaune très pâle sur un fond violet-gris, en deux colonnes de trois. Au centre, deux barres fines sont à la hauteur des intervalles entre les rangées. Elles ne touchent les rectangles que par les coins. Almost Vanished dessine tout avec une seule petite tuile, répétée. Un dégradé conique coupe la tuile en quatre parties, et un `25%` écrit seul entre les deux couleurs garde des bords nets.

La **Vue large** montre la deuxième colonne de tuiles qui sort du canevas, et les **Couleurs pédagogiques** permettent de distinguer le violet de la bordure de celui du dégradé.

{% include animations/2025-07-12.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                               /* html */
  border: solid+5ch#504B72;       /* 40px dans mon Chrome */
  background:
    repeating-conic-gradient(
      at 25vw 75%,                /* le centre : 100px, 60px */
      #504B72,                    /* violet, à partir de 0 */
      25%,                        /* un repère, sans couleur à lui */
      #FE03 0 50%)                /* jaune pâle, de 25 % à 50 % */
    0 0 / 55vw 5pc                /* des tuiles de 220 × 80px */
```

## Comment ça marche

### 1. Une bordure sur la page

`&`, en dehors de toute autre règle, vise html. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit le canevas : 400 × 300px.

`5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 40px. L'intérieur de la bordure fait donc 320 × 220px, de x = 40 à 360 et de y = 40 à 260. C'est exactement le cadre des six rectangles sur la cible.

### 2. Une tuile de 220 × 80px

`55vw` fait 55 % des 400px du canevas : 220px. `5pc` fait 5 × 16 = 80px. `0 0` place la première tuile dans l'angle en haut à gauche, à l'intérieur de la bordure, en (40 ; 40). Les autres se répètent à partir de là.

### 3. Quatre parties autour d'un point

Un dégradé conique tourne autour d'un point, dans le sens des aiguilles d'une montre, en partant du haut. Ici, le point est à `25vw 75%` dans la tuile : à 100px de la gauche, et à 75 % de 80px, donc à 60px du haut. Chaque quart de tour remplit une partie de la tuile :

| quart de tour | partie de la tuile | taille | couleur |
| --- | --- | --- | --- |
| 0 à 25 % | en haut à droite | 120 × 60px | violet |
| 25 à 50 % | en bas à droite | 120 × 20px | jaune |
| 50 à 75 % | en bas à gauche | 100 × 20px | violet |
| 75 à 100 % | en haut à gauche | 100 × 60px | jaune |

La liste de couleurs ne décrit que la première moitié du tour. `repeating-` la reprend pour la seconde. Une tuile contient donc un rectangle et une barre, qui se touchent au centre du dégradé.

### 4. Le 25 % tout seul

`25%` est entre deux virgules, sans couleur. C'est un repère de transition : il déplace le milieu du fondu entre les deux couleurs qui l'entourent.

La couleur suivante a un `0`. Une position ne peut pas être plus petite que celle qui la précède, ce `0` devient donc 25 %. Le repère et le début du jaune sont au même endroit, et il ne reste aucune place pour un fondu. Le violet reste uni jusqu'à 25 %, et le jaune commence juste là. Avec `10%` à la place de `25%`, le jaune commence à 10 % du tour.

Le violet n'a pas de position, il commence donc à 0. C'est important dans un dégradé répété, car le motif va de la première position à la dernière. Avec `#504B72 25%` et sans repère, le motif va de 25 % à 50 %, et le violet n'y a plus de place : dans mon Chrome, tout l'intérieur de la bordure devient jaune.

### 5. La bordure cache le reste

Les tuiles continuent sous la bordure, des quatre côtés. Avec une bordure transparente, d'autres barres et d'autres rectangles apparaissent jusqu'aux bords du canevas.

- La deuxième colonne commence à x = 40 + 220 = 260. Seuls ses 100 premiers pixels sont à l'intérieur de la bordure : on voit le rectangle, et sa barre est cachée.
- Trois rangées font 240px de haut, et il n'y a que 220px à l'intérieur. Les 20 derniers pixels passent sous la bordure du bas, avec la troisième barre.

Il reste six rectangles et deux barres. Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| rectangles | 40 à 140, 260 à 360 | 40 à 100, 120 à 180, 200 à 260 | 100 × 60px chacun |
| barres | 140 à 260 | 100 à 120, 180 à 200 | 120 × 20px chacune |

### 6. Un jaune vif à 20 %

`#FE03` a quatre chiffres. Le dernier est l'opacité : 3/15, soit 20 %. La couleur est `#FE0`, un jaune vif. Derrière les tuiles, il n'y a que le blanc de la page. Le mélange donne un rouge de 255, un bleu de 204 et un vert de 251,6. Dans mon Chrome, les pixels jaunes sont un mélange de `#fffbcc` et de `#fffccc`. Sur la cible, le jaune est `#fffbcc`.

## Notes de golf

Mon Chrome mélange deux jaunes qui n'ont qu'un niveau d'écart. Ci-dessous, je compte donc un pixel comme changé quand il bouge de plus d'un niveau sur 255, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne le fait.

- Le repère économise deux caractères. Avec `#504B72 0 25%`, qui donne au violet ses deux positions, la même image prend 119 caractères.
- `#504B72 25%` a la même longueur que `#504B72,25%`, mais 29 600 pixels changent.
- Le `0` de `#FE03 0 50%` rend le bord net. Sans lui (115 caractères), le violet se fond dans le jaune, et 70 037 pixels changent.
- `repeating-` prend dix caractères. Avec un simple `conic-gradient` et les deux couleurs écrites une seconde fois, `,#504B72 0 75%,#FE03 0`, la même image prend 129 caractères. Sans l'un ni l'autre (107 caractères), le jaune remplit aussi la partie en bas à gauche des tuiles, et 8 000 pixels changent.
- `#FE03` prend deux caractères de moins que `#FFFBCC`, opaque, qui donne la même image en 119 caractères. `#FFC` en économiserait un de plus (116 caractères), mais c'est un autre jaune, et les 40 800 pixels jaunes changent tous.
- Le `+` de `solid+5ch` est le signe du nombre. Il sépare aussi les deux valeurs, en autant de caractères qu'un espace. Sans rien entre elles (116 caractères), `solid5ch` est un seul mot, le navigateur ignore la bordure, et 59 200 pixels changent.
- Chaque unité économise un caractère. Avec `40px` pour `5ch`, `100px` pour `25vw`, `60px` pour `75%`, `220px` pour `55vw` ou `80px` pour `5pc`, la même image prend 118 caractères.
- `0 0` a besoin de ses deux zéros. Avec `0/55vw 5pc` (115 caractères), les tuiles sont centrées en hauteur, 70px plus bas, et 16 000 pixels changent.
- La taille est dans le raccourci `background`, après la barre oblique. Avec un `background-size:55vw 5pc` à part, la même image prend 130 caractères.
- `&` prend trois caractères de moins que `html`. Avec `*`, tout aussi court, body reçoit aussi une bordure et des tuiles, et 41 728 pixels changent.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 126 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées : son fond est `#504b73`, et non `#504b72`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère alors de la cible. En valeurs exactes, 95 pixels ont plus de 10 niveaux d'écart sur 255, et aucun n'en a plus de 34.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 88px de haut. Son fond couvre toujours tout le canevas, mais sa bordure s'arrête à y = 88, et 19 200 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
