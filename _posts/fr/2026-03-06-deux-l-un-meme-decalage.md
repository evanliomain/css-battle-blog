---
title: "Deux L, un même décalage : un cadre privé de deux coins en 109 caractères"
ref: 2026-03-06
permalink: /fr/2026/03/06/deux-l-un-meme-decalage/
description: "Comment quatre ombres de html dessinent un cadre bleu marine, son centre gris et le vert autour : la cible CSS Battle du 6 mars 2026."
target: /assets/targets/2026-03-06.png
target_url: https://cssbattle.dev/play/faAAILKBmFayOBeS2iTI
colors: ["#5dc392", "#243d83", "#d9d9d9"]
player: levito
chars: 109
score: 741.54
match: 100
code: |
  <style>&{margin:30 55 60 85;box-shadow:inset -32q 32q,-32q 32q,inset 0 3in#CCCB,0 0 0 1in#5DC392;color:243D83
---

La cible du 6 mars montre un rectangle gris clair dans un épais cadre bleu marine, sur du vert. Il manque deux coins au cadre : celui en haut à gauche et celui en bas à droite. Le cadre est donc fait de deux L qui ne se touchent que par un point. Veit Lehmann dessine tout avec quatre ombres de html. Les deux premières ont le même décalage : l'une peint un L dans la boîte, l'autre un L dehors.

Les **Couleurs pédagogiques** distinguent les quatre ombres, et la **Vue large** montre où la troisième cache son trou.

{% include animations/2026-03-06.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                          /* html */
  margin: 30 55 60 85;       /* une boîte de 260 × 210px */
  box-shadow:
    inset -32q 32q,          /* L bleu marine dedans : en haut et à droite */
    -32q 32q,                /* L bleu marine dehors : à gauche et en bas */
    inset 0 3in #CCCB,       /* du gris dans toute la boîte */
    0 0 0 1in #5DC392;       /* du vert, sur 96px autour de la boîte */
  color: 243D83              /* le bleu marine des deux premières ombres */
```

## Comment ça marche

Quand je dis qu'un pixel change, un de ses canaux bouge de plus de 8 niveaux sur 255, par rapport à mon rendu du code officiel.

### 1. Une seule boîte, décalée

Au premier niveau, `&` est la racine, html. Rien d'autre ne sert : body est vide et n'a pas de fond, et l'image est la même s'il est en `display:none`.

Les pages de CSS Battle n'ont pas de doctype : elles sont en mode quirks. Dans ce mode, les marges marchent sans unité, et html remplit la hauteur de la page, moins ses marges.

- html fait 400 − 85 − 55 = 260px de large, et 300 − 30 − 60 = 210px de haut.
- Il va de x = 85 à 345, et de y = 30 à 240.

Son centre est en (215 ; 135), 15px trop à droite et 15px trop haut. L'ombre de l'étape 3 dépasse de l'autre côté, et c'est ce qui recentre l'ensemble du dessin.

### 2. Un L dedans

Une ombre `inset` se peint dans la boîte, autour d'un trou. Sans flou et sans étalement, le trou a la taille de la boîte. Sans décalage, on ne verrait rien.

`-32q 32q` déplace le trou de 30,24px vers la gauche et de 30,24px vers le bas. Il découvre deux bandes : une en haut de la boîte, une à droite. Elles font 30,24px d'épaisseur, et forment un L.

### 3. Un L dehors

La deuxième ombre a le même décalage, mais pas de `inset`. C'est une copie de la boîte, déplacée de 30,24px vers la gauche et de 30,24px vers le bas. Une ombre n'est jamais peinte sous sa propre boîte, même quand la boîte est transparente. Il ne reste que ce qui dépasse : un L à gauche et en bas.

Le trou de la première ombre et la copie de la deuxième sont le même rectangle. La première ombre peint ce qui est dans la boîte mais pas dans ce rectangle. La deuxième peint ce qui est dans ce rectangle mais pas dans la boîte. Ce que les deux partagent reste vide : c'est le centre du cadre, et il fait 230 × 180px sur la cible.

Les deux coins manquants ne sont dans aucun des deux rectangles. Ce sont des carrés de 30 × 30px sur la cible.

### 4. Un seul bleu marine pour deux ombres

Ces deux ombres n'ont pas de couleur. Dans ce cas, une ombre prend la valeur `color` de son élément. Le bleu marine n'est écrit qu'une fois, pour les deux.

### 5. Un trou qui tombe hors de la boîte

`inset 0 3in` déplace le trou tout droit vers le bas, de 288px. La boîte ne fait que 210px de haut. Le trou va de y = 318 à 528, sous la boîte, qui finit à y = 240. L'ombre remplit donc tout l'intérieur d'une couleur unie.

`#CCCB` est un gris translucide : `#ccc` avec une opacité de B, soit 11/15 = 73 %. Derrière, il n'y a que la page blanche, car les ombres extérieures s'arrêtent aux bords de la boîte. 73 % de 204 et 27 % de 255 donnent 218 : le gris est `#dadada` dans mon Chrome.

### 6. Du vert partout ailleurs

La dernière ombre n'a ni décalage ni flou, mais elle a un étalement de `1in`. C'est la boîte, agrandie de 96px de chaque côté : de x = −11 à 441, et de y = −66 à 336. Le canevas est couvert. Cette ombre n'est pas peinte sous la boîte non plus, donc l'intérieur reste gris.

### 7. La première au-dessus

Dans une liste d'ombres, la première est au-dessus. L'ordre compte deux fois :

- Le L bleu marine du dedans passe avant le gris. Avec le gris en premier, ce L est caché, et 13 609 pixels changent.
- Le L bleu marine du dehors passe avant le vert. Avec le vert en premier, c'est cet autre L qui est caché, et 13 670 pixels changent.

## Notes de golf

- `color` porte le bleu marine de deux ombres. Avec `#243D83` dans chaque ombre et sans `color`, la même image prend 110 caractères.
- En mode quirks, `color` accepte une couleur hexadécimale sans son `#`. Avec le `#`, la même image prend 110 caractères.
- Cela ne marche pas dans `box-shadow`. Avec ` 5DC392` à la place de `#5DC392`, à longueur égale, toute la propriété est ignorée. Le canevas est tout blanc, et 120 000 pixels changent.
- `32q` prend un caractère de moins que `30px`, et il est là quatre fois. Avec `30px`, le code prend 113 caractères.
- `3in` doit juste atteindre la hauteur de la boîte, 210px. Avec `2in`, à longueur égale, le trou rentre par le bas : une bande blanche de 18px apparaît, et 4 140 pixels changent. Avec `210px`, la même image prend 111 caractères.
- `1in` doit juste atteindre la plus grande marge, 85px. Avec `5pc`, à longueur égale, il ne fait que 80px : une bande blanche de 5px reste à gauche, et 1 500 pixels changent. Avec `85px`, la même image prend 110 caractères.
- `#CCCB` prend 5 caractères, et `#DADADA` en prend 7. Avec `#DADADA`, la même image prend 111 caractères.
- Un `#` suffit à séparer deux valeurs. Avec une espace dans `3in #CCCB` et dans `1in #5DC392`, la même image prend 111 caractères.
- Les marges se passent d'unité. Avec `px` sur chacune, la même image prend 117 caractères.
- `&` remplace `html`. Avec ce nom, la même image prend 112 caractères.
- La fin du code ferme tout. Avec `}</style>`, la même image prend 118 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 939 pixels sont à plus de 8 niveaux de la cible. Ils sont tous sur les quatre bords du rectangle décalé, celui des deux L bleu marine. `32q` vaut 30,24px, et la cible place ces bords à 30px. Avec `30px` à la place de `32q`, aucun pixel n'est à plus de 1 niveau. Ce dernier niveau, c'est le gris : `#dadada` dans mon rendu, `#d9d9d9` sur la cible. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
