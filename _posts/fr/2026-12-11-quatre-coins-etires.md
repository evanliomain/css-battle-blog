---
title: "Quatre coins étirés : un losange et une barre en 94 caractères"
lang: fr
ref: 2026-12-11
permalink: /fr/2026/12/11/quatre-coins-etires/
description: "Comment un seul dégradé radial, découpé en quatre coins de 5px par border-image et étiré sur le canevas, dessine le losange et la barre de la cible CSS Battle du 11 décembre 2026."
target: /assets/targets/2026-12-11.png
target_url: https://cssbattle.dev/play/KdtHCPumGGEoC0FqVqyf
colors: ["#f5d6b4", "#e3516e", "#1d2c3f"]
player: selenit
chars: 94
score: 763.29
match: 100
code: |
  <style>*{*{margin:35%50}border-image:5/50%radial-gradient(8q,#F5D6B4 2in,#E3516E,3237%,#1D2C3F
---

La cible du 11 décembre montre un losange rose sur fond bleu nuit, traversé en son milieu par une barre crème. Ilya Streltsyn dessine tout avec un seul `border-image`. Son image est un dégradé radial, dont il n'utilise que les quatre coins : des carrés de 5 × 5 px, étirés chacun sur un quart du canevas. Le bord courbe du dégradé devient les côtés droits du losange. Sur le `body`, plus petit, la même règle ne voit que du crème, et fait la barre.

Activez les **Couleurs pédagogiques** pour voir quel coin appartient à quelle boîte.

{% include animations/2026-12-11.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html (et le head, non affiché) */
  * {                        /* leurs descendants : le body */
    margin: 35% 50;          /* 140 en haut et en bas, 50 sur les côtés : 300 × 20 */
  }
  border-image:              /* html et le body */
    5                        /* tranche : coins de 5px de l'image */
    / 50%                    /* largeur : chaque coin couvre la moitié de la boîte */
    radial-gradient(
      8q,                    /* rayon de 7,56px : l'unité des % */
      #F5D6B4 2in,           /* crème jusqu'à 192px */
      #E3516E,               /* rose, sans position */
      3237%,                 /* indice à 244,69px : l'arête nette */
      #1D2C3F                /* bleu nuit au-delà */
```

## Comment ça marche

### 1. Deux boîtes

Pas de doctype : la page est en mode quirks, et les nombres sans unité sont des pixels. La règle `*` touche `html` (le `head` aussi, mais il n'est pas affiché). La règle imbriquée `*{…}` vise les descendants : c'est le `body` qui reçoit les marges.

Une marge en % se mesure sur la largeur du parent : 35 % de 400 font 140, en haut comme en bas. Les côtés prennent 50. En mode quirks, le `body` a la hauteur de la fenêtre moins ses marges : 300 − 280 = 20. Je l'ai mesuré dans mon Chrome : le `body` fait 300 × 20, en (50, 140). `html` fait 400 × 300.

### 2. L'image

Un dégradé utilisé en `border-image` est peint à la taille de la boîte. Pour `html`, c'est 400 × 300, centré en (200, 150).

`8q` fixe le rayon du dégradé : 7,56px (1Q = 0,945px). Il ne dessine rien à lui seul, mais les pourcentages se mesurent dessus.

- `#F5D6B4 2in` : crème jusqu'à 192px (1in = 96px).
- `#E3516E` : rose, sans position.
- `3237%` : un indice de transition à 3237 % × 7,56 = 244,69px.
- `#1D2C3F` : bleu nuit, sans position.

La dernière couleur tomberait à 100 %, soit 7,56px. C'est avant l'indice : elle est repoussée jusqu'à 244,69. Le rose, toujours sans position, se place à mi-chemin entre 192 et 244,69 : à 218,34. Un indice posé pile sur la couleur suivante veut dire « garde la première couleur jusque-là ». Le dégradé est donc crème jusqu'à 192, passe au rose jusqu'à 218,34, reste rose jusqu'à 244,69, puis tourne d'un coup au bleu nuit. J'ai vérifié : `radial-gradient(circle,#F5D6B4 192px,#E3516E 218.343px 244.687px,#1D2C3F 0)` donne exactement les mêmes pixels.

### 3. La tranche 5

`border-image` découpe son image en 9 morceaux : 4 coins, 4 côtés et un milieu. La tranche `5` fait de chaque coin un carré de 5 × 5 px de l'image.

Le carré du coin haut gauche contient des points entre 243px (en (5, 5)) et 250px (en (0, 0)) du centre. L'arête à 244,69 passe juste dedans. Elle coupe le bord droit du carré à y = 2,20 et son bord bas à x = 2,90. Côté coin, c'est bleu nuit ; le reste est rose.

### 4. Étiré à 50 %

`/50%` est la largeur de l'image de bordure : 50 % de la boîte, soit 200 en largeur et 150 en hauteur. Elle ne dépend pas de `border-width`, qui reste à 0.

- Les 4 coins font 200 × 150 chacun : ensemble, ils couvrent tout le canevas.
- Les côtés n'ont plus de place, et le milieu n'est pas peint, faute de `fill`.
- Chaque coin de 5px est étiré 40 fois en largeur et 30 fois en hauteur.

La courbe de l'arête est si courte qu'une fois étirée, elle devient une ligne presque droite : de (116,2, 150) à (200, 66,0) dans le quart haut gauche. Les autres coins sont le même carré vu depuis les autres coins de l'image : ils en sont le miroir. Ensemble, ils découpent le losange.

Le bleu nuit autour du losange est la dernière couleur du dégradé. Pas besoin de `background`.

### 5. Le rayon minuscule est une règle fine

Avec un rayon de 7,56px, un pas de 1 % ne vaut que 0,076px. L'étirement l'amplifie : comme un coin de 5px devient 200 × 150, l'arête bouge de 3,8px à l'écran à chaque pas de 1 %.

- `3236%` : le losange rétrécit de 3,8px de chaque côté.
- `3238%` : il grandit d'autant.
- `3237%` : le meilleur. Dans mon Chrome, son arête tombe à 1,2px à l'intérieur du bord adouci de la cible.

`test.sh` trouve 0 pixel faux sur les aplats, et 229 un peu différents le long des biais (1 385 à `3236%`, 1 040 à `3238%`). Le site donne 100 %.

### 6. La barre

Le `body` reçoit le même `border-image`. Sa propre image fait 300 × 20, centrée en son milieu, et son coin le plus loin n'est qu'à 150,33px. C'est moins que 192 : toute l'image est crème.

Ses 4 coins, de 150 × 10 chacun, sont 4 aplats crème : la barre, de (50, 140) à (350, 160). Le `body` est peint après `html`, donc la barre passe par-dessus le losange.

## Notes de golf

- Un seul `border-image` pour deux formes : la grande boîte ne voit que l'anneau lointain du dégradé, la petite seulement son centre.
- Le fond est la dernière couleur du dégradé : les 4 coins couvrent déjà le canevas.
- La règle imbriquée vient en premier, pour que le dégradé finisse le code : ni `)`, ni `}`.
- Une couleur sans position et un indice au-delà : `#E3516E,3237%,#1D2C3F` est bien plus court que les arrêts complets.
- `8q` transforme les `%` en pas de 0,076px, assez fins pour placer l'arête sans chercher une unité exacte.
- Pas d'espace après `%` ni autour de `/` : `35%50`, `5/50%radial-gradient`.
