---
title: "Un anneau coupé par body, trois images étirées : un trident en 157 caractères"
ref: 2026-04-04
permalink: /fr/2026/04/04/un-anneau-coupe-par-body/
description: "Comment la bordure de html, un body de la couleur du canevas et trois images vides dessinent un trident jaune, dans la cible CSS Battle du 4 avril 2026."
target: /assets/targets/2026-04-04.png
target_url: https://cssbattle.dev/play/cDHiqYdfqsqEKrOOYqcD
colors: ["#1b1d36", "#f0cd48"]
player: emohdaziz
chars: 157
score: 689.58
match: 100
code: |
  <img><img><img><style>*{background:#1b1d36}&{border-radius:2in;margin:5%60 150}&,img{border:5ch solid#f0cd48;*{margin:-76%40;*{margin:312-220-8 80;scale:.5 3
---

La cible du 4 avril ressemble à un trident jaune sur un canevas bleu nuit : deux demi-anneaux en haut, et trois colonnes qui sortent par le bas. Mohamed Ali dessine les anneaux avec la bordure de html, puis cache son milieu derrière body. Les colonnes sont trois images vides : on ne voit que leurs bordures, serrées en largeur et étirées en hauteur.

**Vue large** montre body et les colonnes qui dépassent du canevas. Avec **Couleurs pédagogiques**, body devient visible et chaque image prend sa propre couleur.

{% include animations/2026-04-04.html lang=page.lang %}

## Le code, aéré

```css
<img><img><img>
<style>
* { background: #1b1d36 }        /* le canevas, et body de la même couleur */
& {                              /* html */
  border-radius: 2in;            /* des bouts ronds */
  margin: 5% 60 150;             /* 280px de large, à 20px du haut */
}
&, img {
  border: 5ch solid #f0cd48;     /* 40px de jaune */
  * {                            /* body */
    margin: -76% 40;             /* dépasse html de 152px, en haut et en bas */
    * {                          /* les trois images */
      margin: 312 -220 -8 80;    /* de droite à gauche, tous les 60px */
      scale: .5 3                /* deux fois moins large, trois fois plus haut */
      /* la fin du code ferme le reste */
```

## Comment ça marche

### 1. Qui reçoit quelle règle

Ici, `&` désigne html, car la règle n'est pas dans une autre. La bordure va à html et aux trois images. Viennent ensuite deux `*` imbriqués.

Une image n'a pas d'enfant : pour ces deux `*`, seul html compte. Le premier `*` vise tout ce qui est dans html, et le deuxième tout ce qui est encore à l'intérieur. J'ai relu les styles dans Chrome : body reçoit `-76% 40`, et les images `312 -220 -8 80`. Les images correspondent aux deux règles, et la dernière gagne. `<head>` et `<style>` reçoivent aussi des marges, mais ils ne s'affichent pas.

### 2. html est un anneau

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px. Les marges de `60` sur les côtés laissent 400 − 2 × 60 = 280px. La marge du haut fait 5 % de 400px : 20px. `5ch`, c'est cinq fois la largeur d'un zéro : 40px dans mon Chrome.

La boîte de html fait 280 × 160. Un rayon de `2in` fait 192px, mais deux rayons pareils ne tiennent pas dans 160px. Le navigateur réduit donc le rayon à 80px. Les bouts deviennent des demi-cercles, de 80px de rayon à l'extérieur et 40px à l'intérieur.

### 3. body cache le milieu

body a le même fond que le canevas. Ses marges de `40` sur les côtés laissent 120px sur les 200px à l'intérieur de html : de x = 140 à 260. En hauteur, il va de y = −92 à 292. Dans cette bande, il recouvre la bordure de html, en haut et en bas. Il reste deux demi-anneaux.

### 4. Trois images, de droite à gauche

Un `<img>` sans source n'a pas de contenu ici : 0 × 0. Avec une bordure de 40px de chaque côté, c'est un carré jaune plein de 80 × 80.

Sur la ligne, une image prend sa marge de gauche, sa largeur et sa marge de droite : 80 + 80 − 220 = −60px. Chaque image commence donc 60px à gauche de la précédente : x = 220, 160 et 100. La première image du code est celle de droite.

### 5. Les images fixent la hauteur de html

La ligne fait 312 + 80 − 8 = 384px de haut, et body aussi. Dans une marge, un pourcentage se calcule sur la largeur, même en haut et en bas. `-76%`, c'est 76 % des 200px à l'intérieur de html : −152px.

Ces deux marges négatives se retirent de la hauteur : 384 − 2 × 152 = 80px à l'intérieur de html. Avec les deux bordures, on retrouve les 160px de l'anneau. La marge fait aussi monter body : il commence à 60 − 152 = −92, et les images à −92 + 312 = 220.

### 6. L'échelle change les carrés en colonnes

`scale:.5 3` agit autour du centre de chaque image et ne déplace rien d'autre. La largeur passe de 80 à 40px : les colonnes vont de x = 120 à 160, de 180 à 220, et de 240 à 280.

La hauteur passe de 80 à 240px, autour de y = 260 : de y = 140 à 380. Les bordures s'étirent avec la boîte : 20px à gauche et à droite, 120px en haut et en bas. Les colonnes commencent pile au bord intérieur de l'anneau. Les deux colonnes des côtés recouvrent les bouts que body a coupés à x = 140 et x = 260.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une bordure pour deux formes. `,img` coûte quatre caractères. Sans lui (153 caractères), les images n'ont plus de bordure et disparaissent, html ne fait que 130px de haut, et 25 384 pixels changent.
- L'imbrication évite de répéter les sélecteurs. Avec des règles séparées, `* *{…}` pour body et `img{…}` pour les images, le code fait 161 caractères et l'image est la même.
- `*` fait deux caractères de moins que `img`, et trois de moins que `body`. Avec `img` pour la dernière règle, le code fait 159 caractères. Avec `body` pour celle d'avant, il en fait 160. L'image est la même.
- `*{background:…}` colore le canevas et body d'un coup. Avec le fond déplacé dans la règle de html (155 caractères), body est transparent : l'anneau redevient entier, et 6 400 pixels changent.
- L'échelle vaut ses 11 caractères. Sans `;scale:.5 3` (146 caractères), les trois carrés forment un seul bloc de 200px de large, et 14 456 pixels changent. Avec `.5` seul (155 caractères), ce sont trois carrés de 40 × 40, et 12 856 pixels changent.
- Le `%` de `-76%` sert aussi de séparateur. Avec `-152 40` (158 caractères), l'image est la même.
- `5%` marche pareil : `20 60 150` donne 158 caractères et la même image.
- Les signes moins séparent aussi. `312-220-8 80` n'a besoin que d'une espace.
- Le `-8` raccourcit la ligne sans déplacer les images. Avec `0` à sa place (157 caractères), html fait 8px de plus en hauteur, et 2 072 pixels changent.
- La marge du bas empêche html de remplir la page. En mode quirks, html est au moins aussi haut que la page moins ses marges : ici 300 − 20 − 150 = 130px, moins que les 160px voulus. Sans le `150` (153 caractères), html fait 260px de haut, et 16 413 pixels changent. Avec `99` (156 caractères), il fait 181px de haut, et 4 247 pixels changent. `120` a la même longueur et donne la même image.
- `2in` fait un caractère de moins que `99px`. Avec `99px` (158 caractères), l'image est la même : tout rayon de 80px ou plus est réduit à 80.
- `5ch` fait un caractère de moins que `40px`. L'écriture longue donne 158 caractères et la même image.
- `&` fait trois caractères de moins que `html`. Avec `html` aux deux endroits (163 caractères), l'image est la même.
- La fin du code ferme tout. Avec `}}}</style>` (168 caractères), l'image est la même.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel place tous les bords droits au même endroit que la cible. Seul le lissage des courbes change : 664 pixels diffèrent de la cible de plus de 8 sur un canal, tous à moins de 1px des cercles des anneaux. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
