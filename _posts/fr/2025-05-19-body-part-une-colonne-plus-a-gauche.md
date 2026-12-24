---
title: "body part une colonne plus à gauche : trois colonnes bicolores en 157 caractères"
ref: 2025-05-19
permalink: /fr/2025/05/19/body-part-une-colonne-plus-a-gauche/
description: "Comment une seule liste de quatre ombres, partagée par html et body, dessine les trois colonnes rouges et violettes de la cible CSS Battle du 19 mai 2025 et échange leurs couleurs."
target: /assets/targets/2025-05-19.png
target_url: https://cssbattle.dev/play/LJB84A1PFsKAXJbOoO4q
colors: ["#bde4c1", "#4c455b", "#d95f5c"]
player: jrojko
chars: 157
score: 689.58
match: 100
code: |
  <style>*{margin:-60 120-60-120;color:D95F5C;box-shadow:0 25vw,30vw 0#4C455B,60vw 25vw,90vw 0#4C455B}&{margin:15%70%40%40;background:#BDE4C1;border-radius:1in
---

La cible du 19 mai montre trois colonnes verticales sur un fond vert menthe. Celles de gauche et de droite partent du haut : elles sont violet foncé, avec un bout rouge arrondi. Celle du centre part du bas, avec les deux couleurs échangées : elle est rouge, avec un bout violet foncé arrondi. Juraj Rojko donne les quatre mêmes ombres à html et à body. body part une colonne plus à gauche, et c'est ce qui échange les couleurs.

Les **Couleurs pédagogiques** permettent de distinguer les copies de html de celles de body, et la **Vue large** montre body et les deux copies qui tombent hors du canevas.

{% include animations/2025-05-19.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: -60 120-60-120;       /* pour body : 80 × 200px, hors du canevas */
  color: D95F5C;                /* rouge, sans son # */
  box-shadow:
    0 25vw,                     /* rouge, 100px plus bas */
    30vw 0#4C455B,              /* violet, 120px à droite */
    60vw 25vw,                  /* rouge, 240px à droite, 100px plus bas */
    90vw 0#4C455B               /* violet, 360px à droite */
}
& {                             /* html seulement */
  margin: 15% 70% 40% 40;       /* 60px, 280px, 160px et 40px */
  background: #BDE4C1;          /* va à tout le canevas */
  border-radius: 1in            /* trop grand : ramené à 40px */
```

## Comment ça marche

### 1. Deux boîtes, à une colonne d'écart

Le navigateur ajoute html, head et body, et met la balise style dans head. Ni head ni `<style>` ne sont affichés. Il reste deux boîtes : html et body.

`*` vise les deux. En dehors de toute autre règle, `&` vise html. Sa règle vient en second et l'emporte sur celle de `*` : html a donc sa propre marge.

Une marge en % est une part de la largeur, même en haut et en bas. Ici, c'est 400px : 15 % font 60px, 70 % font 280px et 40 % font 160px. html fait 400 − 280 − 40 = 80px de large. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 60 − 160 = 80px.

body garde `-60 120-60-120`. Les 120px à droite et les -120px à gauche se compensent : body fait aussi 80px de large, mais 120px plus à gauche. En mode quirks, il remplit la hauteur de html, et ses marges négatives ajoutent 60px en haut et en bas : 80 + 2 × 60 = 200px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 40 à 120 | 60 à 140 | 80 × 80px |
| body | -80 à 0 | 0 à 200 | 80 × 200px |

body n'a pas de fond. Celui de html va à tout le canevas. On ne voit donc aucune des deux boîtes, seulement leurs ombres.

### 2. Quatre ombres, une sur deux plus basse

Les ombres n'ont ni flou ni agrandissement. Chacune est une copie exacte de sa boîte. Un `vw` fait 1 % de la largeur du canevas, soit 4px.

| | à droite | en bas | couleur |
| --- | --- | --- | --- |
| `0 25vw` | 0 | 100px | rouge |
| `30vw 0#4C455B` | 120px | 0 | violet foncé |
| `60vw 25vw` | 240px | 100px | rouge |
| `90vw 0#4C455B` | 360px | 0 | violet foncé |

Deux d'entre elles n'ont pas de couleur. Elles prennent celle du texte, `color:D95F5C`.

Les copies font 80px de large et se suivent tous les 120px, ce qui laisse 40px entre deux colonnes.

### 3. Une colonne de décalage, et les couleurs s'échangent

html et body lancent la même liste. Mais body part 120px plus à gauche, exactement un pas. Sa deuxième ombre tombe dans la colonne où html met sa première, et ainsi de suite :

| Colonne | vient de html | vient de body |
| --- | --- | --- |
| gauche | 1re, rouge | 2e, violette |
| centre | 2e, violette | 3e, rouge |
| droite | 3e, rouge | 4e, violette |

Chaque colonne reçoit une couleur de html et l'autre de body, et elles s'échangent d'une colonne à la suivante. Il reste deux copies. La quatrième de html commence à x = 400, juste après le bord droit du canevas. La première de body reste entre x = -80 et 0, juste avant le bord gauche.

### 4. Seul html est rond

`border-radius:1in` est dans la règle de html, body garde donc ses angles droits. `1in` fait 96px, c'est trop pour une boîte de 80px. Le navigateur ramène le rayon à 40px, la moitié de la boîte. html est un disque, et ses ombres aussi.

Les ombres de body sont peintes par-dessus celles de html. Dans chaque colonne, body couvre une moitié du disque et laisse dépasser l'autre :

- à gauche et à droite, le disque rouge va de y = 160 à 240, et la copie violette de body s'arrête à 200 ;
- au centre, le disque violet va de y = 60 à 140, et la copie rouge de body commence à 100.

Ce qui dépasse est un demi-disque de 40px de haut, aussi large que la colonne.

Sur la cible, je mesure :

| Colonne | x | violet foncé | rouge |
| --- | --- | --- | --- |
| gauche | 40 à 120 | y 0 à 200 | y 200 à 240, arrondi |
| centre | 160 à 240 | y 60 à 100, arrondi | y 100 à 300 |
| droite | 280 à 360 | y 0 à 200 | y 200 à 240, arrondi |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste sert à deux boîtes. Avec `&{` à la place de `*{` (157 caractères aussi), body n'a plus d'ombres. Il reste trois disques, et 48 000 pixels changent.
- Les demi-disques de html font 7 702 pixels. Avec `box-shadow:none` à la place de `border-radius:1in` (155 caractères), ils disparaissent, et il ne reste que les trois rectangles de body.
- Les -120px et les 120px font le décalage. Avec `margin:-60 0` (148 caractères), body part de la même colonne que html, les couleurs ne s'échangent plus, et 64 722 pixels changent.
- Les deux -60px rendent body plus haut. Avec `margin:0 120 0-120` (154 caractères), ses copies sont des carrés de 80px qui ne touchent plus les disques, et 28 800 pixels changent.
- `color` donne le rouge à deux ombres. Avec `#D95F5C` écrit dans chacune d'elles, la même image prend 158 caractères.
- Dans `color`, le mode quirks accepte la valeur sans son `#`. Avec le `#`, la même image prend 158 caractères. Dans `box-shadow`, le `#` ne peut pas partir. Avec un espace à sa place (157 caractères aussi), toute la déclaration est ignorée, et il ne reste que le vert.
- `25vw` prend un caractère de moins que `100px`, et il est écrit deux fois. Avec `100px`, la même image prend 159 caractères. `120px`, `240px` ou `360px` à la place des autres valeurs coûtent un caractère chacun.
- `15%70%40%40` se passe d'espaces : une valeur peut commencer juste après un `%`. Avec `60 280 160 40`, la même image prend 159 caractères.
- `1in` prend un caractère de moins que `40px`, et le navigateur le ramène à la bonne taille. Avec `40px`, la même image prend 158 caractères. Avec `40` tout seul (156 caractères), le rayon est ignoré, les bouts sont carrés, et 2 322 pixels changent.
- Le rayon doit rester dans la règle de html. Écrit dans celle de `*` (157 caractères aussi), il arrondit aussi les copies de body, et 4 641 pixels changent.
- Pas d'espace avant les signes moins, ni avant le `#` des ombres. Avec les deux espaces de la marge, ou avec les deux des ombres, la même image prend 159 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, il faut aussi remettre les deux espaces dans la marge de body, et la même image prend 169 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 166 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les bords rectilignes tombent sur les mêmes pixels que dans la cible. Mais la cible est un JPEG, et aucun pixel n'a exactement la même couleur. Le vert est (189 ; 228 ; 193) dans mon rendu, soit `#bde4c1`, et (188 ; 228 ; 193) dans la cible. 96 942 pixels sont à un seul niveau près. 1 527 pixels diffèrent de plus de 8 niveaux, et tous sont à moins de 9px d'un bord. Le plus grand écart est de 114 niveaux, en (164 ; 81), sur le bord du bout arrondi du centre.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et la couleur sans `#` aussi. html ne fait que 8px de haut et body n'a pas de hauteur. Une barre noire traverse la page verte, et 56 994 pixels changent. Ajouter `px` et le `#` ne suffit pas : aucune des deux boîtes n'a de hauteur, leurs ombres non plus, et il ne reste que le vert. Avec en plus des hauteurs de 80px et 200px, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
