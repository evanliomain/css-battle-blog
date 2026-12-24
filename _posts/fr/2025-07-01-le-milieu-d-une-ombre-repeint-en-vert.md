---
title: "Le milieu d'une ombre repeint en vert : trois morceaux bleu nuit en 102 caractères"
ref: 2025-07-01
permalink: /fr/2025/07/01/le-milieu-d-une-ombre-repeint-en-vert/
description: "Comment html et body partagent une seule ombre, et comment le fond de body coupe la première en deux demi-disques, dans la cible CSS Battle du 1er juillet 2025."
target: /assets/targets/2025-07-01.png
target_url: https://cssbattle.dev/play/EcElU81kiG5yf5xLUxlX
colors: ["#51a498", "#21384d"]
player: jrojko
chars: 102
score: 751.31
match: 100
code: |
   <style>*{margin:40-80;background:#51A498;box-shadow:5pc 0#113b}&{margin:50 70%30 40;border-radius:42q
---

La cible du 1er juillet montre trois formes bleu nuit sur un fond vert d'eau : un demi-disque en haut, un rectangle à droite, et un second demi-disque de la même taille en bas, tourné vers le bas. Le rectangle ne touche chaque demi-disque que par un coin. Juraj Rojko les dessine avec deux boîtes, html et body, et une ombre écrite une seule fois pour les deux. L'ombre de html est une grande forme aux bouts ronds. Le fond de body, de la couleur du canevas, repeint son milieu, et il ne reste que les deux bouts. L'ombre de body fait le rectangle.

Les **Couleurs pédagogiques** permettent de distinguer les deux ombres et le fond de body, et la **Vue large** montre où sont vraiment les deux boîtes.

{% include animations/2025-07-01.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                        /* une ligne de texte dans body, invisible */
<style>
* {                           /* html et body */
  margin: 40-80;              /* seul body la garde : 240 × 140px */
  background: #51A498;        /* le canevas, et la couleur qui cache */
  box-shadow: 5pc 0#113b      /* 80px vers la droite, translucide */
}
& {                           /* html */
  margin: 50 70%30 40;        /* 80 × 220px */
  border-radius: 42q          /* 39,69px */
```

## Comment ça marche

### 1. Deux boîtes, deux marges

Le navigateur ajoute html, head et body. Le premier caractère du code est un espace insécable (U+00A0). Il compte comme du texte, il ouvre donc body, et la balise `<style>` se retrouve aussi dans body. Dans mon Chrome, cette ligne invisible commence au bord gauche de body, hors du canevas. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

`*` vise les deux. `&`, en dehors de toute autre règle, ne vise que html. Les deux sélecteurs ont une spécificité de 0, c'est donc la dernière règle qui gagne : html prend la marge de `&`, et body garde celle de `*`.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 40 à 120 | 50 à 270 | 80 × 220px |
| body | -40 à 200 | 90 à 230 | 240 × 140px |

Pour html, `70%` fait 70 % des 400px du canevas : 280px. Il reste 400 − 40 − 280 = 80px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 50 − 30 = 220px.

body remplit html, moins ses propres marges : 220 − 2 × 40 = 140px de haut. Sur les côtés, ses marges sont négatives, elles s'ajoutent donc : 80 + 2 × 80 = 240px de large.

### 2. L'ombre de html

`5pc` fait 5 × 16 = 80px. L'ombre a la taille de html, sans flou, et se décale exactement de la largeur de la boîte. Elle va de x = 120 à x = 200, juste à côté de html.

html lui-même ne se voit pas : son fond va à tout le canevas.

Un q est un quart de millimètre, 0,945px, donc `42q` fait 39,69px. Deux coins prennent 2 × 39,69 = 79,38px sur un côté de 80px. Ils tiennent, et le navigateur ne les réduit pas. L'ombre suit les coins arrondis de sa boîte, ses deux bouts sont donc presque exactement des demi-disques.

### 3. Le fond de body la coupe

body est peint après html et son ombre. Son fond a la couleur du canevas, et il couvre x = -40 à x = 200, de y = 90 à y = 230. Il cache le milieu de l'ombre de html, sur 80 × 140px. Il en reste 40px en haut et 40px en bas : les deux demi-disques.

Sans fond sur body, ces 80 × 140 = 11 200 pixels deviennent bleu nuit.

### 4. L'ombre de body

body a la même ombre, mais pas de coins arrondis : `border-radius` est dans la règle de html. L'ombre fait 240 × 140px, 80px plus à droite, de x = 40 à x = 280.

Une ombre n'est jamais peinte sous sa propre boîte, rien n'est donc dessiné avant x = 200. Il reste les 80 derniers pixels, de x = 200 à x = 280. C'est le rectangle.

### 5. Un bleu mélangé au vert

`#113b` a quatre chiffres. Les trois premiers donnent la couleur, `#113`, et le dernier l'opacité : `b` fait 73 %. Sur le vert `#51a498`, mon Chrome peint `#21384d`.

Deux ombres translucides feraient un bleu plus foncé là où elles se superposent. Ici, cela n'arrive jamais : celle de html s'arrête à x = 200, et la partie visible de celle de body commence là. Les trois morceaux ont la même couleur.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| demi-disque du haut | 120 à 200 | 50 à 90 | 80 × 40px |
| rectangle | 200 à 280 | 90 à 230 | 80 × 140px |
| demi-disque du bas | 120 à 200 | 230 à 270 | 80 × 40px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'ombre et le fond sont écrits une seule fois, sur `*`, pour les deux boîtes. Avec l'ombre sur html seulement (102 caractères aussi), le rectangle disparaît, et 11 200 pixels changent.
- html reçoit d'abord la marge de `*`, puis la perd. C'est plus court que de ne pas la lui donner : avec la marge `40-80` déplacée dans une règle `*` imbriquée dans `&`, la même image prend 104 caractères.
- L'ordre des deux règles compte. Avec `&` en premier (102 caractères aussi), html prend la marge de `*` et fait 560px de large. Le canevas est tout vert, et 16 374 pixels changent.
- L'arrondi reste en dehors de `*`. Déplacé là (102 caractères aussi), il arrondit aussi les coins de body, et 1 524 pixels changent.
- `&` prend trois caractères de moins que `html`. Avec `html`, la même image prend 105 caractères.
- `42q` prend un caractère de moins que `40px`. Avec `40px` (103 caractères), 316 pixels changent, tous sur les bords des deux demi-disques.
- `#113b` prend deux caractères de moins que la couleur opaque `#21384d`. Avec celle-ci (104 caractères), 250 pixels changent sur les bords des demi-disques, de 2 niveaux sur 255 au plus.
- `5pc` prend un caractère de moins que `80px`. Avec `80px`, la même image prend 103 caractères.
- `70%` n'a pas besoin d'un espace après lui. Avec `280`, qui en demande un, la même image prend 103 caractères.
- Pas d'espace non plus dans `40-80` ni dans `0#113b` : le signe moins et le `#` suffisent à commencer une nouvelle valeur. Avec un espace à ces deux endroits et un autre après `70%`, la même image prend 105 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 113 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 111 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les formes sont à la bonne place, mais les couleurs ne sont pas exactement celles de l'image cible, qui est un JPEG. Son vert est surtout `#51a49a` et son bleu surtout `#23384b`, à quelques niveaux de ceux que j'obtiens. Tous les pixels diffèrent donc d'au moins un niveau. Si je ne compte que les écarts de plus de 32 niveaux sur 255, il reste 65 pixels, tous à moins de 1px des courbes des demi-disques.

Si vous copiez le code, vérifiez que le premier caractère est toujours un espace insécable. La page ne doit pas non plus avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 16 651 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, html ne fait que 98px de haut, body 18px, et 14 936 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
