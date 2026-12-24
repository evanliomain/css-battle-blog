---
title: "Douze ombres autour d'une boîte invisible : un losange creux en 126 caractères"
ref: 2025-08-19
permalink: /fr/2025/08/19/douze-ombres-autour-d-une-boite-invisible/
description: "Comment html et body, au même endroit, dessinent les douze barres de la cible CSS Battle du 19 août 2025 avec une seule liste de six ombres, retournée une fois par scale:-1."
target: /assets/targets/2025-08-19.png
target_url: https://cssbattle.dev/play/ftyzL7ZK1Istn928KBRt
colors: ["#fdebeb", "#de6b67"]
player: eguiluz
chars: 126
score: 720.37
match: 100
code: |
  <style>*{margin:35%170;color:DE6B67;box-shadow:0 5ch,0 5pc,0 30vw,63Q 5vw,63Q -5vw,30vw 0;*{background:#e662;margin:0;scale:-1
---

La cible du 19 août montre douze petites barres corail sur un fond rose très pâle. Huit d'entre elles se touchent par les coins et forment un losange creux, aux côtés en escalier. Deux autres barres sont au-dessus, et deux en dessous. David Eguiluz met html et body au même endroit, au centre du canevas, et leur donne les six mêmes ombres. `scale:-1` retourne body, et ses six barres passent de l'autre côté. Les deux boîtes, elles, ne se voient jamais.

Les **Couleurs pédagogiques** montrent quelles barres viennent de html et lesquelles viennent de body.

{% include animations/2025-08-19.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                     /* html, et body aussi */
  margin: 35%170;       /* html : 60 × 20px, au centre */
  color: DE6B67;        /* la couleur des ombres */
  box-shadow:
    0 5ch,              /* 40px plus bas */
    0 5pc,              /* 80px plus bas */
    0 30vw,             /* 120px plus bas */
    63Q 5vw,            /* 59,53px à droite, 20px plus bas */
    63Q -5vw,           /* 59,53px à droite, 20px plus haut */
    30vw 0;             /* 120px à droite */
  * {                   /* body */
    background: #e662;  /* va sur le canevas */
    margin: 0;          /* la même boîte que html */
    scale: -1           /* un demi-tour, avec ses ombres */
```

## Comment ça marche

### 1. Une boîte de la taille d'une barre

Une marge en % se calcule toujours sur la largeur, même en haut et en bas. 35 % de 400px font 140px. La seconde valeur n'a pas d'unité. La page n'a pas de doctype, elle est donc en mode quirks, et `170` est lu en px.

En mode quirks, html remplit aussi la hauteur de la fenêtre, moins ses marges. Il fait 400 − 2 × 170 = 60px de large et 300 − 2 × 140 = 20px de haut : exactement la taille d'une barre. Il va de x = 170 à x = 230, et de y = 140 à y = 160.

### 2. body au même endroit

Le second `*` est dans le premier : il vise ce qui est à l'intérieur de html, donc body. Il vise aussi head et style, mais ils ne sont pas affichés. Avec `margin:0`, body remplit html. Je mesure la même boîte pour les deux.

### 3. Un rouge transparent donne le rose

`#e662` est l'abrégé de `#ee666622` : un rouge avec une opacité de 34/255, environ 13 %. html n'a pas de fond, celui de body va donc sur tout le canevas. Sur le blanc de la page, il donne `#fdebeb` dans mon Chrome.

body ne le peint pas une seconde fois dans sa propre boîte. La boîte a donc la même couleur que le reste, et rien ne se voit au centre.

### 4. Six ombres, trois vers le bas et trois vers la droite

Les ombres n'ont pas de couleur à elles, elles prennent donc celle du texte, `DE6B67`. En mode quirks, `color` accepte une couleur hexadécimale sans son `#`. Il n'y a ni flou ni agrandissement : chaque ombre est une copie nette de la boîte, de 60 × 20px.

| ombre | en px | barre de html, x | y |
| --- | --- | --- | --- |
| `0 5ch` | 0 ; 40 | 170 à 230 | 180 à 200 |
| `0 5pc` | 0 ; 80 | 170 à 230 | 220 à 240 |
| `0 30vw` | 0 ; 120 | 170 à 230 | 260 à 280 |
| `63Q 5vw` | 59,53 ; 20 | 229,53 à 289,53 | 160 à 180 |
| `63Q -5vw` | 59,53 ; -20 | 229,53 à 289,53 | 120 à 140 |
| `30vw 0` | 120 ; 0 | 290 à 350 | 140 à 160 |

Un `Q` est un quart de millimètre, soit 0,945px. Un `pc` fait 16px. `vw` est 1 % de la largeur du canevas, soit 4px. `5ch` fait cinq fois la largeur d'un 0 : 40px dans mon Chrome.

### 5. Un demi-tour

body a la même boîte et les mêmes ombres. Sans `scale`, ses barres couvriraient donc celles de html. `scale:-1` le retourne de gauche à droite et de haut en bas. C'est un demi-tour autour de son centre, (200 ; 150), qui est aussi le centre du canevas.

La boîte reste au même endroit, et les six barres changent de côté : trois passent en haut, trois passent à gauche. Aucune barre n'en couvre une autre. Cela en fait douze.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| colonne du milieu, 6 barres | 170 à 230 | 20, 60, 100, 180, 220 et 260 | 60 × 20px chacune |
| à gauche, 2 barres | 110 à 170 | 120 et 160 | 60 × 20px chacune |
| à droite, 2 barres | 230 à 290 | 120 et 160 | 60 × 20px chacune |
| aux deux bouts, 2 barres | 50 à 110, 290 à 350 | 140 | 60 × 20px chacune |
| trou au centre | 170 à 230 | 120 à 180 | 60 × 60px |

Pour les barres, y est le bord du haut.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change par rapport à mon rendu du code officiel.

- `scale:-1` évite la moitié de la liste. Avec une seule boîte, `&{margin:35%170;color:DE6B67;box-shadow:0 5ch,0 5pc,0 30vw,63Q 5vw,63Q -5vw,30vw 0,0-5ch,0-5pc,0-30vw,-63Q -5vw,-63Q 5vw,-30vw 0;background:#e662` après le `<style>` donne la même image en 152 caractères en tout.
- Sans `scale:-1` (117 caractères), les barres de body couvrent celles de html. Il manque six barres, et 7 320 pixels changent.
- `scale:-1` est plus court que `rotate:180deg`, qui donne la même image en 131 caractères.
- `margin:0` est nécessaire. Sans cette déclaration (117 caractères), body reprend 170px de marge de chaque côté, dans une boîte de seulement 60px de large. Il fait 0px de large, et ses barres disparaissent. html gagne aussi 1px de haut, et ses barres avec lui. 7 680 pixels changent.
- `#e662` prend 5 caractères. La couleur opaque `#fdebeb` donne la même image en 128 caractères.
- Avec cette couleur transparente, le fond doit être dans la règle intérieure. Dans l'autre (126 caractères aussi), html a son propre fond, et body peint le sien une seconde fois dans sa boîte : un rectangle de 60 × 20px devient plus foncé, soit 1 200 pixels.
- `35%170` se passe d'espace, car le `%` termine la première valeur. `140 170` donne la même image en 127 caractères.
- `63Q -5vw` garde son espace. Dans `63Q-5vw` (125 caractères), le navigateur lit `Q-5vw` comme une seule unité inconnue. Il ignore alors tout le `box-shadow`, et les douze barres disparaissent.
- `5ch`, `5pc`, `5vw` et `30vw` prennent chacun un caractère de moins que `40px`, `80px`, `20px` et `120px`. Chacune de ces valeurs donne la même image. `5vw` et `30vw` servent deux fois.
- `63Q` prend un caractère de moins que `60px`, et sert deux fois aussi. Avec `60px`, le code prend 128 caractères. Les bords tombent alors sur des pixels entiers, et 160 pixels changent.
- Les six ombres partagent la couleur du texte. Avec `#DE6B67` écrit dans chacune, et sans `color`, la même image prend 155 caractères.
- `DE6B67` économise le `#`. Avec lui, la même image prend 127 caractères. Le fond garde le sien : avec `e662` (125 caractères), il n'est pas valide, et le canevas est blanc.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 128 caractères.
- Rien n'est refermé à la fin. Avec `}}</style>` en plus, la même image prend 136 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 105 680 pixels diffèrent de la cible :

- 105 520 sont dans le fond. Il est `#fdebeb` dans mon rendu et `#fcebeb` dans la cible, un seul niveau d'écart dans le rouge ;
- 160 sont sur les bords gauche et droit des quatre barres en `63Q`. 59,53px n'est pas un nombre entier de pixels, ces bords sont donc un peu flous.

Avec `60px` à la place de `63Q` et `#fcebeb` à la place de `#e662` (130 caractères), aucun pixel ne diffère de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la couleur sont ignorées, et les douze barres disparaissent. Écrire `170px` et `#DE6B67` ne suffit pas. Avec aussi `height:20px`, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
