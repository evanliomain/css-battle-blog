---
title: "Quatre boîtes, cinq cases : une croix en 129 caractères"
ref: 2026-02-01
permalink: /fr/2026/02/01/quatre-boites-cinq-cases/
description: "Comment deux images vides, deux paragraphes vides et l'espace entre eux dessinent la cible CSS Battle du 1er février 2026."
target: /assets/targets/2026-02-01.png
target_url: https://cssbattle.dev/play/LxRezYDIoEbdKZ1KCZsm
colors: ["#fade8b", "#000000", "#df9473"]
player: nicktheromaniancoder
chars: 129
score: 716.98
match: 100
code: |
  <img><img><p><p><style>&{background:#FADE8B;* *{border:11q solid;margin:92-2 0 62;padding:40}p{background:#A045;margin:-47%37%241
---

La cible du 1er février montre une croix de cinq cases carrées aux contours noirs épais, sur un fond jaune pâle. Les cases du haut et du bas sont saumon, les trois autres sont jaunes comme le fond. Nick la dessine avec quatre boîtes seulement : deux images vides et deux paragraphes vides. La cinquième case, au milieu, est l'espace qui reste entre elles.

Avec les **Couleurs pédagogiques**, les bordures des images et celles des paragraphes ont des couleurs différentes. La **Vue large** montre le second paragraphe qui passe au-dessus du canevas avant de redescendre.

{% include animations/2026-02-01.html lang=page.lang %}

## Le code, aéré

```css
<img><img><p><p>
<style>
& {                        /* html */
  background: #FADE8B;     /* tout le canevas */
  * * {                    /* les images et les paragraphes */
    border: 11q solid;     /* 10px, noir */
    margin: 92 -2 0 62;    /* pour les images */
    padding: 40            /* un carré de 80px sans contenu */
  }
  p {
    background: #A045;     /* rouge à 33 % : saumon sur le jaune */
    margin: -47% 37% 241   /* haut, côtés, bas */
```

## Comment ça marche

### 1. Quatre boîtes dans body

`<img>` n'a ni contenu ni balise fermante. Le second `<p>` ferme le premier. body a donc quatre enfants : deux images, puis deux paragraphes. La balise `<style>` est dans le second paragraphe, et elle n'est pas affichée.

`&`, au premier niveau, désigne html. Son fond couvre tout le canevas. `* *`, à l'intérieur, se lit `& * *` : tout élément placé dans un autre élément, lui-même dans html. head et body sont seulement dans html, la règle ne les touche donc pas. body garde sa marge par défaut de 8px.

`& * *` a un poids nul. `& p` pèse une balise, il gagne donc pour la marge des paragraphes. L'ordre des deux règles ne compte pas : avec la règle `p` en premier, le code a la même longueur et donne la même image.

### 2. 100px sans aucun contenu

Les images n'ont pas de source, et leur contenu mesure 0 × 0. La marge intérieure de 40px de chaque côté donne un carré de 80px. `11q` font 10,4px, et le navigateur arrondit une bordure au nombre entier de pixels inférieur : 10. La boîte fait 80 + 10 + 10 = 100px de large et de haut.

Aucune couleur n'est indiquée pour la bordure, elle prend donc celle du texte : le noir.

### 3. Deux images sur une ligne

Les images se suivent comme deux lettres, et il n'y a pas d'espace entre les balises.

- La première commence à x = 8 + 62 = 70, et à y = 8 + 92 = 100.
- Elle finit à x = 170. Sa marge droite de -2 et la marge gauche de la seconde laissent -2 + 62 = 60px.
- La seconde va de x = 230 à 330.

La ligne s'arrête à y = 200, juste au bas des images. Cela vient de l'absence de doctype. Dans mon Chrome, avec un doctype et `px` sur les longueurs qui en ont besoin, la ligne garde un peu de place pour le bas des lettres, et la suite commence à y = 204.

### 4. Un paragraphe de 100px de large

Un paragraphe prend normalement toute la largeur de body, 384px. Les marges de côté sont des pourcentages de cette largeur : 37 % font 142,1px de chaque côté. Elles laissent 99,8px. La marge intérieure et les bordures prennent déjà 100px, il ne reste donc aucune largeur pour le contenu. La boîte fait 100px de large, et elle commence à x = 8 + 142,1 = 150,1.

Elle n'a pas de texte : sa hauteur est donc de 100px aussi.

### 5. En haut, puis en bas

Une marge en pourcentage se calcule sur la largeur de body, même en haut. -47 % de 384 font -180,5px.

- Sans marge du haut, le premier paragraphe commencerait sous les images, à y = 200. Il commence à 200 - 180,5 = 19,5, peint à 20.
- Entre les deux paragraphes, la marge du bas du premier et la marge du haut du second n'en font plus qu'une : 241 - 180,5 = 60,5px. Le second paragraphe commence à 19,5 + 100 + 60,5, soit tout près de 180.

Sous le second paragraphe, les 241px sont là aussi. La page fait 521px de haut, et le canevas n'en montre que les 300 premiers.

### 6. La case du milieu

Les quatre boîtes laissent entre elles un carré de 60 × 60px, de x = 170 à 230 et de y = 120 à 180. Les images lui prêtent leurs bordures intérieures, à gauche et à droite. Les paragraphes lui prêtent la bordure du bas du premier et la bordure du haut du second.

Juste à côté, chaque image chevauche chaque paragraphe sur 20 × 20px. Dans chacun de ces quatre coins, 10px sont couverts par la bordure de côté du paragraphe, et les 10 autres par la bordure de l'image. Le coin est tout noir.

### 7. Le saumon

`#A045` a quatre chiffres : c'est `#AA0044` avec une opacité de `55`, soit 33 %. Sur le jaune, cela donne `#df9473`.

Les paragraphes sont des blocs, et les images sont en ligne. Le navigateur peint d'abord les fonds et les bordures des blocs, puis ce qui est en ligne, même quand cela vient plus tôt dans le code. Les images sont donc devant, et le rouge ne recouvre jamais leurs traits noirs. Pour vérifier, j'ai fait passer les paragraphes devant, avec `position:relative` : 400 pixels des bordures des images deviennent marron foncé, 100 dans chaque coin.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change.

- Une seule règle donne aux quatre boîtes leur taille et leur bordure. Avec `img,p` à la place de `* *`, dans une règle à part après celle de html, la même image prend 131 caractères.
- Le second `*` est nécessaire. Avec un seul (127 caractères), body reçoit aussi la bordure, la marge intérieure et les marges, et 31 472 pixels changent.
- `padding:40` donne la largeur et la hauteur d'un coup. `width:80;height:80` donne 137 caractères. Les images ont alors un contenu de 80 × 80px, mon Chrome trace une fine ligne grise autour, et 632 pixels changent.
- `11q` fait un caractère de moins que `10px`.
- `-2` a la même longueur qu'un espace et un `0`. Avec `92 0 0 62`, la seconde image est 2px trop à droite, et 640 pixels changent.
- `-47%` a la même longueur que `-180`, mais le `%` se passe d'espace après lui. `-180 37%240` donne la même image avec 130 caractères. `-47%142 241` aussi.
- `241` rattrape le demi-pixel de `-47%`. Avec `240`, la longueur est la même, mais la case du bas est un pixel trop haut, et 320 pixels changent.
- `#A045` fait 2 caractères de moins que `#DF9473`, qui donne la même image.
- Sans couleur, la bordure est noire. `solid#000` donne 133 caractères.
- Un signe moins se passe d'espace devant lui. Avec `92 -2`, la même image prend 130 caractères.
- Sans doctype, les marges se passent d'unité, intérieures comme extérieures. Avec `92px -2px 0 62px`, `40px` et `241px`, la même image prend 140 caractères.
- Les paragraphes ne sont pas fermés. Avec `<p></p><p></p>`, la même image prend 137 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 139 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), tous les bords sont exactement au bon endroit. Seul le saumon n'est pas tout à fait le même : `#df9473` dans mon rendu, `#de9473` dans la cible. C'est un seul niveau de rouge, sur les 12 400 pixels saumon.

La page est plus haute que le canevas. Si votre navigateur affiche une barre de défilement qui prend de la largeur, les pourcentages changent : avec une barre de 15px, les deux cases saumon se décalent de 5px vers la gauche, celle du haut descend de 7px et celle du bas de 14px. Les images ne bougent pas. Le juge de CSS Battle donne 100 % au code officiel.
