---
title: "5vw, 5ch, 5ic, le double à chaque fois : trois carrés roses en 96 caractères"
ref: 2024-12-12
permalink: /fr/2024/12/12/5vw-5ch-5ic-le-double-a-chaque-fois/
description: "Comment une balise vide avec quatre ombres, et le même nombre dans trois unités, dessine les trois carrés de la cible CSS Battle du 12 décembre 2024."
target: /assets/targets/2024-12-12.png
target_url: https://cssbattle.dev/play/l1GOeycqE5l1dLfB6tEX
colors: ["#6255aa", "#cf81af"]
player: tsaeko
chars: 96
score: 760.21
match: 100
code: |
  <i style=color:CF81AF;box-shadow:61q+87q+0+5vw,44vh+34vh+0+5ch,281q+150q+0+5ic,0+0+0+9in#6255AA>
---

La cible du 12 décembre montre trois carrés roses sur un fond violet. Leurs hauts sont sur la même ligne, et chacun est deux fois plus large que celui à sa gauche : 40, 80, puis 160px. Tsaeko les dessine avec une seule balise vide, qui n'est qu'un point, et ses ombres. La taille des carrés s'écrit `5vw`, `5ch` et `5ic` : le nombre reste le même, et l'unité double à chaque fois.

Les **Couleurs pédagogiques** permettent de distinguer les quatre ombres.

{% include animations/2024-12-12.html lang=page.lang %}

## Le code, aéré

```css
<i style=
  color:CF81AF;            /* rose : les trois premières ombres */
  box-shadow:
    61q+87q+0+5vw,         /* 20px de chaque côté de son centre */
    44vh+34vh+0+5ch,       /* 40px */
    281q+150q+0+5ic,       /* 80px */
    0+0+0+9in#6255AA       /* 864px, sous les autres : le fond */
>
```

Cette version sert seulement à la lecture. Dans le vrai code, la valeur de `style` n'a ni espace ni retour à la ligne.

## Comment ça marche

### 1. Une balise qui n'est qu'un point

`<i>` sert d'habitude à mettre du texte en italique. Ici, elle ne contient rien, et je mesure une boîte de 0 × 0px. Elle est en (8 ; 8), car body a une marge de 8px.

La valeur de `style` n'a pas de guillemets, un espace y mettrait donc fin. Le code utilise des signes `+` à la place : un signe commence un nouveau nombre, et `61q+87q+0+5vw` se lit comme quatre longueurs.

### 2. Une ombre fait un carré avec un point

Les quatre longueurs d'une ombre sont son décalage vers la droite, son décalage vers le bas, son flou et son étalement. L'étalement élargit l'ombre de chaque côté.

L'ombre d'un point n'a pas de taille à elle. Avec un étalement de 20px, elle va 20px à gauche, 20px à droite, 20px en haut et 20px en bas : un carré de 40 × 40px. Les deux premières longueurs donnent donc le centre du carré, et la dernière la moitié de son côté.

### 3. Trois unités qui doublent

| étalement | une unité | en pixels | carré |
| --- | --- | --- | --- |
| `5vw` | 1 % de la largeur de la fenêtre : 4px | 20px | 40 × 40px |
| `5ch` | la largeur d'un 0 : 8px | 40px | 80 × 80px |
| `5ic` | la largeur du caractère 水 : 16px | 80px | 160 × 160px |

Le `vw` dépend de la fenêtre, large de 400px. Les deux autres dépendent de la police. Ce sont les valeurs dans mon Chrome, avec sa police par défaut en 16px.

### 4. Trois centres

Le point est en (8 ; 8), il faut donc ajouter 8px à chaque décalage :

| dans le code | centre dans mon rendu | centre sur la cible |
| --- | --- | --- |
| `61q+87q` | (65,64 ; 90,20) | (66 ; 90) |
| `44vh+34vh` | (140 ; 110) | (140 ; 110) |
| `281q+150q` | (273,51 ; 149,73) | (274 ; 150) |

De gauche à droite, les centres descendent d'autant que les carrés grandissent. 90 − 20, 110 − 40 et 150 − 80 donnent tous 70 : c'est la ligne où commencent les trois carrés.

Pour le carré du milieu, les décalages sont de 132 et 102px. Ce sont deux multiples de 3, et `1vh` fait 3px ici : `44vh` et `34vh` tombent juste. Les quatre autres décalages (58, 82, 266 et 142px) ne sont pas un nombre entier de `vh` ou de `vw`. Le code les écrit en quarts de millimètre : `1q` fait 0,945px, il y a donc toujours un nombre entier de `q` à moins d'un demi-pixel.

### 5. Le fond est une ombre aussi

Rien dans le code ne donne de fond à la page. La dernière ombre reste sur le point, et s'élargit de `9in`, soit 864px. Elle couvre tout le canevas. Dernière de la liste, elle est sous les trois autres.

C'est la seule à avoir sa propre couleur. Les trois autres prennent celle du texte, `CF81AF`. La page n'a pas de doctype : elle est en mode quirks, où `color` accepte une couleur sans son `#`, même dans un attribut `style`.

La page ne défile pas : les ombres ne comptent pas dans sa taille.

### 6. Face à la cible

| carré | rendu, x | cible, x | rendu, y | cible, y |
| --- | --- | --- | --- | --- |
| petit | 45,64 à 85,64 | 46 à 86 | 70,20 à 110,20 | 70 à 110 |
| moyen | 100 à 180 | 100 à 180 | 70 à 150 | 70 à 150 |
| grand | 193,51 à 353,51 | 194 à 354 | 69,73 à 229,73 | 70 à 230 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `5vw`, `5ch` et `5ic` prennent chacun un caractère de moins que `20px`, `40px` et `80px`. Avec ces trois valeurs en pixels, la même image prend 99 caractères.
- `5em` et `5pc` font 80px aussi. À la place de `5ic`, chacun donne la même image, en 96 caractères aussi.
- Avec les six décalages en pixels, `58px+82px`, `132px+102px` et `266px+142px`, le code prend 102 caractères. 800 pixels changent, et le rendu est alors identique à la cible.
- `140q+108q` est aussi long que `44vh+34vh`, mais moins juste : 320 pixels changent autour du carré du milieu.
- La balise doit être vide. Avec une lettre dedans (97 caractères), la boîte fait 7,11 × 18px, et les carrés grandissent d'autant. La boîte laisse aussi un trou blanc en haut à gauche : une ombre n'est pas peinte sous sa propre boîte. 7 960 pixels changent.
- `<i` est court, et il ne remplit pas la ligne. Avec `<p` (96 caractères aussi), la boîte fait 384px de large, les carrés s'étirent au-delà du bord droit du canevas, et 9 541 pixels changent. Avec `<img`, la même image prend 98 caractères.
- Le `0` avant l'étalement est le flou. Sans celui de la première ombre (94 caractères), `5vw` devient le flou. Un point sans étalement n'a rien à flouter : le petit carré disparaît, et 1 681 pixels changent.
- `color` sert trois fois. Avec `#CF81AF` sur chacune des trois ombres à la place, la même image prend 104 caractères.
- `color` se passe de son `#`. Avec lui, la même image prend 97 caractères. La dernière ombre garde le sien : avec `9in+6255AA` (96 caractères aussi), toute la liste est ignorée et la page est blanche.
- Le fond doit venir en dernier. Avec cette ombre en tête de liste (96 caractères aussi), elle couvre les trois carrés, et il ne reste que du violet.
- `4in` serait juste trop court : 384px à partir de x = 8 s'arrêtent à x = 392, et il reste une bande blanche de 8px à droite. `5in` suffit, et donne la même image en 96 caractères aussi.
- Sans la dernière ombre (79 caractères), la page reste blanche, et 86 798 pixels changent. Avec `<body bgcolor=6255AA text=CF81AF>` à la place de la dernière ombre et de `color`, la même image prend 99 caractères.
- Pas de guillemets autour de `style`. Avec des guillemets, et des espaces à la place des signes `+`, la même image prend 98 caractères. Avec des espaces et sans guillemets (96 caractères aussi), `style` s'arrête au premier espace, et la page est blanche.
- Il n'y a pas de `<style>`. Avec tout dans une règle `i{`, et rien de fermé à la fin, la même image prend 98 caractères.
- Le dernier `>` est nécessaire. Sans lui (95 caractères), la balise n'est jamais finie, et la page reste blanche. L'élément, lui, n'est jamais fermé : avec `</i>`, la même image prend 100 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 800 pixels diffèrent de la cible. Ils sont tous le long des bords du petit carré (160) et du grand (640). Ces bords tombent entre deux pixels, Chrome y mélange donc du rose et du violet. Le plus grand écart est de 69 niveaux sur 255. Le carré du milieu est identique.

La police par défaut compte, à cause du `ch` et du `ic`. Avec Arial, toujours en 16px, un 0 fait 8,9px de large : le carré du milieu passe de 80 à 89px, et 1 700 pixels changent. Le grand ne bouge pas. Avec la police par défaut en 20px, les deux grandissent, et 17 020 pixels changent.

Avec un doctype, la couleur sans son `#` est ignorée : les trois carrés deviennent noirs, et 34 002 pixels changent. Avec le `#` en plus, le doctype ne change plus rien. Le juge de CSS Battle donne 100 % au code officiel.
