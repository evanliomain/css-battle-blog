---
title: "Il manque 30px à la tuile : un L et son renfort en 128 caractères"
ref: 2025-08-10
permalink: /fr/2025/08/10/il-manque-30px-a-la-tuile/
description: "Comment un seul dégradé, en ex et partagé par html et body, dessine le L à renfort et le triangle jaune de la cible CSS Battle du 10 août 2025."
target: /assets/targets/2025-08-10.png
target_url: https://cssbattle.dev/play/yT5lXIVMPINavklNk3hq
colors: ["#ebe77e", "#328fc1", "#243d83"]
player: selenit
chars: 128
score: 718.1
match: 100
code: |
  <style>*{background:linear-gradient(45deg,#EBE77E 67q,#0000 0 99q,#328FC1 0)100%0/69ex 69ex space#243D83;*{margin:40 90;font:1%'
---

La cible du 10 août montre un grand L bleu marine sur un fond bleu. Un renfort en diagonale relie ses deux barres, et un triangle jaune pâle occupe l'angle. Ilya Streltsyn donne la même tuile de dégradé à html et à body. Sur html, la tuile est si grande que seule sa partie bleue arrive sur le canevas. Sur body, elle est un peu plus petite que la boîte, et la bande qu'elle laisse nue est le L.

La **Vue large** montre où commence la tuile de html, et les **Couleurs pédagogiques** permettent de distinguer les deux bleus.

{% include animations/2025-08-10.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                           /* html et body */
  background:
    linear-gradient(45deg,    /* depuis le coin en bas à gauche */
      #EBE77E 67q,            /* jaune, jusqu'à 63,3px */
      #0000 0 99q,            /* rien, jusqu'à 93,5px */
      #328FC1 0)              /* bleu, tout le reste */
    100%0 / 69ex 69ex         /* une tuile carrée, en haut à droite */
    space                     /* seulement des tuiles entières */
    #243D83;                  /* sous la tuile : le L */
  * {                         /* body */
    margin: 40 90;            /* 220 × 220px */
    font: 1%'                 /* police minuscule : 69ex rétrécit */
```

## Comment ça marche

### 1. Un dégradé, trois bandes

À `45deg`, sur une tuile carrée, le dégradé va du coin en bas à gauche au coin en haut à droite. Un q est un quart de millimètre, environ 0,945px :

- du jaune depuis le coin jusqu'à `67q`, soit 63,3px ;
- `#0000`, complètement transparent, jusqu'à `99q`, soit 93,5px ;
- du bleu ensuite.

Un `0` dans un arrêt veut dire « là où finit le précédent ». Les bords sont donc nets.

Ces distances se comptent le long de la diagonale. Le long des côtés de la tuile, elles sont multipliées par √2 : le triangle jaune a deux côtés de 89,5px, et le bleu commence à 132,3px du coin.

### 2. Sur html, seul le bleu arrive sur le canevas

html garde la police par défaut, de 16px. Dans mon Chrome, `69ex` fait alors 495,4px. `100%0` place la tuile en haut à droite : elle va de x = -95,4 à 400, et de y = 0 à 495,4. Elle couvre tout le canevas.

Son coin jaune est loin en bas, à gauche. Le point du canevas le plus proche est celui en bas à gauche, à 205,6px le long de la diagonale du dégradé. Le bleu commence à 93,5px, html est donc tout bleu.

### 3. body est un carré de 220px

Le `*` imbriqué vise ce qui est dans html, donc body. Les marges n'ont pas d'unité : sans doctype, la page est en mode quirks, et elles sont lues en pixels. La largeur est de 400 − 2 × 90 = 220px. En mode quirks, body remplit aussi la hauteur : 300 − 2 × 40 = 220px.

### 4. Une police minuscule pour une tuile plus petite

body a le même fond, mais aussi `font:1%'`. L'apostrophe ouvre un nom de police vide, et la fin du code le ferme.

1 % de 16px, c'est 0,16px. Dans mon Chrome, `1em` fait bien 0,16px sur body. Mais le `ex` ne rétrécit pas autant : `1ex` fait 2,69px, comme avec une police de 6px. `69ex` fait donc 185,8px sur body, et 495,4px sur html.

Sur la cible, la tuile correspond à un carré de 190px, de x = 120 à 310 et de y = 40 à 230.

### 5. space laisse le L à nu

Par défaut, la tuile se répéterait et remplirait body. Avec `space`, seules les tuiles entières sont dessinées. Il y a de la place pour une seule : elle reste là où `100%0` la met, en haut à droite. Sur html, même une seule tuile entière ne tient pas, mais dans mon Chrome elle est quand même dessinée, coupée par les bords du canevas.

Sur la cible, il reste 220 − 190 = 30px à gauche et en bas. On y voit la couleur de fond `#243D83` : c'est le L.

### 6. Le renfort est un vide

Le même bleu marine se voit à travers la bande transparente de la tuile. Il dessine la diagonale, qui relie les deux barres.

Le bleu de la tuile est le même que celui de html : la partie de body en haut à droite se fond donc dans le canevas.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barre verticale | 90 à 120 | 40 à 260 |
| barre du bas | 90 à 310 | 230 à 260 |
| triangle jaune | 120 à 210 | 140 à 230 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul fond fait deux choses, et c'est `font:1%'` qui crée la différence. Sans cette déclaration (119 caractères), body reçoit aussi la tuile de 495,4px, tout le canevas est bleu, et 22 821 pixels changent.
- Une taille en pixels serait la même sur les deux boîtes. Avec `190px 190px` et sans la police (121 caractères), html montre plusieurs tuiles, et 40 995 pixels changent.
- Avec un nom de police d'une lettre, `font:1%a` a la même longueur et donne la même image. `font-size:1%` se passe de nom, mais le code prend 132 caractères. Avec `font:1%` seul (127 caractères), la déclaration est ignorée, et le canevas est tout bleu.
- `space` arrête la répétition. `no-repeat` donne la même image en 132 caractères. Sans l'un ni l'autre (122 caractères), les barres du L disparaissent sous les autres tuiles, et 14 747 pixels changent.
- Le deuxième `69ex` est nécessaire. Avec un seul (123 caractères), la tuile est aussi haute que sa boîte. body perd sa barre du bas, et 12 029 pixels changent.
- `100%0` se passe d'espace après le `%`. Avec `0 0` (126 caractères), la barre verticale passe à droite, et 17 764 pixels changent.
- `#0000` laisse voir la couleur de fond. `transparent` donne la même image en 134 caractères, et le bleu marine écrit une deuxième fois, `#243D83`, en 130.
- Chaque `0` du dégradé économise deux caractères. Avec `67q` à la place du premier, ou `99q` à la place du second, la même image prend 130 caractères.
- Les règles sont imbriquées. Avec `* *{` après la première règle, la même image prend 130 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 132 caractères.
- Pas d'espace avant le `#` de la couleur de fond. Avec un espace, la même image prend 129 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>`, la même image prend 139 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 3 200 pixels diffèrent de la cible. La tuile de body fait 185,8px au lieu de 190px : les barres du L font donc 34,2px d'épaisseur au lieu de 30px, et le renfort et le triangle se décalent aussi. Avec une tuile de 190px sur body, seuls 90 pixels diffèrent, tous sur le côté en biais du triangle jaune.

La page ne doit pas avoir de doctype. Avec un doctype, tout le canevas est bleu, même avec `px` sur les marges. Le juge de CSS Battle donne 100 % au code officiel.
