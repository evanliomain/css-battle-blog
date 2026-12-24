---
title: "Une marge qui disparaît dans body : huit barres en 96 caractères"
ref: 2026-03-02
permalink: /fr/2026/03/02/une-marge-qui-disparait-dans-body/
description: "Comment html et body partagent une bordure double et une marge, et comment une police de taille 0 et un quart de tour distinguent body : la cible CSS Battle du 2 mars 2026."
target: /assets/targets/2026-03-02.png
target_url: https://cssbattle.dev/play/63UoVAEGcqCq9mJM9FKm
colors: ["#565b75", "#eed9d9"]
player: gunnar
chars: 96
score: 760.21
match: 100
code: |
  <style>*{background:#565B75;margin:25 5ch;border-inline:64q double#EED9D9;*{rotate:90deg;font:0'
---

La cible du 2 mars montre huit barres crème sur un canevas gris-bleu. Quatre grands montants se dressent sur les côtés, deux à gauche et deux à droite. Entre eux, quatre barres horizontales vont d'un montant intérieur à l'autre. Gunnar Bittersmann dessine tout avec une seule bordure double, partagée par html et body. body fait un quart de tour, et sa police de taille 0 annule ses marges de côté.

Les **Couleurs pédagogiques** distinguent les bordures de html et les deux bordures de body.

{% include animations/2026-03-02.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                  /* html et body */
  background: #565B75;               /* gris-bleu */
  margin: 25 5ch;                    /* 25px et 40px sur html, 25px et 0 sur body */
  border-inline: 64q double #EED9D9; /* gauche et droite, 60px, crème */
  * {                                /* body, dans html */
    rotate: 90deg;                   /* couche ses barres */
    font: 0 '                        /* police de taille 0 : 5ch tombe à 0 */
```

## Comment ça marche

Chaque nombre de pixels changés ci-dessous compare une variante à mon rendu du code officiel.

### 1. Une règle pour deux boîtes

Le premier `*` vise tous les éléments : html, head, style et body. head et style ne sont pas affichés. html et body reçoivent donc le même fond, la même marge et la même bordure.

Le `*` imbriqué ne vise que ce qui est à l'intérieur d'un autre élément. À l'écran, c'est body. html ne tourne pas, et il garde sa police normale.

### 2. html fait 320 × 250px

Il n'y a pas de doctype, donc la page est en mode quirks. Là, `25` sans unité fait 25px, et html remplit la hauteur de la fenêtre, moins ses marges : 300 - 50 = 250px.

`5ch`, c'est cinq fois la largeur d'un `0`. Dans mon Chrome, un `0` fait 8px de large avec la police par défaut, donc les marges de côté font 40px. html fait 400 - 80 = 320px de large.

Le fond de html devient aussi le fond de tout le canevas.

### 3. Deux bordures, quatre montants

`border-inline` règle les bordures gauche et droite. `64q`, c'est 64 quarts de millimètre, soit 60,47px. Chrome arrondit à 60px.

Une bordure `double`, c'est un trait, un vide et un trait. Ici, les 60px se coupent en trois parties égales de 20px. La bordure gauche donne les montants de x = 40 à 60 et de 80 à 100. La droite donne ceux de x = 300 à 320 et de 340 à 360. Ils vont tous de y = 25 à 275.

### 4. 5ch vaut 0 dans body

Entre les bordures de html, il reste un espace de 200 × 250px. body reçoit le même `margin:25 5ch` que html.

Mais `font:0'` met la taille de sa police à 0. Un `0` n'a plus de largeur, donc `5ch` vaut 0. body ne garde que ses marges de 25px en haut et en bas. Il prend toute la largeur de l'espace : 200px. En mode quirks, il remplit aussi la hauteur : 250 - 50 = 200px. C'est un carré.

Sans `font:0'`, les marges de côté restent à 40px et body fait 120 × 200px. Après le quart de tour, ses barres sont trop près du centre, et 16 000 pixels changent.

La bordure ne bouge pas avec la police : le `q` est une longueur absolue. body a deux bordures de 60px, comme html.

### 5. Un quart de tour

`rotate:90deg` tourne body dans le sens des aiguilles d'une montre, autour de son centre, (200 ; 150). Un carré retombe exactement sur lui-même après un quart de tour. Mais sa bordure gauche est maintenant en haut, et sa bordure droite en bas. Les quatre barres sont couchées.

| Bordure | Avant le quart de tour | Après le quart de tour |
| --- | --- | --- |
| gauche, trait extérieur | x = 100 à 120 | y = 50 à 70 |
| gauche, trait intérieur | x = 140 à 160 | y = 90 à 110 |
| droite, trait intérieur | x = 240 à 260 | y = 190 à 210 |
| droite, trait extérieur | x = 280 à 300 | y = 230 à 250 |

Après le quart de tour, les barres vont de x = 100 à 300. Elles touchent les montants intérieurs de html, sans vide et sans recouvrement.

### 6. Pourquoi 25 doit être exact

Le `25` règle la hauteur de html et celle de body. body n'est un carré qu'avec cette valeur.

Avec `24`, body fait 200 × 204px. Une fois tourné, il fait 204px de large, et il dépasse de 2px sur chaque montant intérieur. body est peint après html, donc son fond gris-bleu cache une partie des montants. Les montants de html gagnent aussi 2px de haut. En tout, 640 pixels changent.

Avec `26`, body fait 200 × 196px, et ses barres s'arrêtent 2px avant les montants. 480 pixels changent.

## Notes de golf

- `*{…;*{` partage le fond, la marge et la bordure. Avec `&{…*{` à la place, body ne reçoit pas la règle de html. Il lui faut sa propre bordure et `margin:25 0` : la même image prend 132 caractères, même sans fond sur body.
- `font:0'` prend 7 caractères. Pour annuler les marges de côté de body, `margin:25 0` en prend 11 : la même image prend 100 caractères. `font-size:0` prend aussi 11 caractères.
- `font` a besoin d'un nom de police après la taille. Le guillemet simple ouvre un nom vide, et la fin du code le ferme. Avec une lettre à la place, comme dans `font:0 a`, la même image prend 97 caractères. Avec `font:0` seul, la déclaration n'est pas valide, et 16 000 pixels changent.
- Le guillemet ouvert doit être à la fin. Si `font` passe avant `rotate`, il faut fermer le guillemet, et la même image prend 97 caractères.
- `40` prend un caractère de moins que `5ch`, mais ne dépend pas de la police. body garde ses marges de côté, et 16 000 pixels changent.
- `64q` prend un caractère de moins que `60px`. Les valeurs voisines ne vont pas : `63q` donne 59px et `65q` donne 61px. 3 400 et 2 996 pixels changent.
- `border-inline` règle deux côtés à la fois. Avec `border-left` et `border-right`, la même image prend 125 caractères. Avec `border:64q double#EED9D9;border-block:0`, elle en prend 104.
- `rotate:90deg` amène les deux bordures en haut et en bas sans les réécrire. Avec `border:double#EED9D9;border-width:0 64q` pour les deux, puis `border-width:64q 0` sur body à la place du quart de tour, la même image prend 110 caractères.
- `double#EED9D9` n'a pas besoin d'espace. Avec un espace, la même image prend 97 caractères.
- La fin du code ferme tout. Avec `'}}</style>` à la fin, la même image prend 107 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le rendu est identique à la cible : aucun pixel n'est différent. Si vous enregistrez le code dans un fichier, ne laissez pas de retour à la ligne à la fin. Un retour à la ligne dans un guillemet ouvert rend la déclaration `font` invalide : body retrouve ses marges de 40px, et 16 000 pixels changent. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
