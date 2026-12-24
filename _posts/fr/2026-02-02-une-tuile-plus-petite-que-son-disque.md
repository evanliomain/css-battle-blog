---
title: "Une tuile plus petite que son disque : une barre à trois trous sur un pied en 150 caractères"
ref: 2026-02-02
permalink: /fr/2026/02/02/une-tuile-plus-petite-que-son-disque/
description: "Comment html et body, avec un dégradé commun et une bordure très épaisse, dessinent la cible CSS Battle du 2 février 2026."
target: /assets/targets/2026-02-02.png
target_url: https://cssbattle.dev/play/Hy5YY324M8yRCQ20oCYb
colors: ["#2b2a4a", "#ba463e"]
player: emohdaziz
chars: 150
score: 695.76
match: 100
code: |
  <style>*{border-radius:2in;background:7%/30%radial-gradient(1Q,#2b2a4a,5vw,#ba463e);margin:-180-60 130}&{margin:90 160-20;border-top:50vw solid#ba463e
---

La cible du 2 février montre une forme rouge brique sur un fond bleu nuit : une barre horizontale aux bouts ronds, percée de trois trous ronds, avec un dôme au-dessus et un pied au-dessous. Mohamed Ali la dessine sans aucune balise, avec html et body seulement. Les deux reçoivent le même dégradé, un disque bleu sur du rouge. Sur html, la tuile est plus petite que le disque : toute la page est bleue. Sur body, la tuile est plus grande, et les disques deviennent les trois trous.

Avec les **Couleurs pédagogiques**, la bordure de html, le fond de body et le disque ont chacun leur couleur.

{% include animations/2026-02-02.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                               /* html et body */
  border-radius: 2in;             /* réduit à 40px sur les deux */
  background: 7% / 30%            /* position / largeur d'une tuile */
    radial-gradient(1Q, #2b2a4a, 5vw, #ba463e); /* disque de 20px */
  margin: -180 -60 130            /* pour body : la barre */
}
& {                               /* html */
  margin: 90 160 -20;             /* une boîte de 80 × 230px */
  border-top: 50vw solid #ba463e  /* 200px : le dôme et le pied */
```

## Comment ça marche

### 1. Deux boîtes, deux règles

Il n'y a aucune balise dans la page, à part `<style>`. Elle se place dans le head, qui n'est pas affiché. Il reste deux boîtes : html, et body dedans.

La règle `*` s'applique aux deux. Ensuite, `&`, au premier niveau, désigne l'élément racine : html. Il a un poids nul, comme `*`, mais il vient après, donc sa marge gagne. html garde le rayon et le fond de la règle `*`. body ne reçoit que la règle `*`.

### 2. html fait le dôme et le pied

Les marges de html lui laissent 400 - 160 - 160 = 80px de large. La page n'a pas de doctype, html s'étire donc pour remplir la hauteur de la fenêtre, marges comprises. La marge du bas est de -20px : html fait 300 - 90 + 20 = 230px de haut. Il va de y = 90 à 320, et les 20 derniers pixels sont sous le canevas.

Sa bordure du haut fait `50vw`, soit 200px. Elle descend jusqu'à y = 290. Les 30px qui restent dessous sont l'intérieur de html.

`2in` font 192px. Deux rayons pareils ne tiennent pas dans 80px de large, le navigateur les réduit donc tous dans la même proportion, jusqu'à 40px. Le haut de html devient un demi-cercle : c'est le dôme. Le reste de la bordure est le pied.

Les coins du bas sont arrondis aussi, mais seulement à partir de y = 280, et la bordure s'arrête à 290. Le pied perd 1,3px de chaque côté, tout en bas.

### 3. Un dégradé plus grand que son cercle

`1Q` est un quart de millimètre, 0,945px. Une seule longueur fait du dégradé un cercle de ce rayon. Le bleu est à 0 %, et le rouge à 100 %, donc à 0,945px.

Entre les deux couleurs, `5vw` est tout seul. Ce n'est pas la position d'une couleur, c'est une indication : l'endroit où le mélange est à moitié bleu, à moitié rouge. Il est à 20px du centre, bien plus loin que la fin du cercle. Une position ne peut pas venir avant la précédente, le rouge passe donc à 20px lui aussi. L'indication et le rouge sont au même endroit, et il ne reste aucune place pour un mélange.

Le résultat est un disque bleu de 20px de rayon, au bord net, avec du rouge tout autour.

### 4. Les mêmes 30 %, deux tuiles

`7%/30%` donne la position et la largeur de la tuile. Sa hauteur n'est pas indiquée, c'est donc celle de la boîte. Les deux dépendent de l'élément. La bordure ne compte pas.

- Pour html, l'intérieur fait 80 × 30px. La tuile fait 24 × 30px. Ses coins sont à 19,2px de son centre, moins que les 20px du disque. Le rouge n'a pas de place : toute la tuile est bleue.
- Pour body, qui fait 200 × 80px, la tuile fait 60 × 80px. Le disque tient dedans, avec du rouge autour.

### 5. Une page bleue

Le fond de l'élément racine est peint sur tout le canevas. La première tuile se place à l'intérieur de html, juste sous la bordure, et elle se répète dans toutes les directions. Toutes les tuiles sont bleues, la page est donc bleue, sans motif visible.

Pour voir les tuiles, j'ai remplacé `5vw` par `4vw`, soit 16px. Les coins de chaque tuile deviennent rouges, et de petits losanges rouges apparaissent sur toute la page, tous les 24px en largeur et tous les 30px en hauteur.

### 6. body est la barre

body part de l'intérieur de html : 80 × 30px, à partir de (160 ; 290).

- Sa marge du haut, -180px, fait monter son bord supérieur à y = 110.
- Ses marges de côté, -60px, le rendent plus large que html : 80 + 60 + 60 = 200px, de x = 100 à 300.
- Sans doctype, body remplit la hauteur de html, marges comprises : 30 + 180 - 130 = 80px. Il s'arrête à y = 190.

Ici aussi, le rayon est réduit à 40px, la moitié de la hauteur : les deux bouts sont des demi-cercles. body est un enfant de html, il est donc peint devant la bordure. Il la cache de y = 110 à 190.

### 7. Les trois trous

La position en pourcentage se calcule sur la place que laisse la tuile : 7 % de 200 - 60 font 9,8px. Une tuile commence à x = 109,8, et les suivantes à 169,8 et 229,8. Les centres des disques sont à x = 139,8 ; 199,8 et 259,8, à 150px du haut.

Les tuiles se répètent des deux côtés, mais les disques suivants s'arrêteraient à x = 99,8 à gauche, et commenceraient à 299,8 à droite. La barre va de 100 à 300 : on ne voit donc que trois disques.

Ce ne sont pas de vrais trous. Ils sont peints dans le bleu de la page, devant la bordure de html.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change.

- Un seul dégradé fait deux choses parce que sa tuile est en pourcentage. Avec `60px radial-gradient` à la place de `30%radial-gradient` (152 caractères), body garde ses tuiles, mais celles de html font 60 × 30px. Le rouge apparaît entre les disques, en colonnes, et 37 940 pixels changent.
- `1Q,` donne un disque rond et net. Sans lui (147 caractères), le dégradé est aussi grand que la tuile, les couleurs se mélangent, et 14 519 pixels changent. Avec `circle,#2b2a4a 5vw,#ba463e 0` dans le dégradé, la même image prend 156 caractères.
- `5vw` fait un caractère de moins que `20px`.
- Le `7%` centre les trous. Avec `0` (149 caractères), ils se décalent de 9,8px vers la gauche, un quatrième entame le bout droit de la barre, et 2 602 pixels changent. `10px` donne 152 caractères.
- La marge du bas de html vaut bien ses 3 caractères. Sans `-20`, et avec `110` à la place de `130` (147 caractères), html est juste aussi haut que sa bordure. Son intérieur n'a pas de hauteur, et la tuile non plus. Aucun fond n'est peint sur la page, qui reste blanche, et 99 794 pixels changent.
- Avec `-1` à la place de `-20`, et `111` à la place de `130` (149 caractères), la page redevient bleue. Mais html s'arrête à y = 301, ses coins arrondis commencent donc plus haut, et ils se voient en bas du pied : 261 pixels changent.
- Un seul rayon convient aux deux boîtes parce qu'il est trop grand pour elles. `2in` fait un caractère de moins que `40px`. `50%` a la même longueur que `2in`, mais il donne des ellipses, et 3 437 pixels changent.
- L'ordre des règles compte. Avec la règle `&` en premier, le code a la même longueur, mais la marge de `*` gagne aussi sur html, et 97 211 pixels changent.
- `*` atteint html et body. Avec `&>*` (152 caractères), seul body reçoit le rayon et le fond. Le navigateur prend alors le fond de body pour la page : il n'y a plus de barre, les coins de html sont carrés, et 7 853 pixels changent.
- `&` fait 3 caractères de moins que `html`, qui en donne 153.
- `50vw` fait un caractère de moins que `200px`.
- Un signe moins, un `#` et la lettre qui suit un `%` se passent d'espace devant eux. Avec `-180 -60`, `solid #ba463e` ou `30% radial-gradient`, la même image prend 151 caractères.
- Sans doctype, les marges se passent d'unité. Avec `-180px -60px 130px` et `90px 160px -20px`, la même image prend 164 caractères.
- Rien n'est fermé à la fin. Avec `}</style>`, la même image prend 159 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 618 pixels sont différents de la cible, avec la même règle que dans les notes de golf. Ils sont tous à moins de 1px d'un bord courbe : 294 autour des trous, 219 aux bouts de la barre, 83 sur le dôme et 22 aux deux coins du bas du pied. Dans la cible, ces deux coins ne sont pas arrondis.

Sur la cible, les trous commencent à x = 120, 180 et 240. Ceux du code commencent à 119,8 ; 179,8 et 239,8. Avec `10px` à la place de `7%`, ils sont exactement au bon endroit, et il reste 526 pixels différents. Les deux couleurs unies sont identiques.

La page fait 320px de haut, plus que le canevas. Si votre navigateur affiche une barre de défilement qui prend de la largeur, l'image est déformée : avec une barre de 15px, le pied fait 65px de large au lieu de 80, et la barre rouge 185px au lieu de 200. Le juge de CSS Battle donne 100 % au code officiel.
