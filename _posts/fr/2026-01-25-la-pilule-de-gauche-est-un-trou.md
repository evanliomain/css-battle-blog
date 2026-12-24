---
title: "La pilule de gauche est un trou : un H brisé en 122 caractères"
ref: 2026-01-25
permalink: /fr/2026/01/25/la-pilule-de-gauche-est-un-trou/
description: "Comment un trou, une ombre et une boîte dessinent un H brisé dans la cible CSS Battle du 25 janvier 2026."
target: /assets/targets/2026-01-25.png
target_url: https://cssbattle.dev/play/8vthESsrQhqaesGEu1VF
colors: ["#7d6391", "#ebe77e"]
player: eguiluz
chars: 122
score: 725.05
match: 100
code: |
  <style>*{background:#ebe77e;width:80;margin:95 40}&{border-radius:1in;margin:35 95;box-shadow:138Q 0#ebe77e,0 0 0 9in#539B
---

La cible du 25 janvier montre un H jaune pâle sur un fond violet : deux hautes pilules, et une petite barre entre les deux. Le H est brisé : la barre part de la pilule de gauche et s'arrête 10px avant celle de droite. David Eguiluz peint toute la page en jaune, puis la couvre d'une ombre violette. La pilule de gauche est un trou dans cette ombre. La pilule de droite est une autre ombre, et la barre est body.

Avec les **Couleurs pédagogiques**, les deux ombres et body ont chacun leur couleur.

{% include animations/2026-01-25.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  background: #ebe77e;       /* jaune pâle */
  width: 80;
  margin: 95 40;             /* body garde celle-ci */
}
& {                          /* html seulement */
  border-radius: 1in;        /* des bouts ronds */
  margin: 35 95;             /* html garde celle-ci */
  box-shadow:
    138Q 0 #ebe77e,          /* la pilule de droite */
    0 0 0 9in #539B;         /* le violet */
```

## Comment ça marche

### 1. Deux règles, deux boîtes

La page ne contient que html, head, body et `<style>`. Head et `<style>` ne s'affichent pas : html et body sont donc les seules boîtes.

- `*` désigne tout. html et body reçoivent tous les deux le fond jaune, la largeur de 80px et une marge.
- `&`, en dehors de toute autre règle, désigne html. Cette règle change la marge, et ajoute les arrondis et les ombres.

html reçoit deux marges, et la dernière écrite gagne : `35 95`. body garde `95 40`.

### 2. html, 80 × 230px

Il n'y a pas de doctype, html remplit donc la hauteur de la fenêtre, moins ses marges : 300 - 2 × 35 = 230px. La boîte va de (95 ; 35) à (175 ; 265).

Le rayon vaut `1in`, soit 96px. C'est trop pour une boîte de 80px de large : deux arrondis côte à côte demanderaient 192px. Le navigateur réduit tous les arrondis à 40px, la moitié de la largeur. html est une pilule.

### 3. Une page jaune

Le fond de html ne reste pas dans sa boîte : il passe sur tout le canevas. À ce stade, les 400 × 300px sont jaunes, et la pilule ne se voit pas.

### 4. Le violet est une ombre trouée

`0 0 0 9in#539B` est une ombre sans décalage et sans flou. Elle n'a qu'une extension : elle dépasse html de 9in, soit 864px, de tous les côtés. C'est bien assez pour couvrir le canevas.

Mais une ombre ne se peint jamais sous sa propre boîte. Elle laisse un trou de la forme de html, et le jaune de la page s'y voit. Ce trou est la pilule de gauche.

J'ai vérifié en donnant un fond blanc à html, sans toucher au reste : la pilule de gauche devient blanche, mais pas celle de droite, ni la barre. Le violet s'éclaircit, parce qu'il est transparent.

### 5. Un violet transparent

`#539B` a quatre chiffres, et le dernier est l'opacité. C'est l'écriture courte de `#553399BB` : un violet à 73,3 %.

Le jaune de la page passe au travers et le rend plus gris. Le résultat est `#7d6391` dans mon rendu.

### 6. La pilule de droite est l'autre ombre

`138Q 0#ebe77e` a un décalage, mais pas d'extension. C'est une copie de html, de la même taille et avec les mêmes bouts ronds, déplacée vers la droite de 138Q, soit 130,39px. Elle va de x = 225,39 à 305,39.

Dans une liste d'ombres, la première est au-dessus. La jaune est écrite en premier, elle couvre donc la violette.

### 7. La barre est body

body est dans html. Sa marge de 40px le place à x = 95 + 40 = 135, et sa largeur l'amène à x = 215.

Sans doctype, body remplit lui aussi la hauteur de html, moins ses propres marges : 230 - 2 × 95 = 40px. Il va de y = 130 à 170.

body est peint après les ombres de html. Sa moitié gauche est sur le trou, jaune sur jaune. Sa moitié droite est sur le violet : c'est la barre, de 40 × 40px. Elle s'arrête à x = 215, et la pilule de droite commence 10px plus loin.

### 8. Sur la cible

| Forme | Position | Taille | Faite de |
| --- | --- | --- | --- |
| Pilule de gauche | (95 ; 35) | 80 × 230px | le trou |
| Barre | (175 ; 130) | 40 × 40px | body |
| Pilule de droite | (225 ; 35) | 80 × 230px | la première ombre |

Les bouts des pilules sont des demi-cercles de 40px de rayon.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change autant.

- `&` désigne html en un caractère. Avec `html`, la même image prend 125 caractères.
- `&` n'a pas plus de poids que `*`, il doit donc venir en second. Avec les deux règles échangées (122 caractères aussi), html prend la marge `95 40`, et 39 003 pixels changent.
- `width:80` est écrit une fois pour deux boîtes. Déplacé dans la seconde règle (122 caractères aussi), il ne sert plus à body, qui fait 0px de large : la barre manque, et 1 600 pixels changent.
- La marge de body coûte 13 caractères avec son point-virgule. Sans elle (109 caractères), body reprend sa marge par défaut de 8px. Il fait 214px de haut, dépasse de 8px de la pilule de gauche, et 3 094 pixels changent.
- La première ombre coûte 14 caractères avec sa virgule. Sans elle (108 caractères), la pilule de droite manque, et 17 260 pixels changent.
- L'ordre des ombres compte. Avec la violette en premier (122 caractères aussi), elle couvre la jaune, et la pilule de droite disparaît : 17 260 pixels changent là aussi.
- `138Q` est plus court que `130px`. Avec `130px` (123 caractères), la pilule bouge de 0,39px, et 562 pixels changent.
- `1in` est l'écriture courte d'un rayon assez grand. Avec `40px`, la même image prend 123 caractères. `50%` est aussi long que `1in`, mais il donne des ovales : 5 904 pixels changent.
- Un rayon a besoin de son unité, même sans doctype. Avec `40` (121 caractères), il est ignoré : les pilules ont des bouts carrés, et 3 099 pixels changent.
- `9in` est plus large que nécessaire. `3in` donne la même image avec autant de caractères. Avec `2in`, une bande de 33px reste jaune à droite, et 9 900 pixels changent.
- La couleur transparente est plus courte. Avec `#7e6293`, la couleur de la cible, la même image prend 124 caractères.
- Le `#` sépare les valeurs. Avec un espace devant les deux des ombres, la même image prend 124 caractères.
- La page n'a pas de doctype, les largeurs et les marges peuvent donc se passer d'unité. Avec `px` sur ces cinq valeurs, la même image prend 132 caractères.
- Rien n'est fermé à la fin. Avec `}</style>`, la même image prend 131 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), la pilule de gauche et la barre sont exactement à leur place. La pilule de droite est 0,39px trop à droite : dans la cible, elle va de x = 225 à 305. Dans mon rendu, la colonne x = 225 est un mélange de jaune et de violet, et la colonne x = 305 aussi. Quelques pixels diffèrent aussi au bord des bouts ronds.

Le violet est presque le même : `#7d6391` dans mon rendu, `#7e6293` dans la cible. C'est trop peu pour que cela se voie.

Avec un doctype, les largeurs et les marges sans unité sont ignorées. Même en ajoutant `px`, html et body ne remplissent plus la hauteur : html fait 95px de haut au lieu de 230, body fait 0px de haut, et la barre disparaît. Le juge de CSS Battle donne 100 % au code officiel.
