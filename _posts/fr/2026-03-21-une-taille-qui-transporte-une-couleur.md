---
title: "Une taille qui transporte une couleur : une croix de points en 152 caractères"
ref: 2026-03-21
permalink: /fr/2026/03/21/une-taille-qui-transporte-une-couleur/
description: "Comment un seul fond, avec une variable qui contient une taille et parfois une couleur, donne la cible CSS Battle du 21 mars 2026 : une croix de points blancs autour d'une barre foncée."
target: /assets/targets/2026-03-21.png
target_url: https://cssbattle.dev/play/H75r3Iu4y6YngxKQB9u5
colors: ["#983c50", "#fff", "#3d101a"]
player: selenit
chars: 152
score: 693.95
match: 100
code: |
  <dl><p><style>*{rotate:90deg;+*{margin:135 60;--s:5ch}p{height:30;margin:85;--s:0#3D101A}background:radial-gradient(1q,#fff 5vh,#0000)0/var(--s,0#983C50
---

La cible du 21 mars montre une croix de dix points blancs sur du bordeaux, avec une barre foncée au milieu. Ilya Streltsyn écrit un seul fond pour toute la page. La taille de son image est dans une variable. Pour deux boîtes, cette variable contient la taille d'une tuile, et elles reçoivent des rangées de points. Pour les deux autres, elle contient une taille de zéro suivie d'une couleur, et elles sont simplement remplies. Le même quart de tour, donné à chaque boîte, forme ensuite la croix.

Les **Couleurs pédagogiques** distinguent les points de body de ceux du dl, et la **Vue large** montre html qui tourne au-delà du canevas.

{% include animations/2026-03-21.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>
<style>
* {                          /* html, body, dl et p */
  rotate: 90deg;             /* les tours s'additionnent */
  + * {                      /* body, qui vient après head */
    margin: 135 60;          /* 280 × 30px */
    --s: 5ch;                /* des tuiles de 40px, pour dl aussi */
  }
  p {
    height: 30;
    margin: 85;              /* 110px de large */
    --s: 0#3D101A;           /* pas d'image, une couleur foncée */
  }
  background:
    radial-gradient(1q, #fff 5vh, #0000)    /* un point blanc, 15px de rayon */
    0 / var(--s, 0#983C50    /* html : pas d'image, du bordeaux */
```

## Comment ça marche

### 1. Quatre boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body tout seul. Le dl va dans body, le p dans le dl, et le `<style>` dans le p. head et `<style>` ne s'affichent pas, il reste donc quatre boîtes : html, body, dl et p.

`+*` vise un élément qui vient juste après un autre, dans le même parent. body vient après head. Le dl, le p et le `<style>` sont chacun le premier élément de leur parent. `+*` ne vise donc que body.

### 2. Trois barres au même endroit

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où une marge sans unité est en px, et où body remplit la hauteur de la page.

- body a des marges de 135px et 60px. Il fait 400 − 120 = 280px de large et 300 − 270 = 30px de haut.
- Le dl est aussi large que body. Sa hauteur vient du p, 30px. Il recouvre exactement body.
- Le p a 85px de marge de chaque côté : 280 − 170 = 110px de large, et 30px de haut.

Les marges du haut du dl et du p ne poussent rien vers le bas. Elles fusionnent avec celle de body, qui est plus grande. Les trois boîtes ont donc le même centre, (200 ; 150), celui du canevas.

### 3. Un point au bord net

`radial-gradient(1q,…)` est un cercle de 1q de rayon, moins de 1px. Le blanc s'arrête à `5vh`, soit 15px ici, bien au-delà de ce rayon. La couleur transparente n'a pas de position : elle devrait commencer au bout du cercle, avant la fin du blanc. Un arrêt de couleur ne peut pas se trouver avant le précédent, le navigateur le déplace donc à 15px aussi. Les deux sont au même endroit : le disque est blanc jusqu'à 15px, puis transparent d'un coup.

### 4. Une taille, ou une taille et une couleur

Dans `background`, ce qui suit le `/` est la taille de l'image. Ici, c'est `var(--s,0#983C50` : la valeur de `--s`, ou `0#983C50` si elle n'existe pas. Une variable n'est pas limitée à une seule valeur. Elle est collée telle quelle, et peut amener une couleur avec la taille.

- **body** a `--s:5ch`. Un `ch` est la largeur du chiffre 0, 8px ici, les tuiles font donc 40px de large. Leur hauteur est celle de la boîte, 30px. Dans 280px, il y a exactement 7 tuiles, donc 7 points de 30px de diamètre, espacés de 10px.
- **Le dl** n'a pas de `--s` à lui. Une variable s'hérite, il reçoit donc `5ch` de body, et 7 points lui aussi.
- **Le p** a `--s:0#3D101A`. Une image de taille 0 n'est pas dessinée. Il ne reste que la couleur foncée.
- **html** n'a pas de `--s`, et personne dont en hériter. Il prend la valeur de repli : pas d'image, et la couleur bordeaux. Comme html est la racine de la page, cette couleur va à tout le canevas.

### 5. Les tours s'additionnent

Chaque boîte tourne de 90° autour de son propre centre, et emporte ses enfants. Les quatre centres sont au même endroit, rien ne s'éloigne donc.

- html tourne de 90°. Sa couleur couvre déjà le canevas, cela ne se voit donc pas.
- body est à 180° : horizontal, avec ses points à x = 80, 120, 160, 200, 240, 280 et 320.
- Le dl est à 270° : vertical, avec ses points à y = 30, 70, 110, 150, 190, 230 et 270.
- Le p est à 360° : de nouveau horizontal, de x = 145 à 255 et de y = 135 à 165.

Le p se peint en dernier. Il cache trois points de body et celui du milieu du dl. Sur 14 points, il en reste 10.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- La variable évite de répéter `background`. Une façon de s'en passer : un fond bordeaux dans `*`, les points dans un `*` imbriqué, et la couleur foncée dans `p`. La même image prend alors 158 caractères.
- `background` vient en dernier, après les règles imbriquées. Il appartient toujours à `*`, et les règles imbriquées ne définissent aucun fond : rien ne lui fait concurrence. À la fin du code, le `)` et le `}` qui ferment peuvent être omis. Avec `background` juste après `rotate`, la même image prend 153 caractères.
- `+*` fait deux caractères de moins que `body`, qui en prend 154 pour la même image. Avec `*` seul (151 caractères), le dl reçoit les marges aussi. Il ne fait plus que 160px de large, il ne reste aucune largeur au p, et 8 120 pixels changent.
- html doit tourner aussi. Si seules les boîtes qu'il contient tournent, avec `*{rotate:90deg}` en règle imbriquée (154 caractères), la croix est couchée sur le côté, avec la barre debout : 4 800 pixels changent. Sans aucun `rotate` (139 caractères), tout reste sur une seule rangée : 4 296 pixels changent.
- Le dl est là pour la colonne. Sans lui (148 caractères), il manque une rangée de points et la barre est debout : 7 664 pixels changent. Un deuxième `<p>` ne convient pas, car un p ne peut pas en contenir un autre : le premier est fermé, et avec `<p><p>` (151 caractères), 16 134 pixels changent.
- `height:30` donne sa hauteur au p, et au dl qui l'entoure. Sans lui (142 caractères), la barre et la colonne disparaissent : 7 596 pixels changent.
- `margin:85` règle quatre marges, mais seules celles de gauche et de droite comptent. `margin:0 85` donne la même image en 154 caractères.
- `1q` est la façon la plus courte que je connaisse de demander un cercle. Sans lui (149 caractères), le dégradé est une ellipse plus large que haute, qui s'estompe jusqu'aux coins de la tuile : 6 890 pixels changent. Avec `circle`, la couleur transparente a aussi besoin d'une position, `#0000 0`, et la même image prend 158 caractères.
- `5ch` et `5vh` font chacun un caractère de moins que `40px` et `15px`, qui en prennent 153 pour la même image.
- Pas besoin d'espace avant un `#` : avec `0 #3D101A`, la même image prend 153 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>`, la même image prend 162 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), les dix points et la barre sont là où la cible les place, mais les bords des points ne sont pas lissés. 470 pixels diffèrent de la cible de plus de 8 sur un canal, jusqu'à 195. Ils sont tous à moins de 1px du bord d'un point. Chrome 143, 151 et 160 donnent exactement la même image que mon Chrome. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
