---
title: "La barre est un anneau sans trou : un panneau d'interdiction en 107 caractères"
ref: 2025-02-08
permalink: /fr/2025/02/08/la-barre-est-un-anneau-sans-trou/
description: "Comment un seul dégradé radial, lu avec une police de 16px sur html et de 0 sur body, dessine l'anneau rouge et la barre en diagonale de la cible CSS Battle du 8 février 2025."
target: /assets/targets/2025-02-08.png
target_url: https://cssbattle.dev/play/D7O5HDOWeJkClyDTqb0i
colors: ["#cc5252", "#ededc0"]
player: zpiboo
chars: 107
score: 744.26
match: 100
code: |
  <style>*{*{margin:125;font:0''}rotate:75deg;background:radial-gradient(1q,#BB14 4.7em,#CC5252 0 125px,#BB14
---

La cible du 8 février montre un panneau d'interdiction sur un fond beige pâle : un anneau rouge épais, barré d'un trait rouge qui monte vers la droite. Zpiboo le dessine avec html et body seulement, et un seul dégradé pour les deux. Sur html, le dégradé a un trou, et il donne l'anneau. Sur body, la taille de police est 0. Le trou se ferme, et il ne reste qu'une barre rouge.

Les **Couleurs pédagogiques** distinguent html de body, et la **Vue large** montre html qui tourne.

{% include animations/2025-02-08.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                      /* html et body */
  * {                    /* body seulement */
    margin: 125;         /* 150 × 50px */
    font: 0''            /* sur body, 1em = 0 */
  }
  rotate: 75deg;         /* html, puis body encore une fois : 150deg */
  background:
    radial-gradient(
      1q,                /* un cercle */
      #BB14 4.7em,       /* beige jusqu'à 75,2px, ou 0 sur body */
      #CC5252 0 125px,   /* rouge jusqu'à 125px */
      #BB14              /* beige au-delà */
```

## Comment ça marche

### 1. Deux boîtes de même centre

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le second `*` est imbriqué dans le premier, il lui faut donc un parent visé lui aussi : parmi les deux boîtes, seul body en a un.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge peut alors se passer d'unité, et html et body remplissent la hauteur qu'on leur laisse. html remplit le canevas, 400 × 300px. body perd 125px de chaque côté : 400 − 250 = 150px de large, 300 − 250 = 50px de haut.

| | taille | x | y |
| --- | --- | --- | --- |
| html | 400 × 300px | 0 à 400 | 0 à 300 |
| body, avant les rotations | 150 × 50px | 125 à 275 | 125 à 175 |

Les deux boîtes ont leur centre en (200 ; 150). Le dégradé part de là, et les rotations tournent autour.

### 2. Un anneau sur html

Le dégradé a trois parties : beige jusqu'à 4.7em, rouge jusqu'à 125px, puis beige. Sur html, la taille de police est celle du navigateur, 16px. 4.7em font donc 75,2px, et le rouge est un anneau de 49,8px d'épaisseur.

`1q` est un quart de millimètre, soit 0,945px. Une seule longueur demande un cercle. Les premières couleurs ont leur propre position, elles n'utilisent donc pas ce rayon. Le dernier beige n'a pas de position, il serait donc à 0,945px. Un arrêt ne peut pas être avant le précédent : le navigateur le ramène à 125px. Le rouge s'arrête là, et le beige y commence, sans fondu. Le `0` après `#CC5252` fonctionne de la même façon pour le bord du trou.

### 3. Pas de trou sur body

Un `em` se compte avec la taille de police de l'élément lui-même. `font:0''` met celle de body à 0, 4.7em font donc 0 aussi. Le premier beige n'a plus de place : le dégradé est rouge du centre jusqu'à 125px.

Les angles de body sont à 79px du centre. C'est moins que 125px, le dernier beige ne se voit donc jamais sur body non plus. Je l'ai vérifié avec du bleu à la place des deux beiges, sur body seulement : aucun pixel ne change. body est une simple barre rouge.

Sans `font:0''`, body a le même trou que html, de 75,2px de rayon. Seule la pointe de ses angles en dépasse. Son beige tombe sur le beige de html, et la barre devient d'un beige un peu plus foncé, `#dfdf91`.

### 4. Un nom de police vide

`font` demande une taille et un nom de police. La taille est `0`, qui n'a pas besoin d'unité. Le nom est `''`, une chaîne vide. Chrome l'accepte : la taille de police calculée de body est 0px. Avec `font:0` seul, la déclaration est ignorée, et body garde ses 16px.

### 5. 75 degrés, deux fois

`rotate:75deg` vaut pour les deux boîtes. body est dans html, il tourne donc avec lui, puis tourne encore de 75° : 150° en tout. Une barre est la même après un demi-tour, et 150 − 180 = -30°. La barre monte donc vers la droite, à 30°.

Sur html, la rotation ne se voit pas. Le fond de html va à tout le canevas, et dans mon Chrome il ne tourne pas avec la boîte. Je l'ai vérifié avec un dégradé de gauche à droite sur html : il reste de gauche à droite. Les angles du canevas sont donc remplis aussi.

### 6. Un beige transparent

`#BB14` a quatre chiffres : B, B, 1 pour le rouge, le vert et le bleu, et 4 pour l'opacité. C'est `rgb(187, 187, 17)`, un jaune foncé, à 4/15, soit 27 %. La page en dessous est blanche. Dans mon Chrome, le mélange est surtout `#ededc0`. Le beige de la cible est `#edecc1`.

### 7. Les bouts de la barre

La barre finit dans l'anneau, mais de justesse. Au milieu de ses petits côtés, elle s'arrête à 75px du centre, et le trou va jusqu'à 75,2px. Dans mon Chrome, il reste une trace très fine à chaque bout : 24 pixels en tout, un peu plus clairs que le rouge. La cible n'en a pas.

### 8. Face à la cible

| | calculé | sur la cible |
| --- | --- | --- |
| anneau, rayon extérieur | 125px | 125px |
| anneau, rayon intérieur | 75,2px | 75px |
| barre, épaisseur | 50px | 50px |
| barre, pente | 30° | 30° |
| rouge | `#cc5252` | `#cc5252` |
| beige | surtout `#ededc0` | `#edecc1` |

## Notes de golf

Mon Chrome ne donne pas une valeur unique au beige transparent : elle varie d'un niveau d'un pixel à l'autre. Ci-dessous, « la même image » veut donc dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel, et un pixel changé est un pixel qui bouge de plus de 2 niveaux sur 255.

- La règle imbriquée coûte 22 caractères : `*{margin:125;font:0''}`. Sans elle (85 caractères), il n'y a pas de barre.
- `4.7em` ouvre le trou sur html et le ferme sur body. Avec `75px` (106 caractères), body a un trou aussi, et 7 603 pixels changent.
- `font:0''` est plus court que `font-size:0`, qui donne la même image en 110 caractères. N'importe quel nom de police convient : `font:0 a` donne la même image en 107 caractères aussi.
- `rotate` est écrit une fois, pour les deux boîtes. Avec `rotate:-30deg` sur body seulement, le code prend 108 caractères. La barre tombe au même endroit, et 131 pixels changent, tous sur ses bords.
- La règle imbriquée vient en premier, et le dégradé termine le code : pas de `)` pour le fermer, ni de `;` après lui. Avec la règle imbriquée à la fin, la même image prend 108 caractères, ou 107 sans la dernière apostrophe.
- `*{` est plus court que de nommer body. Avec `body{` à la place, la même image prend 110 caractères.
- `#BB14` est plus court qu'un beige opaque. Avec le `#EDECC1` de la cible, deux fois, le code prend 111 caractères, et 3 pixels changent.
- `1q` est plus court que `circle`, et il rend net le bord extérieur de l'anneau. Avec `circle` (111 caractères), le dernier beige part dans l'angle de la boîte. Il arrive en fondu, et 70 901 pixels changent. Il faut un `0` après la dernière couleur, et la même image prend alors 113 caractères.
- Sans `1q,` (104 caractères), le dégradé est une ellipse, et 85 664 pixels changent. Avec un rayon de `0` (106 caractères), il n'y a plus de rouge du tout, et 38 880 pixels changent.
- Le `0` après `#CC5252` remplace un second `4.7em`. Avec `4.7em`, la même image prend 111 caractères. Sans rien (105 caractères), le rouge arrive en fondu depuis le bord du trou, et 38 232 pixels changent.
- La marge n'a pas d'unité, grâce au mode quirks. Avec `px`, la même image prend 109 caractères. Avec `124` ou `126`, la barre gagne ou perd 2px dans chaque sens, et 594 ou 708 pixels changent.
- Pas d'espace entre le `0` de `font` et les apostrophes. Avec un espace, la même image prend 108 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 117 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le beige est à 2 niveaux au plus de celui de la cible. Pour comparer les formes, je donne à chaque pixel la plus proche des deux couleurs. 343 pixels diffèrent alors de la cible. Ils sont tous sur les cercles de l'anneau ou sur les bords de la barre, à moins de 0,35px de la ligne. Une partie vient de l'anneau : dans mon Chrome, ses bords ne sont pas lissés, et ceux de la cible le sont.

La page n'a pas de texte, mais le trou dépend de la taille de police par défaut. Avec 20px sur html au lieu de 16px, son rayon est de 94px, et 9 926 pixels changent. La police elle-même ne change rien : avec une police monospace de 16px sur html, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée, html ne fait que 8px de haut, body 0px, et 40 935 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
