---
title: "L'outline prend la couleur du texte : douze barres en 132 caractères"
ref: 2025-01-02
permalink: /fr/2025/01/02/l-outline-prend-la-couleur-du-texte/
description: "Comment un seul outline sans couleur, jaune sur trois img vides et bleu sur body, dessine les douze barres de la cible CSS Battle du 2 janvier 2025."
target: /assets/targets/2025-01-02.png
target_url: https://cssbattle.dev/play/tVqrUklYIgrYYaxbs5Is
colors: ["#2f5a76", "#f5bb60"]
player: zpiboo
chars: 132
score: 713.68
match: 100
code: |
  <img><img><img><style>*>*{background:#2F5A76;outline:solid 32q;color:2F5A76;margin:105 20;*{color:F5BB60;margin:-30 45;padding:75 15
---

La cible du 2 janvier montre douze barres jaune orangé sur un fond bleu ardoise, en trois colonnes identiques. Chaque colonne a une barre horizontale en haut, deux barres verticales au milieu et une barre horizontale en bas. Zpiboo donne le même outline à body et à trois img vides, sans y écrire de couleur. Un outline sans couleur prend la couleur du texte de sa boîte : jaune sur les img, bleu sur body. Les outlines jaunes font trois grands cadres, et le bleu coupe chacun d'eux en quatre barres.

Les **Couleurs pédagogiques** montrent l'outline de body : dans les vraies couleurs, on ne voit que ses coupures.

{% include animations/2025-01-02.html lang=page.lang %}

## Le code, aéré

```css
<img><img><img>            /* pas de src : trois boîtes vides */
<style>
* > * {                    /* body et les trois img, pas html */
  background: #2F5A76;     /* celui de body va à tout le canevas */
  outline: solid 32q;      /* 30px, de la couleur du texte */
  color: 2F5A76;           /* donc : bleu sur body */
  margin: 105 20;          /* body : 360 × 90px */
  * {                      /* les img seulement */
    color: F5BB60;         /* donc : jaune sur les img */
    margin: -30 45;        /* 120px de large sur la ligne, 90px de haut */
    padding: 75 15         /* 30 × 150px */
```

## Comment ça marche

### 1. Qui reçoit quoi

Le navigateur ajoute html, head et body. Les trois img et la balise `<style>` vont dans body. head et style ne sont pas affichés.

`*>*` vise tout élément qui a un parent. html est donc laissé de côté, et body et les img sont pris. Le `*` imbriqué vise ce qu'il y a dedans : les img, mais pas body. Les deux règles ont la même spécificité, zéro. Quand elles donnent la même propriété, la règle imbriquée vient après, c'est donc elle qui gagne.

Voici les valeurs que je mesure :

| | html | body | img |
| --- | --- | --- | --- |
| fond | aucun | bleu | bleu |
| outline | aucun | 30px | 30px |
| couleur du texte | noir | bleu | jaune |
| marge | 0 | `105 20` | `-30 45` |
| padding | 0 | 0 | `75 15` |

html n'a pas de fond, celui de body va donc à tout le canevas.

### 2. body est une bande

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les marges se passent d'unité, et body remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 105 = 90px. En largeur, 400 − 2 × 20 laisse 360px.

### 3. Trois img la remplissent exactement

Les img n'ont pas de `src` : il n'y a pas d'image, et pas d'icône non plus. Leur contenu fait 0 × 0px, mais le padding compte quand même : 2 × 15 = 30px de large, 2 × 75 = 150px de haut.

Elles se placent sur une ligne, comme trois mots. Avec ses marges, chaque img prend 45 + 30 + 45 = 120px. À trois, elles prennent 360px, exactement la largeur de body.

En hauteur, les marges sont négatives : chaque img compte pour 150 − 2 × 30 = 90px sur la ligne, soit la hauteur de body. body ne grandit donc pas, et chaque img dépasse de 30px en haut et en bas.

| | x | y | taille |
| --- | --- | --- | --- |
| body | 20 à 380 | 105 à 195 | 360 × 90px |
| première img | 65 à 95 | 75 à 225 | 30 × 150px |
| deuxième img | 185 à 215 | 75 à 225 | 30 × 150px |
| troisième img | 305 à 335 | 75 à 225 | 30 × 150px |

### 4. Un outline, deux couleurs

`32q` fait 30,24px, et mon Chrome arrondit à 30px, vers le bas. `outline:solid 32q` donne un style et une épaisseur, mais pas de couleur. Dans ce cas, mon Chrome prend la couleur du texte de la boîte. La page n'a pas de texte : `color` n'est là que pour les outlines.

Sur les img, la couleur du texte est le jaune. Un outline se dessine autour de la boîte et ne prend pas de place. Chaque img reçoit donc un cadre jaune de 90 × 210px. Il y a 30px entre deux cadres.

Sur body, la couleur du texte est le bleu du fond. Son outline est un cadre bleu de 30px d'épaisseur, tout autour de la bande.

Si je retire `color:2F5A76`, l'outline de body devient noir. Si je retire plutôt `color:F5BB60`, les img prennent le bleu de la première règle, et on ne voit plus rien.

### 5. Le parent passe au-dessus

Les img sont dans body, j'attendrais donc leurs outlines au-dessus. C'est l'inverse : l'outline de body est peint en dernier. Je l'ai vérifié avec un texte rouge sur body : son outline se voit en entier, et il traverse les trois cadres jaunes.

Avec `position:relative` sur les img, l'ordre change. Le jaune passe au-dessus, et les trois cadres sont entiers.

L'outline de body couvre y = 75 à 105, et y = 195 à 225. Chaque cadre a deux côtés, et chaque côté est coupé deux fois, sur 30 × 30px. Cela fait 12 coupures, soit 10 800 pixels.

À gauche et à droite, l'outline de body va de x = -10 à 20 et de x = 380 à 410. Il n'y a pas de jaune à ces endroits, il n'y cache donc rien.

### 6. Quatre barres par cadre

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barres du haut | 35 à 125, 155 à 245, 275 à 365 | 45 à 75 | 90 × 30px |
| barres verticales | 35 à 65, 95 à 125, 155 à 185, 215 à 245, 275 à 305, 335 à 365 | 105 à 195 | 30 × 90px |
| barres du bas | 35 à 125, 155 à 245, 275 à 365 | 225 à 255 | 90 × 30px |

Tous les écarts font 30px. Celui entre deux barres verticales d'une même colonne est l'intérieur d'une img. Ceux au-dessus et au-dessous d'elles sont l'outline de body.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les couleurs de texte sont plus courtes que les couleurs d'outline. Avec `#2F5A76` dans l'outline, plus de `color` sur body, et `outline-color:#F5BB60` sur les img, la même image prend 135 caractères.
- `color` accepte une couleur sans `#` en mode quirks. Avec les deux `#`, la même image prend 134 caractères. Ce n'est pas le cas de `background` : avec `background:2F5A76` (131 caractères), la déclaration est ignorée, la page est blanche, et 60 000 pixels changent.
- `*>*` vise body et les img, l'outline n'est donc écrit qu'une fois. Avec `body{` à la place (133 caractères), les img n'ont pas d'outline, et les douze barres disparaissent : 32 400 pixels changent. Avec `*{` (130 caractères), html prend les marges de body, body prend celles des img, et 20 700 pixels changent.
- La règle imbriquée vient en dernier. Si la couleur et la marge de body sont écrites après elle (132 caractères aussi), les img les prennent, et les douze barres disparaissent.
- Les coupures coûtent 19 caractères. Avec l'outline sur les img seulement, `outline:solid 32q#F5BB60`, le code prend 113 caractères. Les trois cadres restent entiers, et 10 800 pixels changent.
- Les cadres jaunes pourraient être des bordures. Avec `outline:solid 32q#2F5A76` pour tout le monde, puis `border:solid 32q#F5BB60;margin:-60 15` sur les img, la même image prend 137 caractères.
- `<img>` est plus long que `<p>`, mais trois img se mettent d'elles-mêmes sur une ligne. Avec trois `<p>` et `float:left`, la même image prend 137 caractères.
- `padding` est plus court qu'une largeur et une hauteur. Avec `width:30;height:150`, le code prend 138 caractères. Mon Chrome trace alors une fine ligne grise autour de chaque img vide, et 540 pixels changent.
- Il n'y a pas d'espace entre les img. Avec un espace entre chacune (134 caractères), il prend 4px sur la ligne, la troisième img passe à la ligne suivante, et 20 160 pixels changent.
- La largeur de body est juste. Avec `105 21` (132 caractères aussi), body fait 358px de large, la troisième img passe à la ligne suivante, et 18 900 pixels changent.
- Les -30px gardent body à 90px. Avec `margin:0 45` (130 caractères), body fait 150px de haut, son outline descend avec lui, et 16 200 pixels changent.
- `32q` prend un caractère de moins que `30px`, qui donne la même image en 133 caractères. Avec `31q`, les outlines font 29px d'épaisseur, et 1 776 pixels changent. Avec `33q`, ils font 31px, et 1 980 pixels changent.
- Les règles sont imbriquées. Avec `}img{` à la place de `;*{`, la même image prend 134 caractères.
- Les marges et le padding n'ont pas d'unité. Avec `px`, la même image prend 144 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 142 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : aucun pixel ne diffère.

La police par défaut ne change rien. Avec une police monospace de 40px ou une Verdana de 40px sur html, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, les marges, le padding et les couleurs de texte sont ignorés, et 45 458 pixels changent. Avec `px` et les `#` en plus, il reste une différence : la ligne des img fait 94px de haut au lieu de 90px. body grandit de 4px, le bas de son outline descend avec lui, et 1 800 pixels changent. Avec `line-height:0` en plus, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
