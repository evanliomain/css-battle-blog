---
title: "Une petite copie cache un quart : un disque entamé en 85 caractères"
ref: 2026-02-08
permalink: /fr/2026/02/08/une-petite-copie-cache-un-quart/
description: "Comment un seul dégradé, peint en grand par html et en petit par body, dessine le disque entamé et le petit disque de la cible CSS Battle du 8 février 2026."
target: /assets/targets/2026-02-08.png
target_url: https://cssbattle.dev/play/yjL32QG15jMJqvxr1DRd
colors: ["#dd7777", "#664444"]
player: levito
chars: 85
score: 777.92
match: 100
code: |
   <style>*{*{scale:.444;margin:93 53 3 143}background:radial-gradient(1q,#644 5lh,#D77
---

La cible du 8 février montre un grand disque brun sur un fond rose. Il lui manque le quart en bas à droite, et un petit disque brun occupe ce creux. Veit Lehmann écrit un seul fond, et le donne à la fois à html et à body. html peint le grand disque. body est réduit : son carré rose cache le quart, et son propre disque est le petit.

Avec les **Couleurs pédagogiques**, les deux disques et le carré de body ont chacun leur couleur.

{% include animations/2026-02-08.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;<style>                 /* un vrai espace insécable : 1 caractère */
* {                           /* html et body */
  * {                         /* body, mais pas html */
    scale: .444;
    margin: 93 53 3 143       /* une boîte de 204 × 204px */
  }
  background:                 /* de retour dans la première règle */
    radial-gradient(
      1q,                     /* un cercle */
      #644 5lh,               /* brun jusqu'à 90px */
      #D77                    /* puis rose d'un coup */
```

## Comment ça marche

### 1. Deux règles en une

Le premier `*` désigne tous les éléments : html, head, body et `<style>`. Le `*` imbriqué désigne tous les éléments placés dans un autre. C'est la même liste, sans html. head et `<style>` ne sont pas affichés : seuls html et body comptent.

`background` vient après le bloc imbriqué, mais il appartient toujours au premier `*`. html et body le reçoivent donc tous les deux. Seul body reçoit la réduction et les marges.

### 2. Le grand disque

Le fond de html couvre le canevas. html fait 400 × 300px, et le dégradé est centré dedans, à (200 ; 150).

- `1q` est le rayon du dégradé, moins de 1px. Une seule longueur en fait aussi un cercle.
- `#644 5lh` est brun jusqu'à 5 hauteurs de ligne. Une ligne fait 18px dans mon Chrome, cela fait donc 90px. Un arrêt de couleur peut dépasser le rayon.
- `#D77` n'a pas de position, il est donc à 100 % du rayon : moins de 1px. C'est avant 90px, alors le navigateur le déplace à 90px lui aussi. Le brun passe au rose d'un coup, et le bord est net.

Cela donne un disque de 90px de rayon, de x = 110 à x = 290 et de y = 60 à y = 240.

### 3. La boîte de body

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks. Une marge sans unité est en px, et body remplit la hauteur de html.

- Largeur : 400 - 143 - 53 = 204px.
- Hauteur : 300 - 93 - 3 = 204px.

body est un carré, de (143 ; 93) à (347 ; 297). Son centre est à (245 ; 195). C'est aussi le centre du quart en bas à droite du grand disque, qui va de (200 ; 150) à (290 ; 240).

### 4. Le même fond, en plus petit

html a déjà un fond pour le canevas. body peint donc le sien dans sa propre boîte, par-dessus. C'est le même dégradé : un disque de 90px de rayon au milieu, et du rose autour.

`scale:.444` réduit body autour de son centre, avec tout ce qu'il peint :

- Le carré passe de 204 à 90,6px.
- Le rayon du disque passe de 90 à 39,96px. La cible demande 40.

### 5. Le quart manquant

Le petit carré va maintenant de (199,7 ; 149,7) à (290,3 ; 240,3). Il couvre tout le quart du grand disque, avec 0,3px de marge de chaque côté. Il a le même rose que le canevas, ses propres bords ne se voient donc pas : le grand disque a juste l'air coupé.

Le petit disque est au milieu du carré, avec 5,3px de rose autour de lui aux endroits les plus étroits.

### 6. À quoi sert l'espace insécable

Pour l'analyseur HTML, un espace insécable n'est pas un blanc. Il ouvre body et y reste comme une ligne de texte. Il n'y a rien à y voir, mais body n'est plus vide.

Sans lui, body garde sa place et sa taille, mais html passe de 300 à 390px de haut. Dans mon Chrome, un body vide compte sa marge du haut une deuxième fois en bas, à la place de ses 3px : 93 + 204 + 93 = 390. Les deux marges d'une boîte vide fusionnent, et la plus grande l'emporte.

Le dégradé de html est centré dans ces 390px. Le grand disque descend donc de 45px, à y = 195. Le petit carré l'entame alors sur le côté, et non plus dans l'angle.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- L'espace insécable coûte un caractère. Sans lui (84 caractères), 14 376 pixels changent. Un espace simple (85 caractères) est ignoré par l'analyseur, et les mêmes 14 376 pixels changent. Une lettre `a` garde html à 300px, mais elle se voit : 11 pixels changent.
- Un seul fond pour deux éléments. Avec `&` à la place du premier `*` (85 caractères), seul html le reçoit. Le quart n'est pas caché, il n'y a pas de petit disque, et 2 921 pixels changent.
- Le `*` imbriqué laisse html de côté. Avec tout dans une seule règle, `*{scale:.444;margin:93 53 3 143;background:…` (83 caractères), html rétrécit et se déplace aussi, et 66 972 pixels changent.
- L'imbrication est plus courte que deux règles. Avec `* *{…}*{…`, la même image prend 87 caractères.
- Le fond vient en dernier, sa parenthèse reste donc ouverte. Avec le fond en premier, il faut `);` avant le `*` imbriqué, et la même image prend 86 caractères.
- `1q` est une façon très courte de demander un cercle au bord net. Sans `1q,` (82 caractères), le grand disque devient une ellipse, les deux bords sont flous, et 97 207 pixels changent. Avec `circle,` (89 caractères), les deux disques sont ronds, mais leurs bords restent flous, et 95 477 pixels changent.
- `5lh` fait un caractère de moins que `90px`. Avec `90px`, la même image prend 86 caractères.
- `scale` fait le petit disque. Sans `scale:.444;` (74 caractères), les deux disques ont la même taille, et 17 628 pixels changent.
- `scale:.444` est plus court qu'une transformation. Avec `transform:scale(.444)`, la même image prend 96 caractères.
- En mode quirks, les marges se passent d'unité. Avec `93px 53px 3px 143px`, la même image prend 93 caractères.
- Les deux couleurs ont une forme courte. Avec `#664444` et `#DD7777`, la même image prend 91 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>`, la même image prend 95 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), les formes sont à la bonne place, mais 2 332 pixels s'écartent de la cible, avec la même règle que dans les notes de golf. Ils sont tous à moins de 10px d'un bord. La cible y a beaucoup de teintes un peu différentes : 2 765 couleurs dans toute l'image, contre 7 sur mon rendu.

181 de ces pixels sont dans la colonne x = 199 et la rangée y = 149, le long du quart manquant. Le carré rose commence à 199,7 et 149,7, alors que la cible est coupée à 200 et 150.

Les aplats sont proches, mais pas égaux : `#dd7777` et `#664444` sur mon rendu, `#db7777` et `#674343` dans la cible. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
