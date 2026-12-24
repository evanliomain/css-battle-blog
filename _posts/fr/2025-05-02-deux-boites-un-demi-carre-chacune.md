---
title: "Deux boîtes, un demi-carré chacune : trois carrés violets en 132 caractères"
ref: 2025-05-02
permalink: /fr/2025/05/02/deux-boites-un-demi-carre-chacune/
description: "Comment body et p, deux boîtes placées au même endroit, partagent deux ombres et dessinent les trois carrés violets de la cible CSS Battle du 2 mai 2025."
target: /assets/targets/2025-05-02.png
target_url: https://cssbattle.dev/play/cfWM4kCUiWEe9UzkOrtG
colors: ["#fefaed", "#9a5dcb"]
player: melody
chars: 132
score: 713.68
match: 100
code: |
  <p><style>&{background:#fefaed;margin:62 152;*{height:80;color:9a5dcb;border-radius:0 25%;box-shadow:inset -5ch 0,5pc 5pc;scale:-1 1
---

La cible du 2 mai montre trois carrés violets sur un fond crème. L'un est en haut, au centre. Les deux autres sont plus bas, un de chaque côté, et le touchent par un coin. Chaque carré a deux coins arrondis. melody les dessine avec deux boîtes, body et p, placées au même endroit et qui partagent les deux mêmes ombres. Une ombre fait un carré du bas, l'autre fait la moitié du carré du haut. Un miroir envoie les ombres de body à gauche, et un deuxième renvoie celles de p à droite.

Les **Couleurs pédagogiques** montrent quelle boîte peint quoi.

{% include animations/2025-05-02.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide */
<style>
& {                             /* html */
  background: #fefaed;          /* le canevas */
  margin: 62 152;               /* 8px de moins que 70 et 160 */
  * {                           /* body et p */
    height: 80;                 /* deux boîtes de 80 × 80px */
    color: 9a5dcb;              /* la couleur des ombres */
    border-radius: 0 25%;       /* 20px, en haut à droite et en bas à gauche */
    box-shadow:
      inset -5ch 0,             /* la moitié droite de la boîte */
      5pc 5pc;                  /* une copie 80px à droite, 80px plus bas */
    scale: -1 1                 /* un miroir gauche-droite */
```

## Comment ça marche

### 1. Deux boîtes au même endroit

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. En dehors de toute autre règle, `&` vise html. Le `*` imbriqué vise tout ce qui est dans html. head et style ne sont pas affichés, il donne donc ses styles à deux boîtes visibles : body, et p à l'intérieur.

html a des marges de 62px en haut et de 152px sur les côtés. body garde sa marge par défaut de 8px, qui s'ajoute : il commence à x = 152 + 8 = 160 et y = 62 + 8 = 70. Sa largeur est de 400 − 2 × 160 = 80px, et `height:80` en fait un carré.

p a aussi une marge par défaut, en haut et en bas. La page n'a pas de doctype, elle est donc en mode quirks, et dans ce mode celle du haut ne fait pas descendre p. Dans mon Chrome, p est exactement sur body.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 152 à 248 | 62 à 238 | 96 × 176px |
| body | 160 à 240 | 70 à 150 | 80 × 80px |
| p | 160 à 240 | 70 à 150 | 80 × 80px |

Aucune des deux boîtes n'a de fond. Tout le violet vient de leurs ombres.

### 2. Deux coins opposés

`border-radius:0 25%` a deux valeurs. La première est pour les coins en haut à gauche et en bas à droite, qui restent à angle droit. La deuxième est pour les coins en haut à droite et en bas à gauche : 25 % de 80px, soit 20px.

### 3. Une ombre intérieure pour une demi-boîte

Une ombre `inset` peint l'intérieur de la boîte, sauf un trou qui a la forme de la boîte. `-5ch 0` décale ce trou vers la gauche. Dans mon Chrome, `5ch` fait 40px. Le trou quitte le côté droit de la boîte, et la moitié droite est peinte.

Le trou a lui aussi des coins arrondis. Son coin en haut à droite laisse l'ombre dépasser un peu le milieu, le long du bord du haut : jusqu'à 20px, la moitié de la largeur du trou qui reste dans la boîte.

### 4. Une ombre extérieure pour un carré du bas

`5pc` fait 5 × 16 = 80px, la taille de la boîte. La deuxième ombre est une copie entière de la boîte, 80px à droite et 80px plus bas. Elle touche la boîte par un coin. Elle a les mêmes coins arrondis : en haut à droite et en bas à gauche.

Les ombres n'ont pas de couleur à elles, elles prennent donc celle de `color`. `9a5dcb` n'a pas de `#` : le mode quirks l'accepte pour cette propriété.

### 5. Un miroir, puis deux

`scale:-1 1` retourne une boîte de gauche à droite, autour de son milieu. Ici, le milieu est à x = 200 pour les deux boîtes.

- body est retourné une fois. Son carré du bas passe à gauche, et son ombre `inset` peint la moitié gauche. Les coins arrondis changent aussi de côté : ils sont maintenant en haut à gauche et en bas à droite.
- p est dans body, le miroir de body le retourne donc aussi. Son propre miroir s'ajoute. Deux miroirs s'annulent : son carré du bas est à droite, son ombre `inset` peint la moitié droite, et ses coins arrondis sont en haut à droite et en bas à gauche.

### 6. Deux moitiés font un autre carré

Le carré du haut est partagé. body peint sa moitié gauche, arrondie en haut à gauche et à angle droit en bas à gauche. p peint sa moitié droite, arrondie en haut à droite et à angle droit en bas à droite. Ensemble, elles donnent un carré arrondi seulement en haut, une forme qu'aucune des deux boîtes n'a.

La petite partie que chaque ombre peint au-delà du milieu tombe sur la moitié de l'autre boîte, dans la même couleur.

Sur la cible, je mesure :

| carré | x | y | coins arrondis |
| --- | --- | --- | --- |
| haut | 160 à 240 | 70 à 150 | en haut à gauche, en haut à droite |
| gauche | 80 à 160 | 150 à 230 | en haut à gauche, en bas à droite |
| droite | 240 à 320 | 150 à 230 | en haut à droite, en bas à gauche |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les deux ombres sont écrites une fois, pour deux boîtes. Sans p (129 caractères), il manque le carré de droite et la moitié droite de celui du haut, et 9 333 pixels changent.
- Le miroir aussi est écrit une seule fois. Sans lui (121 caractères), p peint exactement la même chose que body. Il manque le carré de gauche, celui du haut est à moitié vide, et 9 423 pixels changent.
- `scale:-1 1` est court. Avec `transform:scaleX(-1)`, la même image prend 142 caractères. Avec `scale:-1` (130 caractères), body est aussi retourné de haut en bas : son carré du bas part en haut à gauche, et 11 995 pixels changent.
- L'ombre `inset` doit s'arrêter au milieu. Avec `-5pc` à la place de `-5ch` (132 caractères aussi), chaque boîte peint son carré entier. Chacune remplit le coin que l'autre arrondit, le carré du haut a quatre coins à angle droit, et 247 pixels changent.
- Avec `25%` tout seul (130 caractères), tous les coins sont arrondis, et 657 pixels changent.
- Les marges de html comptent sur les 8px de body. Avec `margin:70 160` et un `margin:0` dans la règle imbriquée, la même image prend 141 caractères.
- Le fond est seulement sur html. Dans la règle imbriquée (132 caractères aussi), celui de p cache presque tout ce que body peint dans le carré du haut, et 3 010 pixels changent.
- `color` donne sa couleur aux deux ombres. Avec la couleur écrite dans chaque ombre, où elle a besoin de son `#`, la même image prend 133 caractères.
- `color` se passe du `#`. Avec lui, la même image prend 133 caractères. `background` en a besoin : sans lui (131 caractères), la déclaration est ignorée et le canevas est blanc.
- `5ch` prend un caractère de moins que `40px`, `25%` un de moins que `20px`, et `5pc` un de moins que `80px`. En changer une seule donne la même image en 133 caractères.
- La deuxième règle est imbriquée. Écrite après la première, avec `}* *{`, la même image prend 134 caractères.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 138 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 142 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son fond est `#fefaee`, pas `#fefaed`. Quand je range chaque pixel avec la plus proche des deux couleurs, 34 pixels diffèrent de mon rendu, dans Chrome 159. Ils sont tous sur les bords des coins arrondis, à moins de 1px des courbes. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges, la hauteur et la couleur sont ignorées, et il ne reste plus de violet : 18 779 pixels changent. Ajouter `px` et le `#` ne suffit pas : la marge du haut de p compte alors, les trois carrés descendent de 8px, et 4 079 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
