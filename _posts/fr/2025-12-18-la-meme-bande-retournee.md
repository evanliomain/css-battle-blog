---
title: "La même bande, retournée : trois carrés vert foncé en 113 caractères"
ref: 2025-12-18
permalink: /fr/2025/12/18/la-meme-bande-retournee/
description: "Comment deux ombres intérieures partagées par html et body, et un demi-tour sur body, dessinent les trois carrés vert foncé de la cible CSS Battle du 18 décembre 2025."
target: /assets/targets/2025-12-18.png
target_url: https://cssbattle.dev/play/GsEMtYqgRk2sQ3588dPj
colors: ["#08331b", "#1d7b47", "#f0cd48"]
player: levito
chars: 113
score: 736.25
match: 100
code: |
  <style>*{margin:45 105;box-shadow:inset 74q 0#08331B,inset 2in 0#1D7B47;*{margin:70 0;background:#F0CD48;scale:-1
---

La cible du 18 décembre montre un rectangle vert au milieu d'un fond jaune, avec trois carrés vert foncé à l'intérieur : deux à gauche, en haut et en bas, et un à droite, au milieu. Veit Lehmann les dessine avec deux ombres intérieures, partagées par html et body. body couvre le milieu de html, et un demi-tour envoie sa bande foncée de l'autre côté.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de html et celles de body, et la **Vue large** montre où part la deuxième ombre.

{% include animations/2025-12-18.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  margin: 45 105;            /* html : 190 × 210px */
  box-shadow:
    inset 74q 0#08331B,      /* bande foncée à gauche, au-dessus */
    inset 2in 0#1D7B47;      /* remplit le reste de la boîte */
  * {                        /* body */
    margin: 70 0;            /* 190 × 70px, au milieu de html */
    background: #F0CD48;     /* le canevas */
    scale: -1                /* demi-tour : sa bande passe à droite */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. La balise style va dans head, et aucun des deux n'est affiché. Il reste deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux. Le `*` imbriqué demande un parent, il ne vise donc pas html. Il donne à body sa propre marge, qui remplace la première. Les ombres ne sont pas réécrites, body les garde donc.

Aucune largeur et aucune hauteur n'est écrite. En mode quirks, html et body remplissent la hauteur qu'on leur donne, moins leurs marges :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 105 à 295 | 45 à 255 | 190 × 210px |
| body | 105 à 295 | 115 à 185 | 190 × 70px |

Les marges de body restent dans html : elles ne fusionnent pas avec celles de html. body est aussi large que html, et il occupe exactement le tiers du milieu.

### 2. Une ombre intérieure est un trou qui se décale

Une ombre `inset` est peinte à l'intérieur de la boîte. Imaginez un trou de la même taille que la boîte, dans une feuille de couleur. Sans décalage, le trou montre toute la boîte. Quand l'ombre va vers la droite, le trou aussi, et le côté gauche de la boîte est couvert.

`74q` fait 69,92px. `inset 74q 0#08331B` peint donc une bande vert foncé de cette largeur, à gauche, sur toute la hauteur de la boîte. Il n'y a pas de flou, le bord est donc net.

### 3. Une deuxième ombre pour remplir la boîte

`2in` fait 192px, et la boîte fait 190px de large. Le trou sort tout entier de la boîte, et la deuxième ombre la couvre complètement.

La première ombre d'une liste est peinte au-dessus. La bande foncée reste donc visible, et le vert clair n'apparaît qu'à sa droite.

À ce stade, html et body ont la même bande au même endroit. body est peint par-dessus html, mais cela ne se voit pas.

### 4. Un demi-tour pour body

`scale:-1` retourne une boîte de gauche à droite et de haut en bas. C'est la même chose qu'un demi-tour : avec `rotate:.5turn`, aucun pixel ne change.

La boîte tourne autour de son propre centre, (200 ; 150), elle reste donc en place. Ses ombres tournent avec elle : la bande foncée passe du bord gauche au bord droit.

body cache maintenant le milieu de la bande de html. Il en reste deux carrés à gauche, et body ajoute le troisième à droite.

### 5. Un seul fond pour le canevas

html n'a pas de fond, celui de body va donc à tout le canevas. J'ai retiré les ombres et essayé un rouge transparent sur body : tout le canevas a la même couleur, le fond n'est donc pas peint une seconde fois dans la boîte de body.

Le demi-tour n'y touche pas non plus. Avec un dégradé à la place du jaune, et toujours sans ombres, le canevas est le même avec et sans `scale:-1`.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| rectangle vert | 105 à 295 | 45 à 255 | 190 × 210px |
| carré en haut à gauche | 105 à 175 | 45 à 115 | 70 × 70px |
| carré à droite | 225 à 295 | 115 à 185 | 70 × 70px |
| carré en bas à gauche | 105 à 175 | 185 à 255 | 70 × 70px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `scale:-1` est la façon courte d'écrire un demi-tour. Avec `rotate:.5turn` ou `rotate:180deg`, la même image prend 118 caractères. Sans lui (104 caractères), body se confond avec html, il y a une seule longue bande à gauche, et 9 800 pixels changent.
- `74q` prend un caractère de moins que `70px`, et ne fait que 0,08px de moins en largeur.
- `2in` doit seulement être plus large que la boîte. Avec `190px`, la même image prend 115 caractères. `5cm` est aussi court que `2in`, mais il fait 188,98px : il reste une ligne fine au bord de chaque boîte, et 420 pixels changent.
- Le vert clair doit être une ombre. En fond sur html, avec `background:#1D7B47;box-shadow:inset 74q 0#08331B` dans la première règle, le code prend aussi 113 caractères. Mais le vert va alors au canevas, body devient jaune, et 88 570 pixels changent.
- L'ordre des ombres compte. Avec le vert clair en premier, il cache les bandes foncées, et 14 700 pixels changent.
- Le `margin:70 0` imbriqué est nécessaire. Sans lui (101 caractères), body garde `45 105`. Les marges des côtés prennent plus que les 190px de html, body n'a donc aucune largeur : 9 800 pixels changent.
- Le `0` de `70 0` compte aussi. Avec `margin:70` (111 caractères), body ne fait que 50px de large, moins que sa bande foncée, et 13 300 pixels changent.
- Pas d'espace avant le `#` : il commence une nouvelle valeur à lui seul. Avec un espace avant chacun, la même image prend 115 caractères.
- La deuxième règle est imbriquée. Avec `}*>*{` à la place de `;*{`, la même image prend 115 caractères. Avec `}body{`, elle en prend 116.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 119 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 123 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est presque identique à la cible. 210 pixels diffèrent, de 6 niveaux sur 255 au plus. Ils sont dans deux colonnes de pixels, sur les bords intérieurs des carrés foncés : x = 174 et x = 225.

Cela vient de `74q`, à qui il manque 0,08px pour faire 70px : le vert foncé ne remplit pas tout à fait sa dernière colonne. Avec `70px`, aucun pixel ne diffère de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 41 436 pixels changent. Ajouter `px` ne suffit pas : html ne fait alors que 70px de haut, body n'a aucune hauteur, et 26 600 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
