---
title: "Une demi-colonne par boîte : deux blocs bleu-vert sur du rose en 114 caractères"
ref: 2026-02-19
permalink: /fr/2026/02/19/une-demi-colonne-par-boite/
description: "Comment html et body, avec les trois mêmes ombres et un demi-tour d'écart, dessinent une colonne rose et deux rectangles bleu-vert : la cible CSS Battle du 19 février 2026."
target: /assets/targets/2026-02-19.png
target_url: https://cssbattle.dev/play/9776J6h4StVmKBy8PZhO
colors: ["#d99595", "#558c90", "#d7d7d7"]
player: emohdaziz
chars: 114
score: 734.95
match: 100
code: |
  <style>*{box-shadow:inset 5pc 0#d115,5pc 5pc#558c90,0 5pc#d115;scale:-1;margin:0}&{margin:110 120;background:#8885
---

La cible du 19 février montre une colonne rose pâle sur un fond gris clair. Deux rectangles bleu-vert en couvrent une partie : un en haut à gauche, un en bas à droite. L'image reste la même après un demi-tour. Mohamed Ali s'en sert : html et body ont la même place, la même taille et les trois mêmes ombres, mais body est à un demi-tour de html. Chaque boîte peint un rectangle bleu-vert et la moitié du rose.

Avec les **Couleurs pédagogiques**, chacune des trois ombres a sa couleur.

{% include animations/2026-02-19.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                         /* html et body */
  box-shadow:
    inset 5pc 0#d115,       /* les 80px de gauche de la boîte */
    5pc 5pc#558c90,         /* 80px à droite, 80px en bas */
    0 5pc#d115;             /* 80px en bas */
  scale: -1;                /* un demi-tour */
  margin: 0
}
& {                         /* html */
  margin: 110 120;          /* 160 × 80px */
  background: #8885         /* tout le canevas */
```

## Comment ça marche

### 1. Deux boîtes à la même place

La règle `*` vise html et body. Ensuite, `&`, au premier niveau, est l'élément racine : html. Il ne pèse rien, comme `*`, mais il vient après, donc sa marge l'emporte.

html fait 400 - 2 × 120 = 160px de large. En mode quirks, il remplit aussi la hauteur de la page : 300 - 2 × 110 = 80px. body garde `margin:0` et remplit html de la même façon. Les deux boîtes vont donc de (120 ; 110) à (280 ; 190).

### 2. Un seul gris pour tout le canevas

`#8885` a quatre chiffres : le dernier est l'opacité, 5 sur 15, donc un tiers. Le fond de l'élément racine couvre tout le canevas, et la boîte de html ne le peint pas une seconde fois. Sur le blanc de la page, ça donne `#d7d7d7` dans mon Chrome.

### 3. Trois ombres de 80px

`5pc` vaut 80px : la moitié de la largeur de la boîte, et toute sa hauteur. Aucune ombre n'est floue. Avant tout demi-tour, elles sont ici :

- `inset 5pc 0#d115` est une ombre intérieure, décalée de 80px vers la droite. Elle remplit la moitié gauche de la boîte, 80 × 80px.
- `5pc 5pc#558c90` est une copie bleu-vert de la boîte, 80px à droite et 80px plus bas.
- `0 5pc#d115` est une copie rose de la boîte, juste en dessous d'elle.

La première ombre d'une liste est au-dessus des autres : la copie bleu-vert couvre donc la moitié de la copie rose. Le bleu-vert est opaque : les 80 × 80px de rose qu'il recouvre ne se voient pas.

### 4. Un demi-tour pour html, deux pour body

`scale:-1` retourne un élément de gauche à droite et de haut en bas. C'est la même chose qu'un demi-tour autour de son centre. La boîte reste en place, et ses ombres changent de côté :

- La copie bleu-vert de html passe en haut à gauche, de (40 ; 30) à (200 ; 110). Sa copie rose passe au-dessus de la boîte, et son ombre intérieure dans la moitié droite.
- body est dans html, il tourne donc avec lui. Puis son propre `scale:-1` le retourne encore. Deux demi-tours font un tour complet : body est à l'endroit. Sa copie bleu-vert est en bas à droite, de (200 ; 190) à (360 ; 270), sa copie rose est sous la boîte, et son ombre intérieure est dans la moitié gauche.

### 5. Une colonne en deux moitiés

La colonne rose va de (120 ; 30) à (280 ; 270). En haut, on voit la copie rose de html. En bas, celle de body. Au milieu, les deux ombres intérieures se partagent la boîte : celle de body à gauche, celle de html à droite. Elles se touchent à x = 200.

`#d115` est un rouge à un tiers d'opacité. Peint deux fois au même endroit, il serait plus foncé. Ici, aucun rouge ne tombe sur un autre rouge. Toute la colonne est une seule couche de rouge sur le gris, elle a donc une seule couleur : `#d99595` pour la moitié de body dans mon Chrome, et `#da9696` pour celle de html, à 1 près par canal.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres fait six formes. Sans `scale:-1;` (105 caractères), html et body peignent les mêmes formes au même endroit : le rouge est doublé, le haut de l'image est vide, et 38 400 pixels changent.
- L'ombre inset est nécessaire. Sans `inset 5pc 0#d115,` (97 caractères), le milieu de la colonne est gris, et 12 800 pixels changent.
- L'ordre de la liste compte. Avec `0 5pc#d115` avant `5pc 5pc#558c90`, on reste à 114 caractères, mais le rouge tombe sur le bleu-vert, et 12 800 pixels changent.
- Le fond doit être sur html seulement. Dans la règle `*`, ça fait aussi 114 caractères, mais body peint son propre gris sur le milieu de la colonne, et 12 800 pixels changent.
- `margin:0` est nécessaire aussi. Sans lui (105 caractères), body garde sa marge par défaut de 8px et passe à 144 × 64px, et 7 680 pixels changent.
- `#d115` a 2 caractères de moins que `#d99595`, et il est là deux fois. Avec la couleur opaque, on passe à 118 caractères, et l'image est la même à 1 près par canal.
- `#8885` a 2 caractères de moins que `#d7d7d7`. Avec la couleur opaque, on passe à 116 caractères, et l'image est la même à 1 près par canal.
- `5pc` a un caractère de moins que `80px`, et il est là quatre fois. En pixels, la même image demande 118 caractères.
- `scale:-1` a 5 caractères de moins que `rotate:180deg`. Avec la rotation, la même image demande 119 caractères.
- Une couleur n'a pas besoin d'espace devant son `#`. Avec les trois espaces, la même image demande 117 caractères.
- `&` a 3 caractères de moins que `html`. Avec `html{`, la même image demande 117 caractères.
- En mode quirks, les marges n'ont pas besoin d'unité. Avec `110px 120px`, la même image demande 118 caractères.
- Rien n'est fermé à la fin. Avec `}</style>`, la même image demande 123 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), les formes sont au bon endroit, mais l'image n'est pas identique à la cible. L'image de la cible a de fines lignes de couleurs un peu différentes le long des bords horizontaux, et mon rendu n'en a pas. 1 680 pixels diffèrent de plus de 8 sur un canal, tous à moins de 5px d'un bord. Les couleurs unies sont très proches : la cible a `#d8d8d8`, `#d99896` et `#558c8f`. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
