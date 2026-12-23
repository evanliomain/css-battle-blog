---
title: "De la place pour une seule tuile : deux arcs encadrés en 127 caractères"
ref: 2026-04-08
permalink: /fr/2026/04/08/de-la-place-pour-une-tuile/
description: "Comment la bordure de html fait un cadre, et comment une tuile de dégradé, large de 70 % et rendue unique par space, coupe un anneau en deux arcs, dans la cible CSS Battle du 8 avril 2026."
target: /assets/targets/2026-04-08.png
target_url: https://cssbattle.dev/play/ZdPquusA1M62ZRNrSzkt
colors: ["#4a9a86", "#fae29e"]
player: koenh
chars: 127
score: 719.23
match: 100
code: |
  <style>&{margin:30 130;border:5vw solid#FAE29E;background:50%/70%space#4A9A86 radial-gradient(1q,#0000 45px,#FAE29E 0 90q,#0000
---

La cible du 8 avril montre un cadre jaune sur un canevas vert, avec deux arcs jaunes épais à l'intérieur, un en haut et un en bas. KoenH dessine tout avec html seul. Sa bordure est le cadre. Les deux arcs sont un seul anneau, peint par un dégradé dans une tuile trop étroite pour lui.

Avec **Couleurs pédagogiques**, la bordure et chaque arrêt du dégradé prennent leur propre couleur, même les arrêts transparents.

{% include animations/2026-04-08.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                          /* html */
  margin: 30 130;            /* une boîte de 140 × 240 au milieu */
  border: 5vw solid #FAE29E; /* 20px : le cadre */
  background:
    50% / 70%                /* une tuile centrée, large de 70px */
    space                    /* que des tuiles entières : une seule tient */
    #4A9A86                  /* tout le canevas */
    radial-gradient(
      1q,                    /* un cercle de 0,945px de rayon */
      #0000 45px,            /* le trou */
      #FAE29E 0 90q,         /* l'anneau, de 45px à 85,04px */
      #0000                  /* plus rien après */
      /* la fin du code ferme le reste */
```

## Comment ça marche

### 1. html est le cadre

Au premier niveau d'une feuille de style, `&` est la racine de la page : html. Ses marges n'ont pas d'unité : les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px.

- Largeur : 400 − 2 × 130 = 140px.
- Hauteur : en mode quirks, html remplit la hauteur de la fenêtre moins ses marges : 300 − 2 × 30 = 240px.

getBoundingClientRect donne 140 × 240 en (130, 30). `5vw`, c'est 5 % de 400px : la bordure fait 20px d'épaisseur. À l'intérieur, il reste 100 × 200.

### 2. Le fond va au canevas

html est la racine : le navigateur peint donc son fond sur tout le canevas, pas seulement dans sa boîte. `#4A9A86` colore la page. La bordure, elle, reste sur la boîte.

Le dégradé va aussi au canevas, mais il reste placé d'après la boîte de html : sa référence est la zone de 100 × 200 à l'intérieur de la bordure.

### 3. Un dégradé plus grand que son cercle

`1q`, c'est un quart de millimètre, soit 0,945px. Avec une seule longueur, le dégradé est un cercle, et c'est son rayon. Il est minuscule, mais les arrêts en px ne s'y limitent pas : ils continuent, à leur propre distance du centre.

- `#0000 45px` : transparent jusqu'à 45px. C'est le trou.
- `#FAE29E 0 90q` : jaune jusqu'à 90q, soit 85,04px. Son début, `0`, est avant l'arrêt précédent. Un arrêt ne peut pas revenir en arrière : il compte donc pour 45px, et le bord est net.
- `#0000` : transparent à nouveau. Sans position, le dernier arrêt est à 100 %, le rayon du cercle : 0,945px. C'est avant 90q, donc il compte pour 90q, et ce bord est net aussi.

Le résultat est un anneau de 40,04px d'épaisseur.

### 4. Une tuile trop étroite

`70%` est la largeur de la tuile : 70 % de 100px, donc 70px. Sa hauteur n'est pas écrite. Un dégradé n'a pas de taille à lui, donc la tuile prend toute la hauteur, 200px. `50%` la centre : elle va de x = 165 à x = 235.

L'anneau fait 170,08px de large. La tuile n'en montre que les 70px du milieu, et le trou fait 90px de large : à mi-hauteur, il prend toute la largeur de la tuile. L'anneau est donc coupé en deux : un arc en haut, un arc en bas.

### 5. Une seule tuile

Un fond se répète par défaut. Comme celui de html va au canevas, les tuiles couvriraient tout le canevas, même hors du cadre.

`space` ne garde que les tuiles entières qui tiennent dans la zone de référence, et répartit l'espace libre entre elles. Ici, la zone fait 100px de large et 200px de haut. Il y a de la place pour une tuile dans chaque sens. Dans ce cas, rien ne se répète, et la tuile va là où `50%` la place.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- `space` fait quatre caractères de moins que `no-repeat`. Avec `no-repeat` (131 caractères), l'image est la même. Sans aucun mot-clé (122 caractères), les tuiles couvrent le canevas : 50 168 pixels changent. `round` est aussi court que `space`, mais il étire la tuile à 100px et la répète : 52 840 pixels changent.
- `1q` a deux rôles. Il fait du dégradé un cercle, et il met le dernier arrêt avant 90q. Sans `1q,` (124 caractères), le dégradé est une ellipse et 6 204 pixels changent. Avec `circle` (131 caractères), le dernier arrêt est plus loin que 90q, et le jaune s'estompe au lieu de s'arrêter : 2 428 pixels changent.
- `0` fait trois caractères de moins que `45px`. Avec `45px 90q` (130 caractères), l'image est la même. Sans aucun début (125 caractères), le jaune apparaît peu à peu de 45px à 90q : 5 686 pixels changent.
- Le dernier `#0000` n'a pas besoin de position. Avec `#0000 90q` (131 caractères), l'image est la même.
- `#0000` fait six caractères de moins que `transparent`. Avec le mot les deux fois (139 caractères), l'image est la même.
- `90q` fait un caractère de moins que `85px`, et `5vw` un de moins que `20px`. Avec `20px` (128 caractères), l'image est la même. Avec `85px` (128 caractères), 8 pixels changent.
- `&` fait trois caractères de moins que `html`. Avec `html` (130 caractères), l'image est la même. `*` est aussi court que `&`, mais il vise aussi body, qui prend ses propres marges et sa propre bordure : un rectangle jaune de 40 × 140 apparaît, et 5 600 pixels changent.
- La position et la taille viennent avant le dégradé : le dégradé termine donc le code, et sa parenthèse reste ouverte. Avec `50%/70%space` après lui (128 caractères), l'image est la même.
- Un `%` termine une valeur et un `#` en commence une : pas besoin d'espace à cet endroit. Le code en profite dans `solid#`, `70%space` et `space#`. Avec les trois espaces (130 caractères), l'image est la même.
- La fin du code ferme le dégradé et la règle. Avec `)}` (129 caractères), l'image est la même.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible. 151 pixels diffèrent de la cible de plus de 8 sur un canal. Tous sont sur les bords courbes, à moins de 0,61px des deux cercles. Mon rendu n'a que deux couleurs : les bords de l'anneau passent directement du jaune au vert. La cible a 17 couleurs, avec des nuances intermédiaires sur ces bords. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
