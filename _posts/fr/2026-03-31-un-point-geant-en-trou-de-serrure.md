---
title: "Un point géant en trou de serrure : un cadenas en 169 caractères"
ref: 2026-03-31
permalink: /fr/2026/03/31/un-point-geant-en-trou-de-serrure/
description: "Comment une bordure dessinée par html et body, et un point dans une police de 507px, font le cadenas de la cible CSS Battle du 31 mars 2026."
target: /assets/targets/2026-03-31.png
target_url: https://cssbattle.dev/play/Ioy2OzzBBdX6jHACAnht
colors: ["#d96c7b", "#4c455b"]
player: emohdaziz
chars: 169
score: 679.9
match: 100
code: |
  <p>.<style>&,*+*{color:4c455b;border:5ch solid;margin:110 50 20;background:#d96c7b;*{margin:-59%9%103;border-radius:2in 2in 0 0;border-bottom:0;*{margin:-13;font:537q/0"
---

La cible du 31 mars est un cadenas gris-violet sur un fond rose, avec un trou de serrure rond. Mohamed Ali dessine le cadenas avec une seule bordure, utilisée deux fois : html est le corps du cadenas, et body est l'anse. Le trou de serrure est du texte : un simple point, dans une police de 507px.

La **Vue large** montre la boîte de texte du point, bien plus haute que le canevas. Les **Couleurs pédagogiques** séparent les deux bordures.

{% include animations/2026-03-31.html lang=page.lang %}

## Le code, aéré

```css
<p>.                               /* le trou de serrure */
<style>
&, * + * {                         /* html, et body après head */
  color: 4c455b;                   /* pour les bordures et le point */
  border: 5ch solid;               /* 40px */
  margin: 110 50 20;               /* seul html la garde */
  background: #d96c7b;             /* celui de html va à tout le canevas */
  * {                              /* body et p */
    margin: -59% 9% 103;           /* seul body la garde */
    border-radius: 2in 2in 0 0;    /* dessiné à 90,2px */
    border-bottom: 0;              /* l'anse est ouverte */
    * {                            /* p */
      margin: -13;
      font: 537q/0"                /* 507,4px, sans hauteur, nom de police vide */
      /* la fin du code ferme le reste */
```

## Comment ça marche

### 1. Qui reçoit quoi

La page est html > body > p, avec le point et le `<style>` dans p.

- `&`, au premier niveau, vise la racine : html.
- `*+*` vise un élément juste après un frère. body suit `<head>`, il est donc visé. Le `<style>` suit un point, qui est du texte et pas un élément : il ne l'est pas. p n'a pas non plus de frère avant lui.
- Le premier `*` imbriqué vise tout ce qui est dans html : body et p. `<head>` et `<style>` aussi, mais ils ne s'affichent pas.
- Le deuxième `*` imbriqué demande un niveau de plus : c'est p.

html et body reçoivent donc la bordure et le fond, et p n'a ni l'une ni l'autre. body prend ensuite les marges de la première règle imbriquée, et p celles de la deuxième.

### 2. html : le corps du cadenas

`5ch`, c'est cinq fois la largeur d'un « 0 ». Dans la police par défaut de 16px, un « 0 » fait 8px de large dans mon Chrome : la bordure fait 40px d'épaisseur. Elle ne donne pas de couleur, elle prend donc `color`.

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks. Un simple nombre compte en px dans `margin`, `4c455b` est lu comme une couleur sans son `#`, et html remplit la hauteur de la page. html fait 400 − 2 × 50 = 300px de large et 300 − 110 − 20 = 170px de haut, en (50, 110). À l'intérieur de sa bordure, il reste 220 × 90.

Son fond est peint sur tout le canevas : c'est le rose.

### 3. body : la même bordure, tirée vers le haut

`-59%9%103`, ce sont trois valeurs. Un `%` termine un nombre, le suivant peut donc commencer tout de suite : −59 % en haut, 9 % sur les côtés, 103px en bas.

Une marge en % compte sur la largeur du parent, même en haut. Ici, c'est 220px : −129,8px et 19,8px. body commence en (109,8 ; 20,2) et fait 220 − 2 × 19,8 = 180,4px de large.

`border-bottom:0` retire le côté du bas. Il reste une arche avec deux jambes.

### 4. Le haut arrondi

`2in` vaut 192px. Deux coins de 192px demandent 384px, et le côté ne fait que 180,4px. Chrome les réduit tous les deux à la même échelle, jusqu'à 90,2px : la moitié du côté. Ils se rejoignent au milieu et font un demi-cercle.

### 5. L'ouverture

Le côté haut de la bordure de html traverse l'anse. body est peint par-dessus html, et il a son propre fond rose : entre les deux jambes, il cache cette barre. Quand j'ajoute `body{background:none}`, la barre revient, et 4 000 pixels changent : 100 × 40.

### 6. Le trou de serrure

`537q` vaut 537 × 96 / 101,6 = 507,4px. Le `"` seul ouvre un nom de police, et la fin du code le ferme : le nom est vide, et Chrome prend sa police par défaut. Dans le mien, c'est Times, où un point est un disque.

À cette taille, la ligne ferait 584px de haut, et html et body s'étireraient autour. `/0` met la hauteur de ligne à 0 : p n'a pas de hauteur, et le point s'affiche quand même. La boîte de texte est centrée sur cette ligne plate, elle dépasse donc largement le canevas en haut et en bas.

p commence en (136,8 ; 47,2). Dans mon Chrome, l'espace vide à gauche du point fait 54,5px, et le disque fait 56,2px de large.

### 7. −13, pour deux choses

`margin:-13` déplace d'abord p de 13px vers la gauche et de 13px vers le haut, et le point suit.

Il change aussi la hauteur de body. body n'a pas de bordure en bas, la marge basse de p rejoint donc celle de body : 103 − 13 = 90. En mode quirks, body remplit html, marges comprises : 90 + 129,8 − 90 = 129,8px. Il finit à y = 150, exactement là où finit la barre du haut de html.

J'ai vérifié : avec `margin:0` sur p, body ne fait que 116,8px de haut. Il s'arrête à y = 137, et 13px de la barre restent visibles.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une seule `color` sert à deux bordures et au point. Avec la couleur dans la bordure, `5ch solid#4c455b`, et un `color:4c455b` à part pour p, la même image prend 176 caractères.
- `color:4c455b` se passe de `#` : avec lui, la même image prend 170 caractères. `background`, lui, en a besoin. Sans son `#` (168 caractères), la déclaration est invalide, le canevas reste blanc, et 81 806 pixels changent.
- `&` est html en un caractère : `html` donne la même image en 172 caractères. `*+*` fait un caractère de moins que `body`, qui la donne en 170.
- Les deux sélecteurs sont nécessaires. Avec `&{` seul (165 caractères), body n'a pas de bordure : l'anse disparaît, et 17 214 pixels changent. Avec `*{` (165 caractères), p reçoit aussi une bordure et un fond, et 43 327 pixels changent.
- Les deux `%` économisent deux espaces. `-59% 9% 103` donne la même image en 171 caractères. `-130 20 103`, en px, en prend aussi 171. Là, 136 pixels changent, tous sur le point, qui bouge de 0,2px.
- `103` compense le −13 de p. Avec `90` (168 caractères), les jambes de l'anse descendent 13px trop bas, et 1 040 pixels changent. Pour corriger, il faut `margin:-13-13 0` sur p : la même image en 173 caractères.
- p a besoin de sa propre marge. Sans `margin:-13` (158 caractères), il prend le `-59%9%103` de la règle au-dessus. Le point part vers le haut et la droite, body ne fait de nouveau que 116,8px de haut, et 5 252 pixels changent.
- `2in` est un rayon assez grand, sans plus. `90px`, pour la même image, prend 171 caractères. Avec un seul `2in` (161 caractères), les quatre coins sont ronds : ils sont plus réduits, et 3 589 pixels changent.
- `border-bottom:0` ouvre l'anse. Sans lui (153 caractères), une barre de 40px la ferme, et 5 331 pixels changent.
- `/0` vaut ses deux caractères. Sans lui (167 caractères), html fait 651,2px de haut, le point et le bas du cadenas sortent du canevas, et 18 562 pixels changent.
- `"` est un nom de police en un caractère. Sans lui (168 caractères), la déclaration `font` est invalide, le point reste à 16px, et 2 562 pixels changent.
- `<p>` porte le point. Sans lui (166 caractères), aucun élément affiché ne reçoit la dernière règle : le point reste à 16px, body s'arrête à y = 137, et 3 862 pixels changent.
- `5ch` fait un caractère de moins que `40px`, qui donne la même image en 170 caractères.
- Les marges se passent d'unité. Avec des px partout, la même image prend 179 caractères.
- La fin du code ferme tout. Avec `"}}}</style>` (181 caractères), l'image est la même.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 2 847 pixels diffèrent de la cible, avec la règle des notes de golf.

- 2 442 d'entre eux sont autour du trou de serrure. Dans la cible, c'est un disque de 60px, de x = 170 à 230 et de y = 165 à 225. Dans mon rendu, le point fait 56,2px de large. Son centre est 19,4px plus à droite et 5,1px plus haut.
- Les 405 autres sont sur les bords courbes de l'anse.

C'est la police qui décide de la forme et de la place du point. Avec `Times` à la place de `"`, mon image est la même. Avec `Arial`, le point est un carré. L'animation finit avec le disque là où la cible le place. Le juge de CSS Battle donne au code 100 % de ressemblance.
