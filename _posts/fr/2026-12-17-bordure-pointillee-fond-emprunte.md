---
title: "Bordure pointillée, fond emprunté : neuf points en 96 caractères"
lang: fr
ref: 2026-12-17
permalink: /fr/2026/12/17/bordure-pointillee-fond-emprunte/
description: "Comment une marge partagée, une bordure pointillée de 40px sur le body et un fond du body repris par le canevas dessinent la cible CSS Battle du 17 décembre 2026 : une grille de 3 × 3 points sur fond crème, avec un point corail au centre."
target: /assets/targets/2026-12-17.png
target_url: https://cssbattle.dev/play/iXx3qPrkl1J8xUuoxiPN
colors: ["#3d405b", "#e07a5f", "#cb53"]
player: levito
chars: 96
score: 760.21
match: 100
code: |
  <style>*{margin:30 55;*{border:5ch dotted#3D405B;background:radial-gradient(1q,#E07A5F 5vw,#CB53
---

La cible du 17 décembre est une grille de 3 × 3 points sur un fond crème : huit points bleu ardoise autour d'un point corail. Chaque point fait 40 de large, et ils sont espacés de 70. Veit Lehmann dessine les huit points du tour avec une seule bordure `dotted` sur le `body`. Le point corail et la crème viennent du fond du `body`, que le canevas reprend parce que `html` n'en a pas.

La **vue large** montre les tuiles du fond autour du canevas, et les **couleurs pédagogiques** distinguent `html` du `body`.

{% include animations/2026-12-17.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                /* html, et en dessous */
  margin: 30 55;                   /* html : 290 × 240 en (55, 30) */
  * {                              /* = * * : le body (et la tête, cachée) */
    border: 5ch dotted #3D405B;    /* points de 40px, trois par côté */
    background: radial-gradient(1q, #E07A5F 5vw, #CB53;
                                   /* part au canevas : disque corail, crème autour */
```

## Comment ça marche

### 1. Une marge, deux boîtes

La page n'a pas de doctype : elle est en mode quirks, où `30 55` veut dire 30px en haut et en bas, 55px à gauche et à droite. `*` vise d'abord `html`. En mode quirks, `html` remplit la hauteur du canevas : ses marges laissent une boîte de 290 × 240 en (55, 30).

La règle `*{…}` imbriquée dans `*{…}` veut dire `* *` : tout élément qui a un ancêtre. Le seul visible est le `body`. Il reçoit lui aussi `margin:30 55`, cette fois dans `html`. Le mode quirks étire le `body` sur la hauteur de `html` moins ses propres marges : 240 − 60 = 180. Sa largeur vaut 290 − 110 = 180. Le `body` est donc un carré de 180 × 180 en (110, 60), centré sur (200, 150). J'ai mesuré les deux boîtes dans Chrome.

### 2. Huit points en une bordure

`5ch`, c'est cinq fois la largeur d'un zéro dans la police par défaut de 16px, soit 8px : 40px. Une bordure `dotted` dessine des disques aussi larges que la bordure. Sur un côté de 180, avec des points de 40, Chrome en met trois : un à chaque coin et un au milieu, avec des trous de 30 (40 + 30 + 40 + 30 + 40 = 180). Les points des coins sont partagés par deux côtés : les quatre côtés font 8 points, pas 12. Leurs centres sont en x 130, 200, 270 et y 80, 150, 220, comme sur la cible. Le milieu de la grille, c'est la boîte de contenu vide du `body`.

### 3. Le fond part au canevas

Quand `html` n'a pas de fond, celui du `body` n'est pas peint sur le `body`. Il passe au canevas et le couvre en entier, même hors du `body`. Si je donne un fond blanc à `html`, la crème reste dans le carré de 180 et le reste du canevas devient blanc.

Ce fond reste placé sur la boîte de `html` : une tuile de 290 × 240 en (55, 30), centrée sur (200, 150), répétée dans tous les sens. Je l'ai vérifié avec un disque plus grand : les tuiles voisines ont leur centre en x −90 et 490, et en y −90 et 390. Avec un disque de rayon 20, ces copies n'atteignent jamais le canevas.

### 4. Un disque net

`radial-gradient(1q, …)` commence par une seule longueur : le dégradé est un cercle de rayon 1q, soit 0,945px. Le corail `#E07A5F` va jusqu'à `5vw`, soit 20px sur un canevas de 400. La dernière couleur, `#CB53`, n'a pas de position : elle serait à 100 %, soit 0,945px. Un arrêt de couleur ne peut jamais passer avant celui qui le précède : il est repoussé à 20px. Deux arrêts au même endroit donnent un bord net. Au-delà de la fin, la dernière couleur remplit tout. On obtient un disque corail de rayon 20 en (200, 150), et `#CB53` autour.

### 5. Une crème transparente

`#CB53` est une couleur hexadécimale à quatre chiffres : rgb(204, 187, 85), un jaune moutarde, avec une opacité de 0x33 / 0xff = 0,2. Le canevas dessous est blanc. 255 − 0,2 × (255 − 204) = 244,8, et le même calcul donne 241,4 et 221 : la crème de la cible, à une unité près au plus. Chrome l'affiche en rgb(245, 242, 221).

## Notes de golf

- Une seule `margin`, écrite une fois, dimensionne `html` et le `body`, et la règle de hauteur du mode quirks fait la partie verticale gratuitement.
- Les huit points du tour tiennent en une déclaration `border`. `5ch` fait 40px en 3 caractères.
- Sans fond sur `html`, celui du `body` remplit le canevas : un seul fond fait la crème et le disque du centre.
- `1q` comme taille du cercle fait retomber le dernier arrêt sur `5vw`, pour un bord net sans deuxième position.
- `#CB53` donne la crème en 4 caractères au lieu de 7, grâce au canevas blanc dessous.
- Le code s'arrête dans le dégradé : pas de `)`, pas d'accolades fermantes.

Le code officiel donne la même image dans mon Chrome local, avec quelques bords de points un peu différents de l'anticrénelage de la cible.
