---
title: "Un anneau et une tête par boîte : deux personnes en 131 caractères"
ref: 2026-04-09
permalink: /fr/2026/04/09/un-anneau-et-une-tete-par-boite/
description: "Comment une seule liste de deux ombres donne à html et à body une tête et des épaules, et comment le fond de body va au canevas et laisse body transparent, dans la cible CSS Battle du 9 avril 2026."
target: /assets/targets/2026-04-09.png
target_url: https://cssbattle.dev/play/AIu3P1bpWnDmDnoHLIg7
colors: ["#594c94", "#000", "#fff"]
player: kieron
chars: 131
score: 714.77
match: 100
code: |
  <style>*{box-shadow:0 0 0 5ch,0-50vw 0-5ch;margin:210 170-90 50;border-radius:50%;*{background:#594c94;margin:0-120 0 120;color:fff
---

La cible du 9 avril montre deux personnes sur un canevas violet, une noire et une blanche : une tête ronde, et des épaules rondes et épaisses coupées par le bord du bas. Kieron dessine chaque personne avec un cercle vide et ses deux ombres. html fait la noire, body la blanche, et les deux partagent la même liste d'ombres.

Avec **Vue large**, on voit les deux cercles continuer sous le canevas. Avec **Couleurs pédagogiques**, chaque ombre prend sa propre couleur.

{% include animations/2026-04-09.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body (head et style ne s'affichent pas) */
  box-shadow:
    0 0 0 5ch,               /* agrandie de 40px : les épaules */
    0 -50vw 0 -5ch;          /* remontée de 200px, réduite de 40px : la tête */
  margin: 210 170 -90 50;    /* html : une boîte de 180 × 180 en (50, 210) */
  border-radius: 50%;        /* un cercle */
  * {                        /* * * : body */
    background: #594c94;     /* va à tout le canevas */
    margin: 0 -120 0 120;    /* la même taille, 120px plus à droite */
    color: fff               /* les ombres de body deviennent blanches */
    /* la fin du code ferme le reste */
```

## Comment ça marche

### 1. html est un cercle vide

`*` vise tous les éléments, html compris. Ses marges n'ont pas d'unité : les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px.

- Largeur : 400 − 50 − 170 = 180px.
- Hauteur : en mode quirks, html remplit la hauteur de la fenêtre moins ses marges. Celle du bas est négative, donc elle ajoute de la hauteur : 300 − 210 + 90 = 180px.

getBoundingClientRect donne 180 × 180 en (50, 210). Avec `border-radius:50%`, c'est un cercle de 90px de rayon. Son centre est en (140, 300), sur le bord bas du canevas. On ne peut donc voir que sa moitié haute.

### 2. Les épaules

La première ombre, `0 0 0 5ch`, n'a ni décalage ni flou, seulement un étalement. `1ch` fait 8px dans mon Chrome : l'ombre grandit donc de 40px tout autour, et son rayon vaut 90 + 40 = 130px.

Une ombre n'est jamais peinte sous sa propre boîte. Le milieu reste vide, et il reste un anneau de 40px d'épaisseur.

L'ombre n'a pas de couleur à elle. Elle prend celle du texte, noire par défaut.

### 3. La tête

La seconde ombre, `0 -50vw 0 -5ch`, a un étalement négatif : elle rétrécit de 40px tout autour. Son rayon vaut 90 − 40 = 50px. `-50vw`, c'est la moitié de 400px, vers le haut : son centre passe de y = 300 à y = 100. C'est un disque de 100px, juste au-dessus de l'anneau.

### 4. body, 120px plus à droite

Le `*` imbriqué vaut `* *` : un élément dans un autre. head et style ne s'affichent pas, donc body est la seule boîte qui reste.

body correspond aussi au premier `*` : il a déjà le rayon et les deux ombres. La règle imbriquée ne change que trois choses.

`margin:0-120 0 120` est l'une d'elles. La marge gauche déplace body de 120px. La marge droite, −120, lui rend la même largeur : 180 − 120 + 120 = 180px. En mode quirks, body remplit la hauteur de html, 180px aussi. getBoundingClientRect donne 180 × 180 en (170, 210) : le même cercle, 120px plus à droite.

`color:fff` rend ses deux ombres blanches. body est dans html, donc son anneau est peint par-dessus celui de html.

### 5. Un body transparent

Dans l'anneau blanc, la cible montre un morceau de l'anneau noir. body ne doit donc pas le cacher, alors qu'il a un fond violet.

Ça marche parce que html n'a pas de fond. Dans ce cas, le navigateur prend le fond de body et le peint sur tout le canevas, pas dans la boîte de body. Une seule déclaration colore la page, et body reste transparent.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres sert aux deux boîtes, parce que les ombres prennent `color`. Avec une seconde liste dans body, `#fff` dans chaque ombre et sans `color` (163 caractères), l'image est la même.
- C'est la place de `background` qui compte, pas sa longueur. Dans la première règle (131 caractères aussi), html reçoit également un fond. body garde alors le sien, qui cache l'anneau noir dans l'anneau blanc : 3 572 pixels changent.
- `0-120 0 120` déplace body et garde sa largeur. `margin:0 0 0 120` fait deux caractères de moins (129), mais body ne fait plus que 60px de large : 22 221 pixels changent. Avec `margin:0;translate:120px` (137 caractères), l'image est la même.
- `-90` garde le cercle de html bien rond. Avec `margin:210 170 0 50` (130 caractères), html ne fait que 90px de haut : 28 371 pixels changent.
- Un signe moins commence une nouvelle valeur : il n'a pas besoin d'espace devant lui. Le code en profite quatre fois : `0-50vw`, `0-5ch`, `170-90` et `0-120`. Avec les quatre espaces (135 caractères), l'image est la même.
- `5ch` fait un caractère de moins que `40px`, et `-50vw` un de moins que `-200px`. Avec une seule de ces trois valeurs en px (132 caractères à chaque fois), l'image est la même.
- `fff` marche sans son `#` : le mode quirks l'accepte pour `color`. Avec `#fff` (132 caractères), l'image est la même. Le raccourci `background` ne l'accepte pas : avec `594c94` (130 caractères), le violet disparaît et 79 366 pixels changent.
- `border-radius:50%;` coûte 18 caractères. Sans lui (113 caractères), les têtes et les épaules sont carrées : 23 263 pixels changent.
- Le `*` imbriqué fait trois caractères de moins que `body`. Avec `body{` (134 caractères), l'image est la même.
- La fin du code ferme les deux règles. Avec `}}` à la fin (133 caractères), l'image est la même.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible. 1 867 pixels diffèrent de la cible de plus de 8 sur un canal. Tous sont sur les bords des têtes et des anneaux, à moins de 0,70px des six cercles. Les pixels de bord y ont d'autres nuances : je compte 85 couleurs dans toute la cible et 470 dans mon rendu. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
