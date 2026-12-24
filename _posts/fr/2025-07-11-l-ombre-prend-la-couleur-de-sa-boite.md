---
title: "L'ombre prend la couleur de sa boîte : quatre disques et quatre pilules en 151 caractères"
ref: 2025-07-11
permalink: /fr/2025/07/11/l-ombre-prend-la-couleur-de-sa-boite/
description: "Comment une seule liste de quatre ombres, partagée par html et body, dessine les quatre pilules et les quatre disques de la cible CSS Battle du 11 juillet 2025."
target: /assets/targets/2025-07-11.png
target_url: https://cssbattle.dev/play/gBbQiWv1sfQdxJhkFrFY
colors: ["#f7bed9", "#ec0076", "#f069ab"]
player: gunnar
chars: 151
score: 694.85
match: 100
code: |
  <style>*{background:#F7BED9;color:EC0076;border-radius:9in;margin:4%210 61%90;box-shadow:0 89q,0 9pc,10lh 89q,10lh 9pc;*{color:F069AB;margin:0 120 0-60
---

La cible du 11 juillet montre deux rangées identiques sur un fond rose pâle. Dans chacune se suivent un petit disque rose, une longue pilule fuchsia, un autre disque et une autre pilule, un peu comme du morse. Gunnar Bittersmann écrit une seule liste de quatre ombres, sans couleur, et la donne à html et à body. Les ombres de html font les quatre pilules, dans sa couleur. Celles de body font les quatre disques, dans une autre couleur.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de html de celles de body.

{% include animations/2025-07-11.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  background: #F7BED9;          /* le canevas, et des boîtes invisibles */
  color: EC0076;                /* les ombres de html : fuchsia */
  border-radius: 9in;           /* 864px, réduits à 20px */
  margin: 4% 210 61% 90;        /* html : 100 × 40px */
  box-shadow:                   /* sans couleur : celle de la boîte */
    0 89q,                      /* 84,1px plus bas */
    0 9pc,                      /* 144px plus bas */
    10lh 89q,                   /* les deux mêmes, 180px plus à droite */
    10lh 9pc;
  * {                           /* body */
    color: F069AB;              /* ses ombres : rose */
    margin: 0 120 0 -60         /* 40 × 40px, à gauche de html */
```

## Comment ça marche

### 1. html est une petite boîte en haut

Le navigateur ajoute html, head et body. head et le `<style>` qu'il contient ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

Le premier `*` donne ses marges à html. Un pourcentage dans une marge compte sur la largeur, même en haut et en bas. Le canevas fait 400px de large, donc `4%` font 16px et `61%` font 244px.

- Largeur : 400 − 210 − 90 = 100px.
- Hauteur : la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 16 − 244 = 40px.

### 2. body est un carré, en dehors de html

Le premier `*` vise aussi body. Le `*` imbriqué vise un élément placé dans un autre : ici, body mais pas html. Il remplace deux déclarations, la couleur et les marges, et body garde le reste.

Avec une marge gauche de -60px, body commence 60px avant html, à x = 30. À droite, il s'arrête 120px avant le bord de html, à x = 70. En mode quirks, body remplit aussi la hauteur de html, il fait donc 40px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 90 à 190 | 16 à 56 | 100 × 40px |
| body | 30 à 70 | 16 à 56 | 40 × 40px |

### 3. Un seul rayon, une pilule et un disque

`9in` fait 864px. Deux arrondis de cette taille ne tiennent pas dans une boîte de 40px de haut, alors le navigateur les réduit tous à 20px. Sur la boîte de 100 × 40px, cela donne une pilule. Sur le carré de 40 × 40px, cela donne un disque.

### 4. Quatre ombres chacun

Une ombre a la forme de sa boîte. Sans flou ni étalement, elle a aussi la même taille. La liste combine deux décalages vers le bas et deux décalages sur le côté :

- `89q` fait 84,1px (1Q = 0,945px), et `9pc` fait 144px (1pc = 16px) : les deux rangées ;
- `0` et `10lh` : la moitié gauche et la moitié droite. `lh` est la hauteur d'une ligne, 18px dans mon Chrome, donc `10lh` y fait 180px.

Les boîtes commencent à y = 16. Les rangées commencent à 16 + 84,1 = 100,1px et à 16 + 144 = 160px. Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| disques (body) | 30 à 70, 210 à 250 | 100 à 140, 160 à 200 |
| pilules (html) | 90 à 190, 270 à 370 | 100 à 140, 160 à 200 |

Il y a 20px entre un disque et une pilule, et 20px entre les deux rangées. Aucune ombre n'en couvre une autre, l'ordre dans lequel elles sont peintes ne change donc rien ici.

### 5. La couleur vient de la boîte

Une ombre sans couleur prend la `color` de son élément. Il n'y a pas de texte dans la page : `color` ne sert qu'aux ombres. Celle de html est `EC0076`, celle de body est `F069AB`. La liste n'a pas besoin de changer d'une boîte à l'autre.

Si je retire les deux `color`, les huit ombres sont noires.

### 6. Les deux boîtes ne se voient pas

html et body sont toujours là, au-dessus de la première rangée. Le fond de html va à tout le canevas : il n'est pas peint dans la boîte elle-même. body peint bien son fond, mais dans le même rose pâle. Avec `background:red` sur body, un disque rouge apparaît en haut à gauche.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La liste d'ombres est écrite une seule fois, sans couleurs. Avec une liste par boîte et la couleur dans chaque ombre, à la place des deux `color`, la même image prend 222 caractères.
- Le mode quirks accepte une couleur hexadécimale sans `#` dans `color`. Avec les deux `#`, la même image prend 153 caractères.
- Il ne l'accepte pas dans `background` : sans son `#` (150 caractères), la déclaration est ignorée, le canevas est blanc, et 100 995 pixels changent. `background-color:F7BED9` marche sans `#`, mais la même image prend alors 156 caractères.
- Le `*` imbriqué est plus court qu'une règle pour body. Avec `}body{` à la place de `;*{`, la même image prend 154 caractères.
- `4%` et `61%` n'ont pas besoin d'un espace après eux. `margin:16 210 244 90` donne la même image en 153 caractères.
- `0-60` n'a pas besoin d'espace non plus. Avec un espace, la même image prend 152 caractères.
- `9pc` prend deux caractères de moins que `144px`, et il est écrit deux fois : avec `144px`, la même image prend 155 caractères.
- `10lh` prend un caractère de moins que `180px`, deux fois aussi : avec `180px`, la même image prend 153 caractères.
- `89q` prend un caractère de moins que `84px`. Avec `84px` (153 caractères), la première rangée bouge de moins de 0,1px, et 174 pixels changent sur les courbes.
- `9in` doit seulement être assez grand. Avec `20px`, la même image prend 152 caractères.
- Les marges sans unité sont lues en pixels en mode quirks. Avec `px` sur les quatre qui ne valent pas 0, la même image prend 159 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 161 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 183 pixels diffèrent de la cible. 1 140 d'entre eux sont sur les courbes des disques et des pilules, à moins de 1px du bord. Les 43 autres sont sur le bord de la boîte invisible de body, en haut à gauche : aucun canal n'a plus d'un niveau d'écart, ce que l'œil ne voit pas. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et les couleurs sans `#` sont ignorées, et 26 567 pixels changent. Ajouter `px` et `#` ne suffit pas : html et body font alors 0px de haut, et le canevas est entièrement rose pâle. Le juge de CSS Battle donne 100 % au code officiel.
