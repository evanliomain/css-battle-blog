---
title: "Le nez est un coin de body : des lunettes 3D en 174 caractères"
ref: 2025-08-05
permalink: /fr/2025/08/05/le-nez-est-un-coin-de-body/
description: "Comment trois ombres de html, et body tourné de 45 degrés avec une police minuscule, dessinent les lunettes 3D de la cible CSS Battle du 5 août 2025."
target: /assets/targets/2025-08-05.png
target_url: https://cssbattle.dev/play/7dleRRSShJjeUasHRb1o
colors: ["#423f36", "#feff58", "#d94e4e", "#3e5aa9"]
player: selenit
chars: 174
score: 676.18
match: 100
code: |
  .<style>*{border-radius:14em/3lh;background:#423F36}&{margin:12-109 228;box-shadow:-4in 6lh#D94E4E,4in 6lh#3E5AA9,0 6lh 0 5vw#FEFF58;*{margin:31%178-393;rotate:45deg;font:9%a
---

La cible du 5 août ressemble à des lunettes 3D en carton, vues de près. Une bande jaune vif traverse un fond gris-brun foncé d'un bord à l'autre. Elle a un verre rouge à gauche, un verre bleu à droite, et une bosse foncée au milieu, à la place du nez. Ilya Streltsyn dessine la bande et les verres avec trois ombres de html. Le nez est un coin de body, tourné de 45 degrés. Une police minuscule donne à body des coins plus petits que ceux de html, avec le même `border-radius`.

La **Vue large** montre la forme entière de la bande et de body, et les **Couleurs pédagogiques** font apparaître html et body, qui ont la couleur du fond.

{% include animations/2025-08-05.html lang=page.lang %}

## Le code, aéré

```css
.                               /* un peu de texte pour body */
<style>
* {                             /* html et body */
  border-radius: 14em/3lh;      /* suit la police de chaque boîte */
  background: #423F36           /* le canevas, et le nez */
}
& {                             /* html */
  margin: 12-109 228;           /* 618 × 60px, plus large que le canevas */
  box-shadow:
    -4in 6lh#D94E4E,            /* verre rouge */
    4in 6lh#3E5AA9,             /* verre bleu */
    0 6lh 0 5vw#FEFF58;         /* bande jaune, 20px de plus de chaque côté */
  * {                           /* body */
    margin: 31%178-393;         /* 262 × 261,42px, sous la bande */
    rotate: 45deg;              /* un coin monte */
    font: 9%a                   /* 1,44px : des petits coins */
```

## Comment ça marche

### 1. Une bande plus large que le canevas

`&` vise html. Ses marges font 12px en haut, -109px sur les côtés et 228px en bas.

- Largeur : 400 + 2 × 109 = 618px, de x = -109 à x = 509.
- Hauteur : la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 12 − 228 = 60px.

html va de y = 12 à y = 72. Il a la couleur du canevas, on ne voit donc que ses ombres.

Le code commence par un point. C'est du texte, et il se retrouve dans body. Dans mon Chrome, sans lui, body est vide et html fait 251,58px de haut : ses 60px, plus les 191,58px de la marge du haut de body.

### 2. Des bouts en demi-ellipse

Dans `14em/3lh`, la valeur avant la barre est le rayon horizontal, et celle d'après est le rayon vertical. `em` est la taille de la police, et `lh` la hauteur d'une ligne. Pour html, elles font 16px et 18px dans mon Chrome, le rayon fait donc 224px sur 54px.

Deux coins se partagent chaque côté, et 2 × 54 = 108px dépassent les 60px de html. Le navigateur réduit tous les rayons dans le même rapport, 60 / 108. Ils passent à 124,44px sur 30px. Les deux coins d'un côté se rejoignent alors au milieu, et chaque bout de html est une demi-ellipse.

### 3. Trois ombres, deux verres et une bande

`4in` fait 4 × 96 = 384px, et `6lh` fait 6 × 18 = 108px. Les trois ombres descendent de 108px :

| ombre | déplacement | x | y |
| --- | --- | --- | --- |
| rouge | -384px, 108px | -493 à 125 | 120 à 180 |
| bleue | 384px, 108px | 275 à 893 | 120 à 180 |
| jaune | 0, 108px | -129 à 529 | 100 à 200 |

L'ombre rouge ne montre que son bout droit, et la bleue que son bout gauche. Ce sont les deux verres.

L'ombre jaune a un flou de 0 et une extension de `5vw`, soit 5 % de 400px : elle a 20px de plus de chaque côté. La première ombre d'une liste est au-dessus. La jaune est la dernière, elle est donc sous les deux verres.

### 4. body, sous la bande

Le `*` imbriqué vise body. Une marge en % est une part de la largeur du parent, même en haut : 31 % de 618px font 191,58px.

- Largeur : 618 − 2 × 178 = 262px.
- Hauteur : en mode quirks, body remplit aussi html, moins ses propres marges. Cela fait 60 − 191,58 + 393 = 261,42px.

Sans la rotation, body va de x = 69 à x = 331, et de y = 203,58 à y = 465. Il est presque carré, et il commence juste sous la bande.

### 5. Le même rayon, une police minuscule

body reçoit aussi `border-radius:14em/3lh`, par la première règle. Avec la police de html, ses coins feraient 131px sur 31,58px une fois réduits. Ils seraient trop plats pour le nez.

`font:9%a` donne une police de 9 % de 16px, soit 1,44px. Le `a` est le nom d'une police qui n'existe pas : `font` a besoin d'un nom pour être valide. Le rayon suit :

- 14em font 14 × 1,44 = 20,16px ;
- 3lh font 24px dans mon Chrome, où une ligne de body fait maintenant 8px de haut.

Les quatre coins sont maintenant petits et presque ronds.

### 6. Un huitième de tour

`rotate:45deg` fait tourner body autour de son centre, à x = 200, y = 334,29. Son coin en haut à gauche monte tout droit dans la bande jaune. body est peint après les ombres de html, il les cache donc. Il a la couleur du canevas : sous la bande, rien ne se voit.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bande jaune | 0 à 400 | 100 à 200 |
| verre rouge | 0 à 125 | 120 à 180 |
| verre bleu | 275 à 400 | 120 à 180 |
| bosse | 149 à 250 à sa base | 157 à 200 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel. Les nombres de pixels changés comptent aussi les bords de body sur le fond foncé, qui changent d'un niveau de couleur au plus.

- Un seul rayon sert deux fois, grâce à la police. Sans `font` et avec un deuxième rayon sur body, `border-radius:20.16px/24px`, le code prend 192 caractères. 8 pixels changent, parce que le point grossit.
- Sans `font:9%a` (165 caractères), la bosse est plus basse et de travers, et 1 310 pixels changent. Avec `font:9%` (173 caractères), la déclaration n'est pas valide, et l'image est la même que sans elle.
- `font-size:9%` donne la même image en 178 caractères.
- Le rayon doit être en `em` et en `lh`. Avec `224px/54px` (176 caractères), html ne change pas, mais body prend les grands coins, et 1 308 pixels changent.
- Avec un seul rayon, `14em` (170 caractères), les bouts des verres sont des demi-cercles, et 3 088 pixels changent.
- Le point prend un caractère. Sans lui (173 caractères), html est trop haut, ses ombres ne se voient plus qu'en bas du canevas, et 43 219 pixels changent.
- `6lh` est là trois fois. Avec `108px`, la même image prend 180 caractères. `4in` est là deux fois : avec `24pc`, la même image prend 176 caractères. Avec `20px` à la place de `5vw`, 175 caractères.
- L'ordre des ombres compte. Avec la jaune en premier (174 caractères aussi), les verres disparaissent, et 12 061 pixels changent.
- Le fond est sur `*`, body l'a donc aussi. Écrit dans la règle de html (174 caractères aussi), body est transparent, la bosse disparaît, et 2 908 pixels changent.
- `31%178` n'a pas besoin d'espace après le `%`. Avec `192 178` (175 caractères), body commence 0,42px plus bas, et 503 pixels changent.
- Un signe moins, un `#` ou un nom après un `%` peuvent commencer une nouvelle valeur sans espace. Avec tous les espaces, la même image prend 181 caractères.
- La règle de body est imbriquée. Écrite après celle de html, `}* *{`, la même image prend 176 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 186 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 184 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 219 pixels diffèrent de la cible :

- 574 sont sur les bords des deux verres ;
- 208 sont sur le bord de la bosse. Sa pointe arrondie est jusqu'à 1,8px plus bas que sur la cible, et ses pentes droites sont à moins de 1px ;
- 49 sont aux quatre extrémités de la bande jaune, sur sa première et sa dernière ligne : ses coins arrondis commencent juste à l'intérieur du canevas ;
- 387 sont sous la bande, sur les bords de body, à un niveau de couleur du fond ;
- le dernier est le point du code. Il laisse une trace d'un pixel au-dessus de la bosse.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 28 684 pixels changent. Ajouter `px` ne suffit pas : html n'a plus de hauteur, body ne fait que 8px de haut, et 25 954 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
