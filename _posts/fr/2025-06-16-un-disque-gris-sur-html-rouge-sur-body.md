---
title: "Un seul disque, gris sur html, rouge sur body : un bouclier troué en 164 caractères"
ref: 2025-06-16
permalink: /fr/2025/06/16/un-disque-gris-sur-html-rouge-sur-body/
description: "Comment un seul dégradé, lu avec deux tailles de police, dessine le bouclier et les deux disques de la cible CSS Battle du 16 juin 2025."
target: /assets/targets/2025-06-16.png
target_url: https://cssbattle.dev/play/i2Xtvrnt48vJsZOEyL1G
colors: ["#d95362", "#d9d9d9"]
player: jrojko
chars: 164
score: 683.8
match: 100
code: |
  <style>*{background:radial-gradient(1q,#4443 2.5lh,#D95362 0 56em,#D9D9D9)6vw -42q/43vw;*{font:5%/0'';clip-path:polygon(7.3%7%,50%7%,50%46vw,93%46vw,50%279q,7.3%65%
---

La cible du 16 juin montre un bouclier gris clair sur un fond rouge rosé. Il pointe vers le bas, et il lui manque son quart en haut à droite. Il y a un disque rouge dans le bouclier, et un disque gris de la même taille là où le quart manque. Juraj Rojko donne le même dégradé à html et à body. Sur html, il dessine des disques gris sur du rouge. Sur body, la police est minuscule, et le même dégradé dessine des disques rouges sur du gris. Un `clip-path` découpe ensuite le bouclier dans body.

Les **Couleurs pédagogiques** permettent de distinguer les disques de html de ceux de body, et la **Vue large** montre les tuiles qui dépassent du canevas.

{% include animations/2025-06-16.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                               /* html, et tout ce qu'il contient */
  background: radial-gradient(
    1q,                           /* un cercle, pas une ellipse */
    #4443 2.5lh,                  /* html : 45px, body : 0 */
    #D95362 0 56em,               /* html : 896px, body : 44,8px */
    #D9D9D9                       /* tout ce qui est au-delà */
  ) 6vw -42q / 43vw;              /* 24px, -39,69px, 172px de large */
  * {                             /* dans html : body */
    font: 5%/0'';                 /* em : 0,8px, lh : 0 */
    clip-path: polygon(
      7.3% 7%,                    /* en haut à gauche */
      50% 7%,                     /* en haut, au milieu */
      50% 46vw,                   /* l'angle rentrant */
      93% 46vw,                   /* la pointe de droite */
      50% 279q,                   /* la pointe du bas */
      7.3% 65%                    /* en bas à gauche */
```

## Comment ça marche

### 1. Un dégradé, deux images

`*` vise html et body, les deux ont donc le même fond. Mais deux arrêts du dégradé dépendent de la police : `2.5lh` fait 2,5 fois la hauteur de ligne, et `56em` fait 56 fois la taille de police.

Le `*` intérieur ne vise que ce qui est dans html. head et style ne sont pas affichés, body est donc le seul visible. `font:5%/0''` lui donne une taille de police de 5 % de 16px, soit 0,8px, et une hauteur de ligne de 0. html garde la police du navigateur. Dans mon Chrome, je mesure :

| | `2.5lh` | `56em` |
| --- | --- | --- |
| html | 45px | 896px |
| body | 0 | 44,8px |

La deuxième couleur s'écrit `#D95362 0 56em`. Un arrêt ne peut pas commencer avant le précédent, le `0` est donc repoussé à la fin de la première couleur : 45px sur html, 0 sur body. Le bord entre les deux couleurs est net.

### 2. html : des disques gris sur du rouge

Sur html, la première couleur remplit un disque de 45px de rayon. `#4443` est la forme courte de `#44444433` : un gris foncé à 20 %. Sous html, il n'y a que la page blanche : 0,8 × 255 + 0,2 × 68 = 217,6. Le gris de la cible, `#d9d9d9`, vaut 217. Dans mon Chrome, le disque est un mélange de pixels `#d9d9d9` et `#dadada`.

Vient ensuite le rouge, jusqu'à 896px. Les coins de la tuile sont à moins de 173px du centre, la dernière couleur ne se voit donc jamais sur html.

### 3. body : des disques rouges sur du gris

Sur body, la première couleur s'arrête à 0 : elle disparaît. Le rouge remplit un disque de 44,8px de rayon. Après, tout est `#D9D9D9`. Cette fois, le gris doit être opaque, parce qu'il couvre le rouge de html.

La dernière couleur n'a pas de position, elle va donc à la fin du dégradé. Avec `1q`, cette fin est à moins de 1px du centre, avant les `56em` du rouge. Elle est repoussée à la fin du rouge, et ce bord est net lui aussi.

### 4. Des tuiles décalées de 8px

`43vw` fait 172px, la largeur d'une tuile. La hauteur n'est pas donnée, et un dégradé n'a pas de taille à lui. La tuile prend donc la hauteur de sa boîte : 300px sur html, 284px sur body. La première tuile commence 24px à droite et 39,69px plus haut. Les tuiles se répètent ensuite dans les deux directions.

body a sa marge par défaut de 8px, et sans doctype la page est en mode quirks, où body remplit la hauteur. Sa boîte fait 384 × 284px et commence en (8 ; 8).

| | x des centres | y des centres |
| --- | --- | --- |
| html | 24 + 86 = 110, puis 282 | -39,69 + 150 = 110,31 |
| body | 8 + 24 + 86 = 118, puis 290 | 8 − 39,69 + 142 = 110,31 |

La marge décale les disques de body de 8px vers la droite. En hauteur, rien ne bouge : les 8px de marge compensent la tuile, qui est 16px moins haute.

Le disque rouge de la cible est centré à x = 118, et le gris à x = 282. Le premier vient donc de body, et le second de html. Ils sont à 164px l'un de l'autre, 8px de moins que la largeur d'une tuile.

### 5. Six points pour le bouclier

Les pourcentages du `clip-path` se comptent sur la boîte de body, 384 × 284px. En ajoutant ses 8px, voici les points sur le canevas :

| point | x | y |
| --- | --- | --- |
| `7.3%7%` | 36,03 | 27,88 |
| `50%7%` | 200 | 27,88 |
| `50%46vw` | 200 | 192 |
| `93%46vw` | 365,12 | 192 |
| `50%279q` | 200 | 271,62 |
| `7.3%65%` | 36,03 | 192,6 |

La découpe enlève le deuxième disque de body, à x = 290, et laisse voir celui de html à x = 282. Le premier disque de html, à x = 110, est caché derrière le bouclier.

Sur la cible, le bouclier commence à x = 36 et y = 28. Ses bords intérieurs sont à x = 200 et y = 192. Le disque rouge va de x = 73 à 163, le gris de x = 237 à 327, et les deux vont de y = 65 à 155.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le dégradé n'est écrit qu'une fois. Avec un dégradé pour html et un autre pour body, écrit en `background-image`, et plus de `font`, le code prend 198 caractères, et 108 pixels changent.
- `2.5lh` ne peut pas devenir `45px`, même si la longueur est la même sur html. Avec `45px` (163 caractères), le gris translucide revient sur le disque de body, et 6 466 pixels changent.
- `56em` ne peut pas non plus devenir `45px`. Avec cette valeur (164 caractères aussi), le rouge s'arrête à 45px sur html également. Tout le fond devient gris, et 74 140 pixels changent.
- Le `/0` enlève la première couleur de body. Sans lui (162 caractères), un disque gris de 40px de large apparaît au milieu du rouge, et 1 304 pixels changent.
- Les deux apostrophes sont un nom de police vide. `font` en exige un : sans elles (162 caractères), mon Chrome ignore la déclaration. Le bouclier est rouge sur rouge, et 40 214 pixels changent.
- `5%` prend deux caractères de moins que `.8px`, pour la même image.
- `1q` fait du dégradé un cercle, et lui donne aussi une fin très proche. Sans lui (161 caractères), les disques de html sont ovales, et 38 880 pixels changent. Avec `circle` (168 caractères), les disques de html sont bons, mais body passe lentement du rouge au gris, et 33 983 pixels changent.
- Le `0` avant `56em` prend deux caractères, avec son espace. Sans lui (162 caractères), les deux premières couleurs se mélangent, et 80 338 pixels changent. Répéter `2.5lh` à sa place donne la même image en 168 caractères.
- `#4443` prend deux caractères de moins que `#D9D9D9`. Avec le gris opaque, 3 789 pixels changent, d'un seul niveau sur 255. Pour la dernière couleur, `#4443` ne convient pas : le bouclier devient rouge foncé, et 33 984 pixels changent.
- `46vw` prend un caractère de moins que `184px`. `65%` en prendrait encore un de moins (162 caractères pour les deux points), mais le bord tombe à y = 192,6 au lieu de 192, et 394 pixels changent.
- `1q`, `6vw` et `43vw` gagnent chacun un caractère sur `1px`, `24px` et `172px`, pour la même image.
- `-42q` et `279q` gagnent chacun un caractère sur `-40px` et `264px`. L'image n'est pas tout à fait la même : 360 pixels changent avec `-40px`, et 431 avec `264px`.
- Les règles sont imbriquées. Avec `*{…}* *{…`, la même image prend 166 caractères.
- Pas d'espace après un `%` dans le polygone. Avec les six espaces, la même image prend 170 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 175 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 169 pixels diffèrent de la cible de plus d'un niveau sur 255. Ils sont sur les bords des deux disques, sur le bord gauche du bouclier, et sur ses bords à partir de y = 192. Le bord gauche tombe à x = 36,03, sa colonne de pixels n'est donc pas tout à fait grise. Les disques sont centrés à y = 110,3, contre 109,8 sur la cible. La pente de droite rejoint y = 192 à x = 365,1, contre 363,3 sur la cible. Dans le disque gris de droite, 3 691 pixels de plus diffèrent d'un niveau : ce sont ceux en `#dadada`.

La page ne doit pas avoir de doctype. Avec un doctype, le bouclier disparaît, les disques deviennent des bandes grises aussi hautes que le canevas, et 59 679 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
