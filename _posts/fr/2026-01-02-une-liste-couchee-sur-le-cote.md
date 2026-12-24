---
title: "Une liste couchée sur le côté : quatre disques encadrés en 153 caractères"
ref: 2026-01-02
permalink: /fr/2026/01/02/une-liste-couchee-sur-le-cote/
description: "Comment quatre éléments de liste, leurs puces et un quart de tour de la page dessinent la cible CSS Battle du 2 janvier 2026."
target: /assets/targets/2026-01-02.png
target_url: https://cssbattle.dev/play/Ucqd5CzqKg0HxnF5cW2z
colors: ["#4a9a86", "#fae29e"]
player: beo
chars: 153
score: 693.06
match: 100
code: |
  <li><li r><li><li r><style>[r]{scale:-1}&{rotate:90deg;background:#4A9A86;li{border:solid+11q;color:FAE29E;padding:1 4%9;margin:20 50%20 72;font:25vw/.5'
---

La cible du 2 janvier montre une rangée de quatre cadres jaune pâle sur un fond vert, plus hauts que larges. Chacun contient un disque : en bas, en haut, en bas, puis en haut. Beo écrit une liste de quatre éléments. Le cadre est la bordure de l'élément, et le disque est sa puce. Deux des éléments sont retournés, puis toute la page fait un quart de tour : la colonne devient une rangée.

La **Vue large** montre la page avant son quart de tour, quand le dernier élément est sous le canevas.

{% include animations/2026-01-02.html lang=page.lang %}

## Le code, aéré

```css
<li><li r><li><li r>            /* quatre éléments de liste, dont deux avec un attribut */
<style>
[r] {
  scale: -1                     /* retourne le 2e et le 4e */
}
& {                             /* html */
  rotate: 90deg;                /* un quart de tour, sens horaire */
  background: #4A9A86;          /* vert */
  li {
    border: solid +11q;         /* 10px, dans la couleur du texte */
    color: FAE29E;              /* jaune pâle : bordure et puce */
    padding: 1 4% 9;            /* haut, côtés, bas */
    margin: 20 50% 20 72;       /* haut, droite, bas, gauche */
    /* police de 100px, ligne de 50px, et un nom de police vide */
    font: 25vw/.5'
```

## Comment ça marche

### 1. Quatre éléments en colonne

Chaque `<li>` ferme le précédent : les quatre éléments sont donc côte à côte dans l'arbre, dans body. La balise `<style>` est dans le dernier, et elle n'est pas affichée. L'attribut `r` n'a pas de valeur : `[r]` vérifie seulement qu'il est là.

Au premier niveau de la feuille de style, `&` vise la racine, html. Avant le quart de tour, je mesure :

| | x | y |
| --- | --- | --- |
| html | 0 à 400 | 0 à 420 |
| body | 8 à 392 | 20 à 400 |
| li 1 | 80 à 200 | 20 à 100 |
| li 2 | 80 à 200 | 120 à 200 |
| li 3 | 80 à 200 | 220 à 300 |
| li 4 | 80 à 200 | 320 à 400 |

Le quatrième élément est sous le canevas.

### 2. Des marges qui fusionnent

body garde sa marge par défaut de 8px : il fait donc 384px de large. Les éléments ont 72px de marge à gauche, et 50 % de 384px à droite : 192px. Il reste 120px pour la boîte, bordure comprise.

Les marges de 20 en haut et en bas ne s'ajoutent pas. Entre deux voisins, elles fusionnent : l'écart est de 20px. La première et la dernière fusionnent aussi avec la marge de body, qui commence à y = 20 et finit 20px au-dessus du bas de html.

### 3. Le cadre

`11q`, c'est 10,39px, et Chrome arrondit une bordure vers le bas : 10px. La bordure n'a pas de couleur à elle. Elle prend donc celle du texte, `FAE29E`.

`/.5` règle la hauteur de la ligne sur la moitié de la police : 50px. La hauteur totale de la boîte est de 10 + 1 + 50 + 9 + 10 = 80px.

### 4. Le disque est une puce

Chaque `<li>` a une puce, un disque dans la couleur du texte, et sa taille suit la police. `25vw`, c'est un quart de la largeur de la fenêtre, donc 100px. À cette taille, la puce fait 30px de large.

Il n'y a pas de `<ul>` autour des éléments, et la page est en mode quirks, sans doctype. Dans ce cas, Chrome met la puce dans la boîte : la valeur calculée de `list-style-position` est `inside`. Le `padding` de 4 % sur les côtés, 15,36px, écarte la puce de la bordure. Dans la boîte, avant le quart de tour, le disque va de 25 à 55px du bord gauche.

### 5. Un demi-tour sur deux

`scale:-1` retourne une boîte dans les deux sens, autour de son propre centre. L'image est la même qu'avec un demi-tour. Le cadre est symétrique, il ne change donc pas. La puce passe de la gauche à la droite.

### 6. Un quart de tour pour la page

`rotate:90deg` fait tourner html autour de son centre. Comme html fait 420px de haut, ce centre est en (200 ; 210), et pas au milieu du canevas. Ce qui était en haut passe à droite, et ce qui était à gauche passe en haut. Après le quart de tour, je mesure :

| | x | y | disque |
| --- | --- | --- | --- |
| li 4 | 10 à 90 | 90 à 210 | en bas |
| li 3 | 110 à 190 | 90 à 210 | en haut |
| li 2 | 210 à 290 | 90 à 210 | en bas |
| li 1 | 310 à 390 | 90 à 210 | en haut |

Les quatre sont maintenant dans le canevas, à 10px des côtés et à 90px du haut et du bas. Après le quart de tour, la boîte de html commence à y = 10, mais son fond passe au canevas : les 10px au-dessus sont verts aussi.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `<li>` apporte son disque sans rien écrire de plus. La police règle sa taille, et la ligne donne aussi sa hauteur au cadre.
- La couleur est écrite une seule fois, dans `color`, pour la bordure et pour la puce. Avec la couleur aussi dans la bordure, `solid+11q#FAE29E`, la même image prend 160 caractères. Avec la couleur dans la bordure seulement (147 caractères), les disques sont noirs : 3 000 pixels changent.
- Pas de `#` dans `color` : le mode quirks l'accepte. Avec le `#`, la même image prend 154 caractères. Dans `background`, le `#` est nécessaire : sans lui (152 caractères), le vert est perdu, et 103 048 pixels changent.
- Les deux attributs `r` et `[r]` choisissent les éléments à retourner. Avec `li{&:nth-child(2n){scale:-1}` et sans attribut, la même image prend 161 caractères.
- `scale:-1` prend 5 caractères de moins que `rotate:180deg`, qui donne la même image en 158 caractères. Sans toute la règle `[r]` ni les deux attributs (136 caractères), les quatre disques sont en haut : 2 992 pixels changent.
- `rotate:90deg` est sur html, et fait donc tourner les quatre éléments d'un coup. Sans lui (140 caractères), ils restent en colonne, et 25 690 pixels changent.
- `&`, c'est html en un caractère. Avec `html`, la même image prend 156 caractères.
- `11q` prend un caractère de moins que `10px`, qui donne la même image en 154 caractères. Avec `10q` (153 caractères), la bordure fait 9px de large, et 9 385 pixels changent.
- `50%20` et `4%9` se passent d'espace après le `%`. Avec un espace dans l'un des deux, la même image prend 154 caractères. Avec `192` à la place de `50%`, ou `15` à la place de `4%`, l'espace est nécessaire, et la même image prend aussi 154 caractères.
- `25vw` prend un caractère de moins que `100px`, qui donne la même image en 154 caractères.
- La propriété `font` a besoin d'un nom de police. Un `'` seul ouvre une chaîne vide, et la fin du code la ferme. Avec ` a` à la place de `'`, la même image prend 154 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 164 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les cadres sont exactement ceux de la cible, mais les disques sont décalés de 2px. La cible met leurs centres à x = 50, 150, 250 et 350. Je mesure 48, 152, 248 et 352. 790 pixels diffèrent, tous dans les disques ou sur leurs bords. Leur taille est la même, 30px.

La place de la puce dépend de la police. Le code ne donne pas de nom : le navigateur prend donc sa police par défaut. Quand j'écris `Times New Roman` dans la chaîne, les disques arrivent là où la cible les met. 446 pixels diffèrent encore, sur les bords des disques. L'animation ci-dessus utilise la position de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, `color`, `padding` et `margin` sont ignorés, et 40 010 pixels changent. Avec les `px` et le `#` en plus, 5 984 pixels changent encore : les puces sortent des cadres. Avec aussi `list-style:inside`, l'image est de nouveau la même que la mienne. Le juge de CSS Battle donne 100 % au code officiel.
