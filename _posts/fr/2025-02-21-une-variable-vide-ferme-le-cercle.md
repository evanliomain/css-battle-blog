---
title: "Une variable vide ferme le cercle : une arche entaillée en 150 caractères"
ref: 2025-02-21
permalink: /fr/2025/02/21/une-variable-vide-ferme-le-cercle/
description: "Comment deux boîtes partagent un seul border-radius, et comment une variable CSS vide fait de la seconde un disque, dans la cible CSS Battle du 21 février 2025."
target: /assets/targets/2025-02-21.png
target_url: https://cssbattle.dev/play/NmM5ZSMfY4Hmx5G9ClQ3
colors: ["#183539", "#ebe77e"]
player: levito
chars: 150
score: 695.76
match: 100
code: |
   <style>&{margin:15 150;border:solid#EBE77E;border-width:90 50 165 0}*{*{--r:;margin:90 25-125-25}background:#183539;border-radius:9in 9in var(--r,0 0
---

La cible du 21 février montre une haute forme jaune pâle sur un fond bleu-vert très sombre. Son sommet est rond. Une fine fente horizontale et, plus bas, un demi-disque entaillent son bord gauche. Veit Lehmann dessine la forme jaune et la fente avec les bordures de html, et le demi-disque avec body. Les deux boîtes ont le même `border-radius`, mais une variable vide fait de html une arche et de body un disque entier.

Les **Couleurs pédagogiques** distinguent les deux boîtes. La **Vue large** montre ce qui se passe sans le caractère invisible au début du code.

{% include animations/2025-02-21.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                          /* du texte : body n'est pas vide */
<style>
& {                             /* html */
  margin: 15 150;               /* 100 × 270px */
  border: solid#EBE77E;
  border-width: 90 50 165 0     /* pas de bordure à gauche */
}
* {                             /* html et body */
  * {                           /* body */
    --r:;                       /* la variable existe, et elle est vide */
    margin: 90 25-125-25        /* 50 × 50px, plus bas et à gauche */
  }
  background: #183539;
  border-radius: 9in 9in var(--r,0 0
```

## Comment ça marche

### 1. La fente est l'intérieur de html

L'espace insécable du début est du texte, le navigateur ouvre donc body tout de suite. La balise `<style>` se retrouve dans body, après l'espace. head et style ne s'affichent pas. Il reste deux boîtes : html, et body à l'intérieur.

En dehors de toute autre règle, `&` vise html. Ses marges laissent 400 − 2 × 150 = 100px de large. La page n'a pas de doctype, elle est donc en mode quirks, où html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 15 = 270px.

`border-width:90 50 165 0` se lit haut, droite, bas, gauche. Tout le jaune est de la bordure. Au milieu, il reste 100 − 50 = 50px de large et 270 − 90 − 165 = 15px de haut. C'est la fente. Il n'y a pas de bordure à gauche, la fente est donc ouverte de ce côté.

Le fond de html va à tout le canevas. La fente a la même couleur, elle ressemble donc à une découpe.

### 2. Un seul rayon, deux formes

`*` vise html et body, les deux reçoivent donc cette déclaration :

```css
border-radius: 9in 9in var(--r,0 0
```

`var(--r,0 0)` veut dire : la valeur de `--r`, ou `0 0` s'il n'y a pas de `--r`.

- **Sur html**, rien ne définit `--r`. Le navigateur prend `0 0`, et lit `9in 9in 0 0`. Avec quatre valeurs, l'ordre est en haut à gauche, en haut à droite, en bas à droite, en bas à gauche : le haut est rond et le bas est carré.
- **Sur body**, `--r:;` définit la variable, sans rien dedans. Pour CSS, une variable vide est quand même une variable, le `0 0` ne sert donc pas. Le navigateur lit `9in 9in`. Avec deux valeurs, chacune vaut pour deux coins opposés : les quatre sont ronds.

`9in` fait 864px, bien plus que ce que les boîtes peuvent prendre. Le navigateur réduit alors tous les rayons d'une boîte ensemble, jusqu'à ce qu'ils tiennent. Sur html, deux rayons se partagent 100px, chacun fait donc 50px. Sur body, ils se partagent 50px, chacun fait donc 25px, et un carré de 50px avec un rayon de 25px est un disque.

L'intérieur de html garde ses coins carrés. Le rayon fait 50px, et la bordure du haut est plus épaisse que ça : 90px.

### 3. body descend et part à gauche

`* *` vise un élément placé dans un autre. html n'est dans rien, cette règle ne donne donc ses marges qu'à body (et à style, qui ne s'affiche pas). Elles se comptent depuis la fente, qui fait 50 × 15px et commence en (150 ; 105) :

| | marge | body |
| --- | --- | --- |
| haut | 90px | y = 105 + 90 = 195 |
| droite | 25px | x = 200 − 25 = 175 |
| bas | -125px | y = 120 + 125 = 245 |
| gauche | -25px | x = 150 − 25 = 125 |

En mode quirks, body remplit aussi la hauteur de html, moins ses propres marges : 15 − 90 + 125 = 50px. body est donc un carré de 50px, centré sur x = 150, le bord gauche de html.

### 4. La moitié du disque ne se voit pas

body est peint après html, donc par-dessus sa bordure. Il a la couleur du canevas. Sa moitié droite cache le jaune, de x = 150 à x = 175. Sa moitié gauche est déjà sur le fond sombre, et rien ne s'y voit.

### 5. À quoi sert l'espace insécable

Sans lui, `<style>` va dans head, et body est vide. body lui-même ne bouge pas : je le mesure toujours de y = 195 à y = 245. Mais html change. Son intérieur fait 105px de haut au lieu de 15px, et html fait 360px de haut au lieu de 270px. Il gagne exactement les 90px de la marge du haut de body. Avec une marge du haut de 60px, il gagne 60px.

Une boîte vide est un cas à part pour les marges : comme rien ne les sépare, celles du haut et du bas se touchent et fusionnent. J'ai vérifié que c'est bien ce qui compte ici. Sans l'espace insécable, donner à body un `height:50`, ou un `padding-top` de 1px, redonne la même image.

L'espace ne dessine donc rien, et il ne change pas la taille de body. Il garde seulement html à la bonne hauteur.

### 6. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| forme jaune, en x | 150 à 250 | 150 à 250 |
| forme jaune, en y | 15 à 285 | 15 à 285 |
| fente, en x | 150 à 200 | 150 à 200 |
| fente, en y | 105 à 120 | 105 à 120 |
| demi-disque, bord droit | 175 | 175 |
| demi-disque, en y | 195 à 245 | 195 à 245 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel. Quand je compte des pixels, je laisse de côté les écarts d'un seul niveau sur 255, qui ne se voient pas.

- La variable évite un second rayon. Avec `9in 9in 0 0` pour les deux et `9in` pour body, la même image prend 155 caractères.
- Sans `--r:;` (145 caractères), body a le rayon de html. Le bas du disque est carré, et 161 pixels changent.
- `--r:;` doit être sur body. Sur html, body en hérite, les deux boîtes ont quatre coins ronds, et 1 150 pixels changent, pour 150 caractères aussi.
- La règle imbriquée vient en premier. Avec le fond et le rayon avant elle, il faut fermer `var(` et ajouter un `;`, pour un seul `}` de moins : 151 caractères pour la même image.
- L'espace insécable compte pour un caractère. Sans lui (149 caractères), ou avec un espace normal (150 caractères), 5 773 pixels changent. Écrit `&nbsp;`, il donne la même image en 155 caractères, et un `<br>` à sa place en prend 153.
- `9in` prend un caractère de moins que `50px`, deux fois. Avec `50px 50px`, la même image prend 152 caractères. Le mode quirks n'aide pas ici : avec `99 99`, sans unité, le rayon est ignoré, et 1 489 pixels changent.
- `border` vient avant `border-width`, car il redonne aussi à l'épaisseur sa valeur de départ. Dans l'autre ordre (150 caractères aussi), la bordure revient à 3px, et 23 203 pixels changent.
- Le fond est sur les deux boîtes. Sur html seul (150 caractères aussi), body est transparent, le demi-disque disparaît, et 1 014 pixels changent.
- `25-125-25` se passe d'espaces : un signe moins commence un nouveau nombre. Avec des espaces, la même image prend 152 caractères.
- Les marges et les épaisseurs n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 170 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 151 caractères.
- `&` prend trois caractères de moins que `html`. Avec `html{`, la même image prend 153 caractères.
- Rien n'est fermé à la fin, pas même `var(`. Avec `)}</style>` en plus, la même image prend 160 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 329 pixels diffèrent de la cible. Ils sont tous sur les bords du sommet rond et du disque, à moins de 1px de la courbe. Les bords droits sont identiques.

Votre éditeur peut remplacer l'espace insécable par un espace normal quand vous collez le code : vérifiez-le d'abord si html paraît trop haut. La page ne doit pas non plus avoir de doctype. Avec un doctype, les marges et les épaisseurs sans unité sont ignorées, et 26 442 pixels changent. Ajouter `px` ne suffit pas : body n'a plus que la hauteur de sa ligne de texte, 18px dans mon Chrome, et 3 080 pixels changent. Avec en plus `height:15px` sur html et `height:50px` sur body, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
