---
title: "Une marge de body descend le disque de html : une barre en escalier sur un disque en 135 caractères"
ref: 2025-02-02
permalink: /fr/2025/02/02/une-marge-de-body-descend-le-disque-de-html/
description: "Comment un dégradé sur html et trois ombres d'un body invisible dessinent la barre en escalier et le disque violet de la cible CSS Battle du 2 février 2025."
target: /assets/targets/2025-02-02.png
target_url: https://cssbattle.dev/play/LTYpGIPGySVG1ZgvBB25
colors: ["#46487c", "#eed9d9", "#469dba"]
player: 7R9WlalkmnObnjX3U0aolPmO0vO2
chars: 135
score: 710.47
match: 100
code: |
  <style>&{background:radial-gradient(1q,#46487C,60px,#a443);*{color:469DBA;margin:45%30%0 60;box-shadow:64q -45vw#EED9D9,64q -64q,0-30vw
---

La cible du 2 février montre une barre bleu canard sur un fond rose pâle. Un carré est posé sur son bout gauche, un autre pend sous son bout droit. Un disque violet foncé se trouve entre la barre et le bord du bas. VerenaBerg peint le disque sur html, et la barre avec trois ombres de body. body lui-même ne peint rien, mais sa marge du haut a deux rôles : elle place les ombres, et elle descend le disque.

Utilisez **Couleurs pédagogiques** pour distinguer les trois ombres, et **Vue large** pour voir html dépasser sous le canevas.

{% include animations/2025-02-02.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                              /* html */
  background: radial-gradient(
    1q,                          /* un cercle */
    #46487C,                     /* violet depuis le centre */
    60px,                        /* une indication : jusqu'ici */
    #a443                        /* rose au-delà */
  );
  * {                            /* body */
    color: 469DBA;               /* le bleu canard des ombres */
    margin: 45%30%0 60;          /* 180px, 120px, 0, 60px */
    box-shadow:
      64q -45vw#EED9D9,          /* un cache rose, devant */
      64q -64q,                  /* bleu canard, vers la droite */
      0-30vw                     /* bleu canard, tout droit vers le haut */
```

## Comment ça marche

### 1. Deux boîtes

`&` hors de toute règle désigne la racine de la page, html. Le `*` imbriqué vise tout ce qui est dans html. head et style sont visés aussi, mais ils ne sont pas affichés. body est donc la seule boîte qui reçoit cette règle.

`margin:45%30%0 60` a quatre valeurs. Les pourcentages se comptent sur la largeur, 400px, même pour le haut :

- en haut : 45 % de 400 = 180px ;
- à droite : 30 % de 400 = 120px ;
- en bas : 0 ;
- à gauche : 60px.

body fait 400 − 60 − 120 = 220px de large. La page n'a pas de doctype, elle est donc en mode quirks, et body remplit la hauteur qui reste : 300 − 180 = 120px. body n'a ni fond ni texte : il est transparent.

### 2. Une marge qui allonge html

En mode quirks, html remplit la fenêtre : 300px. La marge du haut de body s'y ajoute. Voici ce que je lis avec trois valeurs de cette marge :

| marge du haut | html | body | centre du disque |
| --- | --- | --- | --- |
| `0` | 300px de haut | y = 0 à 300 | y = 150 |
| `25%` | 400px de haut | y = 100 à 300 | y = 200 |
| `45%` | 480px de haut | y = 180 à 300 | y = 240 |

Le fond de html couvre tout le canevas, mais son image a la taille de html, 400 × 480px. Le dégradé est centré dedans, en (200 ; 240). La copie suivante de l'image commencerait à y = 480, sous le canevas. On ne voit donc qu'un disque.

### 3. Une longueur seule entre deux virgules

`60px` n'a pas de couleur. C'est une indication de couleur (« color hint ») : elle dit où tombe le milieu du mélange entre deux couleurs. La dernière couleur n'a pas de position, elle est donc au bout du dégradé, à `1q`, soit 0,945px. Une position ne peut pas venir avant la précédente : le rose est donc ramené à 60px, juste sur l'indication.

Le mélange commencerait au centre et finirait à 60px, et son milieu est à 60px aussi. Rien ne se mélange : le violet reste uni jusqu'à 60px, puis le rose commence. La solution du [6 février]({{ '/fr/2025/02/06/un-triangle-change-deux-anneaux-en-ruban/' | relative_url }}) utilise la même astuce. Là-bas, un `0` après la couleur suivante la ramène sur l'indication. Ici, la taille `1q` s'en charge, sans `0`.

### 4. Un rose transparent

`#a443` est `#aa4444` avec une opacité de `33`, soit 51 ÷ 255 = 20 %. Derrière, la page est blanche :

- rouge : 0,2 × 170 + 0,8 × 255 = 238 ;
- vert et bleu : 0,2 × 68 + 0,8 × 255 = 217,6.

Le rose de la cible est `#eed9d9`, soit 238, 217, 217. Mon Chrome peint un mélange fin de `#eed9d9` et de `#eedada`. Un niveau sur 255 ne se voit pas.

### 5. Trois copies de body

Chaque ombre est une copie de la boîte de body, 220 × 120px, déplacée et sans flou. `64q` font 60,47px, `45vw` font 180px et `30vw` font 120px.

| ombre | x | y | couleur |
| --- | --- | --- | --- |
| `64q -45vw#EED9D9` | 120,47 à 340,47 | 0 à 120 | rose |
| `64q -64q` | 120,47 à 340,47 | 119,53 à 239,53 | bleu canard |
| `0-30vw` | 60 à 280 | 60 à 180 | bleu canard |

Les deux dernières n'ont pas de couleur à elles. Elles prennent celle de `color`, `469DBA`. En mode quirks, `color` accepte une couleur sans son `#`.

### 6. Pas d'ombre sous body

Une ombre n'est jamais peinte sous sa propre boîte, même si la boîte est transparente. body va de x = 60 à 280 et de y = 180 à 300. Le bas de la deuxième ombre est coupé à cet endroit. Sous y = 180, il n'en reste que la partie droite, de x = 280 à 340,47 : c'est le carré sous le bout droit de la barre.

Le disque va de x = 140 à 260 et de y = 180 à 300. Il tient dans la boîte de body, aucune ombre ne le touche donc.

### 7. Le cache rose

La première ombre de la liste est peinte devant les autres. Elle a la couleur du fond, et elle couvre la troisième ombre de x = 120,47 à 280, au-dessus de y = 120. Ce qui reste du haut est le carré de gauche, de x = 60 à 120,47.

Elle cache aussi les premiers 0,47px de la deuxième ombre. Le haut de la barre est droit, à y = 120.

### 8. Face à la cible

| | calculé | sur la cible |
| --- | --- | --- |
| barre, côtés | x = 60 à 340,47 | x = 60 à 340 |
| barre, haut et bas | y = 120 à 180 | y = 120 à 180 |
| carré de gauche, côté droit | x = 120,47 | x = 120 |
| carré de droite, bas | y = 239,53 | y = 240 |
| disque | x = 140 à 260 | x = 140 à 260 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `64q` prend un caractère de moins que `60px` ou `15vw`, et il sert trois fois. Avec trois fois `60px`, les bords sont à 120, 240 et 340, 301 pixels changent, et le code prend 138 caractères.
- `45vw` et `30vw` ont chacun un caractère de moins que `180px` et `120px`. Chacune de ces deux valeurs donne la même image en 136 caractères.
- `45%30%0 60` n'a besoin que d'un espace. Avec `180 120 0 60`, la même image prend 137 caractères.
- La marge de gauche ne peut pas être omise. Avec `margin:45%30%0` (132 caractères), elle vaut 30 % comme celle de droite, body est plus étroit, et 13 117 pixels changent.
- La couleur écrite une seule fois dans `color` économise un caractère. Avec `#469DBA` dans chacune des deux ombres bleu canard et sans `color`, la même image prend 136 caractères.
- `469DBA` économise son `#` : avec lui, la même image prend 136 caractères. Cela marche pour `color`, pas pour le fond. Avec `46487C` dans le dégradé (134 caractères), tout le fond est ignoré, et 69 720 pixels changent.
- `#a443` prend deux caractères de moins que `#EED9D9`. Avec ce dernier dans le dégradé, le code prend 137 caractères, et 34 611 pixels changent d'un niveau.
- L'ombre rose a besoin d'une couleur opaque. Avec `#a443` à cet endroit (133 caractères), le bleu canard se voit au travers, et 26 520 pixels changent.
- L'indication n'économise rien : `#46487C,60px` et `#46487C 60px` ont la même longueur, et les deux donnent la même image en 135 caractères.
- `1q` est plus court que `circle`, et le rose peut se passer de position. Avec `circle,#46487C 60px,#a443 0`, la même image prend 141 caractères. Sans aucune taille (132 caractères), la dernière couleur va jusqu'au coin de l'image, le disque devient un large flou, et 69 717 pixels changent.
- L'ombre rose doit venir en premier. En dernier (135 caractères aussi), les deux autres la cachent, et 9 661 pixels changent. Au milieu (135 caractères), la deuxième ombre dépasse de 0,47px au-dessus de la barre, et 221 pixels changent.
- `0-30vw` et `-45vw#EED9D9` se passent d'espace. Chaque espace ajouterait un caractère pour la même image.
- Il faut l'espace de `64q -45vw` et celui de `64q -64q`. Sans l'un ou l'autre (134 caractères), le navigateur lit un seul nombre avec une unité inconnue. Tout le `box-shadow` est ignoré, et 39 826 pixels changent.
- `&` et `*` sont des noms courts pour html et body. Avec `html{`, ou avec `body{`, la même image prend 138 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 145 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 34 987 pixels diffèrent de la cible. 34 555 ont un écart d'un seul niveau sur 255, presque tous dans le rose du dégradé. Les 432 autres sont sur des bords :

- 241 sur les trois bords placés par `64q` : x = 120,47, x = 340,47 et y = 239,53. Mon Chrome y mélange le bleu canard et le rose, jusqu'à 80 niveaux d'écart avec la cible ;
- 191 sur le bord du disque, à moins de 1px de lui. Dans mon Chrome, le bord du dégradé n'est pas lissé, et celui de la cible l'est.

Rien ne dépend de la police : avec une autre police et une autre taille sur html, aucun pixel ne change.

La page ne doit pas avoir de doctype. Avec un doctype, la marge est ignorée, car `60` n'a pas d'unité, et la couleur sans son `#` aussi. html ne fait que 8px de haut, son fond se répète tous les 8px, et 48 772 pixels changent. Avec `60px` et `#469DBA`, body fait 0px de haut et n'a plus d'ombre à montrer, html fait 180px de haut, et 50 415 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
