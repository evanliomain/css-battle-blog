---
title: "Deux ombres, une découpe : un tuyau coudé en 108 caractères"
ref: 2026-02-15
permalink: /fr/2026/02/15/deux-ombres-une-decoupe/
description: "Comment une seule ombre, partagée par html et body et découpée par html, dessine la cible CSS Battle du 15 février 2026, un tuyau vert olive à la courbe concave."
target: /assets/targets/2026-02-15.png
target_url: https://cssbattle.dev/play/UCXB2cWIrV9BuZ7kWHEy
colors: ["#b5bd49", "#2b2e81"]
player: h_blierzt
chars: 108
score: 742.9
match: 100
code: |
  <style>*{border-radius:64q;margin:55%120-80 0;box-shadow:2in -5pc#B5BD49;*{background:#2B2E81;margin:0-72 80
---

La cible du 15 février montre un tuyau vert olive sur un fond indigo. Il entre par le côté droit, s'arrête à gauche sur un bout rond, et une large branche descend jusqu'en bas du canevas. Une courbe concave relie la barre et la branche. H_Bliertz le dessine avec une seule ombre, donnée à deux boîtes. L'ombre de body fait la barre et son bout rond. L'ombre de html fait la branche, et html y découpe la courbe.

Les deux boîtes ne peignent rien, et elles dépassent du canevas. Avec la **Vue large** et les **Couleurs pédagogiques**, on les voit toutes les deux et on distingue leurs ombres.

{% include animations/2026-02-15.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  border-radius: 64q;        /* 60,47px */
  margin: 55% 120 -80 0;     /* html fait 280 × 160, en (0 ; 220) */
  box-shadow: 2in -5pc #B5BD49;   /* olive, 192px à droite, 80px plus haut */
  * {                        /* tout ce qui est dans html : body */
    background: #2B2E81;     /* indigo, peint sur le canevas */
    margin: 0 -72 80         /* body fait 424 × 80, en (-72 ; 220) */
```

## Comment ça marche

### 1. Deux règles pour deux boîtes

`*` vise tous les éléments : html, head, style et body. Le `*` imbriqué vise tous les éléments placés dans un autre, donc tous sauf html. head et style ne sont pas affichés. Il reste deux boîtes.

html reçoit seulement la règle extérieure. body reçoit les deux. Il garde le rayon et l'ombre de la règle extérieure, ajoute un fond et remplace les marges : les deux règles ont le même poids, zéro, donc la dernière gagne.

### 2. La boîte de html

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px dans `margin`. Les quatre valeurs sont le haut, la droite, le bas et la gauche.

Une marge en % est une part de la largeur, même en haut : 55 % de 400, c'est 220px. html fait 400 - 120 = 280px de large.

En mode quirks, html remplit aussi la hauteur de la fenêtre, moins ses marges. La marge du bas est négative, elle ajoute donc de la hauteur : 300 - 220 + 80 = 160px. La boîte va de (0 ; 220) à (280 ; 380). Sa moitié basse est sous le canevas.

### 3. La boîte de body

En mode quirks, body remplit html de la même façon. Le -72 de chaque côté le rend plus large que html : 280 + 72 + 72 = 424px. Le 80 du bas lui laisse 160 - 80 = 80px de haut. La boîte va de (-72 ; 220) à (352 ; 300).

### 4. Un fond pour le canevas

html n'a pas de fond. Dans ce cas, le navigateur prend celui de body et le peint sur tout le canevas. La boîte de body reste alors vide. On le voit sur l'image : le point (300 ; 260) est dans cette boîte, mais il est vert olive.

### 5. Un rayon, deux arrondis

`64q` vaut 60,47px, car un q est un quart de millimètre. html fait 160px de haut, il y a donc la place pour deux arrondis de cette taille de chaque côté.

body ne fait que 80px de haut. Deux arrondis de 60,47px n'y tiennent pas, le navigateur les réduit donc tous jusqu'à ce qu'ils tiennent : 40px. Les bouts gauche et droit de body sont des demi-cercles. Une ombre a les mêmes arrondis que sa boîte.

### 6. L'ombre de html : la branche

`2in` vaut 192px, et `-5pc` fait monter de 80px. L'ombre de html va de (192 ; 140) à (472 ; 300). Le canevas la coupe en x = 400, on ne voit donc jamais ses deux arrondis de droite.

Une ombre n'est pas peinte sous sa propre boîte, même quand la boîte est transparente. Ici, html cache la partie en bas à gauche de son ombre : tout ce qui est à gauche de x = 280 et sous y = 220, sauf en dehors de son arrondi. Cet arrondi, de 60,47px de rayon, est la courbe concave du tuyau. L'indigo en dessous, c'est le canevas.

### 7. L'ombre de body : la barre

L'ombre de body se déplace de la même distance. Elle va de (120 ; 140) à (544 ; 220), et le canevas coupe aussi son bout droit. Son bout gauche est le demi-cercle de la cible.

Elle s'arrête en y = 220, là où commence la boîte de body, rien n'y est donc découpé.

### 8. Deux ombres, une forme

body est dans html, son ombre est donc peinte après, par-dessus. Les deux ombres se chevauchent de x = 192 jusqu'au côté droit du canevas, entre y = 140 et y = 220. Elles ont la même couleur, ça ne se voit donc pas. Et c'est utile : l'ombre de html a aussi un arrondi en (192 ; 140), et la barre le couvre.

La branche reste visible dans la boîte de body. Une ombre n'est découpée que par sa propre boîte, et celle-ci appartient à html.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Un rayon et une ombre pour deux boîtes. Avec les deux lignes écrites dans chaque règle, et `&` pour html seul, la même image prend 153 caractères.
- Le sélecteur extérieur doit viser body aussi. Avec `&`, la longueur est la même, mais body n'a pas d'ombre, et 5 945 pixels changent : la barre commence en x = 192 au lieu de 120.
- `*` suffit pour body. Avec `body` à la place, la même image prend 111 caractères.
- Le fond doit être dans la règle imbriquée. Dans la règle extérieure, la longueur est la même, mais html l'a aussi. body peint alors sa propre boîte, par-dessus la branche, et 5 949 pixels changent.
- Le -72 est nécessaire. Avec `0 0 80` (107 caractères), body est aussi large que html, son ombre commence en x = 192, et 5 511 pixels changent.
- Le 80 de la fin est nécessaire. Sans lui (105 caractères), body fait 160px de haut et garde son rayon de 60,47px. Le bout gauche n'est plus un demi-cercle, et 871 pixels changent.
- Trois valeurs suffisent pour les marges de body, parce que celle de gauche copie celle de droite. Celle de droite ne sert pas à l'image, mais écrire celle de gauche seule demande quatre valeurs : `0 0 80-72`, et 110 caractères.
- Un signe moins peut toucher le nombre qui le précède, comme dans `120-80` et `0-72`, et `120` peut toucher le `%`. Mais `2in -5pc` a besoin de son espace : `2in-5pc` se lit comme un seul nombre avec une drôle d'unité, et il n'y a plus d'ombre du tout.
- `55%` fait un caractère de moins que `220 `, avec l'espace dont 220 a besoin.
- `5pc` fait un caractère de moins que `80px`, et `2in` deux de moins que `192px`.
- `64q` fait un caractère de moins que `60px`. La courbe est plus grande de 0,47px, et 86 pixels diffèrent entre les deux.
- En mode quirks, les marges se passent d'unité. Avec `px` sur les quatre nombres autres que 0, la même image prend 117 caractères.
- Rien n'est fermé. Avec les deux accolades et le `</style>`, la même image prend 118 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible, aux mêmes endroits. L'image de la cible est un JPEG, et ses couleurs varient un peu autour des formes. 1 211 pixels diffèrent de plus de 8 sur un canal, tous à 7px d'un bord au maximum. 48 d'entre eux diffèrent de plus de 60, tous sur les courbes. 40 sont sur le bout rond, où le vert olive de la cible va un peu plus loin. Les 8 derniers sont sur la courbe concave, où c'est l'indigo qui va un peu plus loin.

Mon Chrome compte aussi une page de 380px de haut, plus que le canevas. Si votre navigateur affiche une barre de défilement qui prend de la largeur, l'image est déformée : avec une barre de défilement de 15px, 55 % font 211,75px, la barre du tuyau fait 88,25px de haut au lieu de 80, et la branche commence en x = 265 au lieu de 280. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
