---
title: "Des tirets huit fois plus longs : deux barres et trois blocs en 94 caractères"
ref: 2026-02-05
permalink: /fr/2026/02/05/des-tirets-huit-fois-plus-longs/
description: "Comment une bordure en tirets sur html et body, étirée 8 fois sur body, dessine les blocs et les barres de la cible CSS Battle du 5 février 2026."
target: /assets/targets/2026-02-05.png
target_url: https://cssbattle.dev/play/gyCD4AiJr7sBs8OWsvhR
colors: ["#e25c57", "#3f4869"]
player: levito
chars: 94
score: 763.29
match: 100
code: |
  <style>*{margin:55%45;border:5ch dashed#E25C57;*{margin:9%30-221;scale:88%8;background:#3F4869
---

La cible du 5 février montre trois blocs rouge saumon alignés en bas, sur un fond bleu ardoise. Deux barres verticales descendent du bord haut. Elles s'arrêtent là où les blocs commencent, juste au-dessus des deux espaces qui les séparent. Veit Lehmann dessine le tout avec une seule bordure en tirets, sur html et sur body. Les tirets de html sont les blocs. Ceux de body, étirés à 8 fois leur longueur, sont les barres.

La **Vue large** montre jusqu'où va body, au-dessus et en dessous du canevas. Avec les **Couleurs pédagogiques**, html et body ont chacun leur couleur.

{% include animations/2026-02-05.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: 55% 45;               /* pour html : 220px et 45px */
  border: 5ch dashed #E25C57;   /* 40px */
  * {                           /* body, pas html */
    margin: 9% 30 -221;         /* 20,7px, 30px, -221px */
    scale: 88% 8;               /* moins large, et 8 fois plus haut */
    background: #3F4869         /* finit sur le canevas */
```

## Comment ça marche

### 1. Deux boîtes, deux règles

Le code n'écrit aucun élément à dessiner. Le navigateur crée html, head et body, et met le `<style>` dans head. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body dedans.

- `*` désigne tout : html et body reçoivent la bordure en tirets.
- Le `*` placé dedans veut dire `* *`, un élément dans un autre. html est laissé de côté. body reçoit sa propre marge, le `scale` et le fond.

### 2. html : une boîte faite de deux bordures

Une marge en % se calcule sur la largeur du conteneur, même pour la marge du haut. Pour html, 55 % de 400px font 220px. Le `45` n'a pas d'unité : la page n'a pas de doctype, elle est donc en mode quirks, et une marge sans unité est en px.

- En largeur, il reste 400 - 45 - 45 = 310px pour html.
- En hauteur, html commence à y = 220. L'intérieur fait 0px de haut (la section 4 y revient), il ne reste donc que les bordures : 40 + 40 = 80px.

Dans mon Chrome, `5ch` vaut 40px. La boîte va de y = 220 à y = 300, exactement le bas du canevas.

### 3. Trois tirets, trois blocs

Sur mon rendu, un tiret de la bordure du haut fait 80px de long, deux fois l'épaisseur de la bordure. Trois tirets tiennent dans les 310px, avec deux trous de 35px : 80 + 35 + 80 + 35 + 80 = 310.

La bordure du bas a les mêmes tirets, juste sous ceux du haut. Deux tirets de 40px l'un sur l'autre font un bloc de 80 × 80px. Les bordures de gauche et de droite de html ne font que 80px de long, et un seul tiret remplit chacune d'elles. Elles sont dans les deux blocs des bouts et ne changent rien.

Les trois blocs vont de x = 45 à 125, de 160 à 240 et de 275 à 355. Je mesure les mêmes bords sur la cible.

### 4. body : une marge qui le rend plus haut

L'intérieur de html fait 310 - 40 - 40 = 230px de large. Pour body, 9 % font donc 20,7px en haut. Avec 30px de chaque côté, body fait 170px de large.

La marge du bas est de -221px, et elle rend body plus haut. En mode quirks, body s'étire pour que sa hauteur et ses marges, ensemble, remplissent l'intérieur de html. Cet intérieur fait 0px de haut, body fait donc 221 - 20,7 = 200,3px de haut. Avec un doctype et les unités qu'il impose, je mesure 80px pour body : rien que ses deux bordures.

body reçoit la même bordure en tirets. Ses côtés gauche et droit font 200,3px de long : un tiret de 80px en haut, un trou de 40,3px, un tiret de 80px en bas.

### 5. 88 % en largeur : la largeur des barres

`scale:88%8` prend deux valeurs : 0,88 en largeur, et 8 en hauteur. body garde son centre, en (200 ; 380,8), 80,8px sous le canevas.

En largeur, body passe de 170 à 149,6px, de x = 125,2 à x = 274,8. Ses bordures de gauche et de droite passent de 40 à 35,2px. Elles sont maintenant presque aussi larges que les trous de html, et juste au-dessus d'eux.

### 6. 8 fois plus haut : un tiret, puis un trou

En hauteur, body passe de 200,3 à 1602,5px, de y = -420,4 à y = 1182,1. Ses tirets et ses trous sont aussi 8 fois plus longs. De chaque côté :

- Le premier tiret fait 640px de long et s'arrête à y = 220 sur mon rendu. Ses 220 derniers px sont dans le canevas : c'est une barre.
- Le trou qui suit fait 322px de long, jusqu'à y = 542. Il couvre tout le bas du canevas, body ne peint donc rien sur la rangée de blocs.

La bordure du haut de body est 8 fois plus épaisse, 320px, et finit à y = -100. Celle du bas commence à y = 862. Les deux sont hors du canevas.

### 7. Un fond qui quitte body

html n'a pas de fond, le navigateur prend donc celui de body et en peint tout le canevas. body lui-même ne le peint plus. C'est important : body est devant html et recouvre le bloc du milieu. Si je donne à html un fond à lui, body peint de nouveau le sien, et le bloc du milieu disparaît.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une seule bordure dessine les cinq formes. Aucune largeur et aucune hauteur n'est écrite.
- `scale` fait deux choses. Avec `1 8` à la place de `88%8` (93 caractères), les barres font 40px de large et sont trop écartées, et 7 480 pixels changent. Sans `scale` du tout (83 caractères), il n'y a plus de barres au-dessus des blocs, et 17 170 pixels changent.
- Les trous comptent autant que les tirets. Avec `solid` (93 caractères), les deux espaces entre les blocs se remplissent, et 5 600 pixels changent.
- Le fond n'est pas dans la deuxième règle par hasard. Dans la première, le code fait aussi 94 caractères, mais le bloc du milieu est caché, et 6 400 pixels changent.
- -221 règle l'endroit où les barres s'arrêtent. Avec `-222`, elles s'arrêtent à y = 216, et 288 pixels changent. Avec `-220`, elles descendent une ligne trop bas, et 70 pixels changent.
- `9%` tombe sur 20,7px, et un `%` se passe d'espace après lui. Avec `21` à la place (95 caractères), 70 pixels changent. Avec `8%` (94 caractères), les barres s'arrêtent à y = 208, et 864 pixels changent.
- Le `*` imbriqué est une façon courte de dire body. Avec `body{`, la même image prend 97 caractères. Avec `&{` (94 caractères), html est concerné aussi, et 34 202 pixels changent.
- `5ch` fait un caractère de moins que `40px`, `55%` se passe d'espace après lui, et `88%` est aussi court que `.88` mais se passe d'espace lui aussi. Avec `40px`, `55% 45` ou `.88 8`, la même image prend 95 caractères.
- Le signe moins et le `#` se passent d'espace devant eux. Avec `30 -221` ou `dashed #E25C57`, la même image prend 95 caractères.
- En mode quirks, les marges se passent d'unité. Avec `45px` et `30px -221px`, la même image prend 101 caractères. L'espace est obligatoire dans ce cas : `30px-221px` n'est pas valide.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 104 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 880 pixels s'écartent de la cible, avec la même règle que dans les notes de golf. Ce sont quatre colonnes de 220 pixels, une le long de chaque bord vertical des deux barres. La cible a des pixels entiers à cet endroit : les barres vont de x = 125 à 160 et de 240 à 275. Celles du code vont de 125,2 à 160,4 et de 239,6 à 274,8, les pixels du bord mélangent donc les deux couleurs. Tout le reste est identique, couleurs comprises.

La page fait 1 182px de haut, bien plus que le canevas. Si votre navigateur affiche des barres de défilement qui prennent de la place, l'image se déplace : avec des barres de 15px, le bloc de droite s'arrête à x = 340 au lieu de 355, et les barres rouges s'arrêtent au-dessus des blocs, sans toucher leurs coins. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
