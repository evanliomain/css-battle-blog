---
title: "Une hauteur de ligne nulle : un anneau et un quart de disque en 127 caractères"
ref: 2026-03-14
permalink: /fr/2026/03/14/une-hauteur-de-ligne-nulle/
description: "Comment un seul dégradé radial, partagé par html et body, donne la cible CSS Battle du 14 mars 2026 : un anneau bleu ouvert et un quart de disque dans l'ouverture."
target: /assets/targets/2026-03-14.png
target_url: https://cssbattle.dev/play/LSMLqJCma0O0S1rAqGeo
colors: ["#f5e3b5", "#328fc1"]
player: selenit
chars: 127
score: 719.23
match: 100
code: |
  <style>*{background:radial-gradient(1q at 10lh 180q,#F5E3B5 3.9lh,#328FC1 0 106q,#F5E3B5)5vw -5vw;*{margin:-5%0 150 200;font:0'
---

La cible du 14 mars montre un anneau bleu sur fond crème. Il lui manque le quart en haut à droite, et un quart de disque est posé dans l'ouverture, un peu plus loin du centre. Ilya Streltsyn dessine les deux avec le même dégradé radial, sur html et sur body. Le dégradé est mesuré en `lh`, la hauteur d'une ligne de texte. Sur body, cette hauteur vaut 0 : l'anneau perd son trou et son centre part à gauche.

Les **Couleurs pédagogiques** permettent de distinguer le fond de html de celui de body, et la **Vue large** montre la partie de body au-dessus du canevas.

{% include animations/2026-03-14.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  background: radial-gradient(
    1q at 10lh 180q,             /* centre : 180px sur html, 0 sur body */
    #F5E3B5 3.9lh,               /* trou : 70,2px sur html, 0 sur body */
    #328FC1 0 106q,              /* bleu jusqu'à 100,2px */
    #F5E3B5                      /* crème partout ailleurs */
  ) 5vw -5vw;                    /* 20px à droite, 20px vers le haut */
  * {                            /* body, mais pas html */
    margin: -5% 0 150 200;       /* haut, droite, bas, gauche */
    font: 0 '                    /* lh = 0 */
```

## Comment ça marche

### 1. Trois couleurs autour d'un point

Sur html, la police est celle par défaut : 16px, avec une hauteur de ligne normale. Dans mon Chrome, une ligne fait alors 18px de haut, donc `1lh` vaut 18px. `1q` est un quart de millimètre, soit 0,945px.

- Le centre est à `10lh 180q` : 180px depuis la gauche, 170,1px depuis le haut.
- Le crème va jusqu'à `3.9lh`, à 70,2px du centre.
- `#328FC1 0 106q` compte pour deux arrêts bleus, l'un à 0 et l'autre à 106q. Un arrêt ne peut pas passer avant le précédent, le 0 est donc repoussé à 70,2px. Le passage du crème au bleu est net. Le bleu continue ensuite jusqu'à 106q, soit 100,2px.
- Le dernier crème n'a pas de position. Par défaut, il est à 100 %, au bord du cercle. Le cercle a un rayon de `1q`, moins d'un pixel, cet arrêt est donc repoussé à 106q. Ce bord est net lui aussi.

On obtient un anneau de 30px d'épaisseur.

### 2. Un décalage de 20px

`5vw -5vw` est la position du fond. `5vw`, c'est 5 % de la largeur du canevas : 20px. L'image va 20px à droite et 20px vers le haut, et le centre de l'anneau est maintenant en (200 ; 150,1).

L'image est aussi grande que html, 400 × 300px. Une fois déplacée, elle ne couvre plus les 20px de gauche ni les 20px du bas. Mais un fond se répète : des copies de l'image remplissent ces bandes, et on n'y voit que leur partie crème.

### 3. La boîte de body

`margin:-5%0 150 200` tourne dans le sens des aiguilles d'une montre à partir du haut. Les nombres sans unité sont des pixels, car les pages de CSS Battle n'ont pas de doctype et sont en mode quirks.

- À gauche, 200 : body commence au milieu du canevas. Sa largeur est de 400 − 200 = 200px.
- En bas, 150 : body s'arrête à y = 300 − 150 = 150.
- En haut, −5 % : une marge en % est toujours une part de la largeur, ici 5 % de 400px. body commence à y = −20.

En mode quirks, body remplit aussi la hauteur de html. Sa boîte fait 200 × 170px, de (200 ; −20) à (400 ; 150).

### 4. font:0'

`font` a besoin d'une taille et d'un nom de police. La taille est 0. Le nom est une apostrophe qui ouvre une chaîne, et le code s'arrête là. À la fin du code, CSS ferme la chaîne tout seul. Le nom est une chaîne vide, et la déclaration est valide : dans mon Chrome, body reçoit une taille de police de 0 et un nom de police vide.

La hauteur de ligne reste `normal`, mais pour une police de 0px elle vaut 0. `lh` vaut donc 0 sur body. html n'est pas touché, car seul body a ce `font`.

### 5. Le même dégradé sur body

Le fond n'est écrit qu'une fois, mais chaque élément le lit avec son propre `lh` :

| | html | body |
| --- | --- | --- |
| Taille de l'image | 400 × 300 | 200 × 170 |
| `10lh` | 180px | 0 |
| `3.9lh` | 70,2px | 0 |
| `106q` | 100,2px | 100,2px |
| Centre sur le canevas, après le décalage | (200 ; 150,1) | (220 ; 130,1) |

Sur body, le premier crème s'arrête à 0 et le bleu commence à 0. Il n'y a plus de trou : c'est un disque plein.

Son centre est à 0 depuis la gauche et à 170,1px depuis le haut, dans une image de 170px de haut. C'est le coin en bas à gauche. Seul le quart en haut à droite du disque est dans l'image.

### 6. Deux bandes cachent l'anneau

body est peint par-dessus html. Le décalage s'applique aussi à son fond, il reste donc une bande de 20px à sa gauche et une autre en bas. Les copies de l'image les remplissent de crème. Elles couvrent l'anneau et laissent un espace autour du quart de disque.

Pour le vérifier, j'ai ajouté `no-repeat` (137 caractères). Les bandes deviennent transparentes : on voit l'anneau à travers celles de body, et celles de html deviennent blanches.

### 7. Le canevas

Le fond de html va sur tout le canevas. body a aussi un fond, mais il reste dans sa boîte, car html en a déjà un. Quand je cache body, un anneau complet apparaît sur le canevas.

## Notes de golf

- Le quart de disque coûte `;font:0'` et les marges, mais aucune couleur et aucun second dégradé. Sans `;font:0'` (119 caractères), body montre des morceaux d'un second anneau, et 11 290 pixels changent.
- L'apostrophe non fermée est ici le nom de police le plus court. Avec `font:0''` ou `font:0 a`, la même image prend 128 caractères. Avec `font-size:0`, elle en prend 131, et avec `line-height:0`, 133. Sans nom, `font:0` (126 caractères) n'est pas valide : l'image est la même que sans `font`.
- `10lh` doit être en `lh`. Avec `180px` (128 caractères), html ne change pas, mais le centre reste à 180px de la gauche sur body, et 16 541 pixels changent.
- `3.9lh` aussi. Avec `74q` (125 caractères), le trou fait 69,9px sur les deux éléments : le quart de disque devient un quart d'anneau, et 3 934 pixels changent. `4lh` (125 caractères) garde le quart de disque, mais le trou de l'anneau fait 72px, et 603 pixels changent.
- `#328FC1 0 106q` n'écrit le bleu qu'une fois pour deux arrêts. Avec `#328FC1 0,#328FC1 106q`, la même image prend 135 caractères. Sans le 0 (125 caractères), le crème se fond dans le bleu, et 19 837 pixels changent.
- `1q` donne un cercle, et c'est plus court que `circle`. Avec `circle at` (131 caractères), le dernier arrêt est au coin le plus éloigné de l'image. Le bleu s'efface lentement, et 88 478 pixels changent.
- `5vw -5vw` ne peut pas être en %. Avec `5%-5%` (124 caractères), rien ne bouge : le pourcentage s'applique à la place qui reste entre la boîte et l'image, et il n'y en a pas. 20 403 pixels changent. Avec `20px -20px`, la même image prend 129 caractères.
- L'espace dans `5vw -5vw` est nécessaire. `5vw-5vw` (126 caractères) est lu comme un seul nombre avec une unité étrange, la déclaration est ignorée, et le canevas est blanc.
- `-5%0` n'a pas besoin d'espace, car `%` termine le nombre. Avec `-20 0`, la même image prend 128 caractères.
- La marge du haut compte. Avec `0 0 150 200` (126 caractères), body et son image font 150px de haut. Le disque est 20px plus bas et ses 20 derniers pixels sont coupés : 1 989 pixels changent.
- `background` est dans la règle `*`. Écrit seulement dans la règle imbriquée (127 caractères aussi), il passe de body au canevas : l'anneau disparaît, il reste un demi-disque, et 33 259 pixels changent.
- La fin du code ferme tout. Avec `'}}</style>`, la même image prend 138 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 552 pixels ne sont pas identiques à la cible. Ils sont tous sur les bords ronds : 273 à l'extérieur de l'anneau, 199 à l'intérieur, 80 sur le quart de disque. Mon rendu n'a que deux couleurs, sans lissage entre elles. Dans la cible, 466 de ces pixels ont une couleur intermédiaire. Les bords droits sont au même endroit. Le juge de CSS Battle donne au code 100 % de ressemblance.
