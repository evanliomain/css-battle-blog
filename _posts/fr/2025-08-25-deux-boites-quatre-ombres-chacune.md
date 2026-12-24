---
title: "Deux boîtes, quatre ombres chacune : des ailes blanches en 155 caractères"
ref: 2025-08-25
permalink: /fr/2025/08/25/deux-boites-quatre-ombres-chacune/
description: "Comment html et body partagent quatre ombres, et comment une image miroir posée sur html ajoute l'aile droite de la cible CSS Battle du 25 août 2025."
target: /assets/targets/2025-08-25.png
target_url: https://cssbattle.dev/play/LiUDbxhA7vRZq2x621DE
colors: ["#3a335a", "#ffffff"]
player: selenit
chars: 155
score: 691.3
match: 100
code: |
  <style>*{box-shadow:inset 0 2in,0 74q,0-74q,-2in 0 0 2in#3A335A;margin:0 170 0-170}&{margin:135 130;color:fff;-webkit-box-reflect:left -100%;*{rotate:15deg
---

La cible du 25 août montre neuf barres blanches sur un fond violet foncé. Trois barres horizontales sont empilées au centre. Trois barres inclinées de chaque côté s'écartent comme des ailes et sortent du canevas. Ilya Streltsyn donne les quatre mêmes ombres à html et à body. html fait le centre. body, déplacé vers la gauche et tourné de 15°, fait l'aile gauche. Une image miroir, posée sur html lui-même, fait l'aile droite.

Les **Couleurs pédagogiques** permettent de distinguer html, body et l'image miroir, et la **Vue large** montre jusqu'où vont les ombres violettes.

{% include animations/2025-08-25.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                 /* html et body */
  box-shadow:
    inset 0 2in,                    /* remplit la boîte en blanc */
    0 74q,                          /* une copie blanche en dessous */
    0 -74q,                         /* une copie blanche au-dessus */
    -2in 0 0 2in#3A335A;            /* le fond violet */
  margin: 0 170 0 -170              /* body : 170px vers la gauche */
}
& {                                 /* html */
  margin: 135 130;                  /* 140 × 30px, au centre */
  color: fff;                       /* le blanc des ombres */
  -webkit-box-reflect: left -100%;  /* une image miroir, sur la boîte elle-même */
  * {                               /* body */
    rotate: 15deg
```

## Comment ça marche

### 1. Deux boîtes de la même taille

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans head, qui n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur.

La règle `*` vise les deux. En dehors de toute autre règle, `&` vise html. Cette règle vient après et donne à html ses propres marges. Celles des côtés laissent 400 − 2 × 130 = 140px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 135 = 30px.

body garde les marges de `*` : 170px à droite, -170px à gauche. Elles se compensent : 140 − 170 + 170 = 140px. body a la taille de html, 170px plus à gauche. En mode quirks, il remplit aussi les 30px de html.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 130 à 270 | 135 à 165 | 140 × 30px |
| body, avant de tourner | -40 à 100 | 135 à 165 | 140 × 30px |

### 2. Trois ombres blanches, trois barres

Aucune boîte n'a de fond. Toute la peinture vient de `box-shadow`. Les trois premières ombres n'ont pas de couleur, elles prennent donc celle du texte : `color:fff`. Elle est donnée à html, et body en hérite.

- `inset 0 2in` est une ombre intérieure. Elle est décalée de 2 × 96 = 192px vers le bas, dans une boîte qui ne fait que 30px de haut. Elle remplit toute la boîte : c'est la barre du milieu.
- `0 74q` est une copie de la boîte, décalée vers le bas. 1q est un quart de millimètre, `74q` fait donc 69,92px.
- `0-74q` est la même copie, décalée vers le haut.

### 3. La quatrième ombre peint le fond

`-2in 0 0 2in#3A335A` n'a pas de flou, et une extension de 192px. L'ombre grandit de 192px de chaque côté, jusqu'à 140 + 2 × 192 = 524px de large et 30 + 2 × 192 = 414px de haut. Le décalage la pousse ensuite de 192px vers la gauche.

À droite, l'extension et le décalage se compensent. Pour html, le violet va de x = -254 à x = 270, et de y = -57 à y = 357. Il s'arrête exactement au bord droit de la boîte. Le reste de la page reste blanc, de x = 270 à x = 400.

Dans une liste d'ombres, la première est au-dessus. Le violet est en dernier, il passe donc sous les copies blanches.

### 4. body tourne, et ses ombres suivent

`rotate:15deg` est dans le `*` imbriqué. Celui-ci a besoin d'un parent, il laisse donc html de côté. body tourne autour de son centre, en (30 ; 150). Ses ombres tournent avec lui : la barre du haut part vers la droite, celle du bas vers la gauche. C'est l'aile gauche.

body est peint par-dessus html, et son violet aussi. Ce violet s'arrête au bord droit de body, tourné lui aussi de 15°. Ce bord passe juste à gauche des barres du centre : à la hauteur de la barre du haut, il est à x = 125, et la barre commence à x = 130. Rien n'est caché. Sans le décalage, le violet de body couvre les trois barres du centre.

### 5. Une image miroir sur la boîte elle-même

`-webkit-box-reflect:left` ajoute une image miroir de html, avec body et toutes les ombres, juste à gauche de la boîte. La deuxième valeur est l'écart entre les deux. `-100%` est la largeur de la boîte, avec un signe moins : l'image revient de 140px vers la droite et tombe sur html.

Tout est maintenant en miroir autour du centre de html, à x = 200, le milieu du canevas. L'image de html tombe sur html. L'image de body est de l'autre côté : c'est l'aile droite.

### 6. L'original est au-dessus

Pour savoir ce qui est peint en dernier, j'ai mis une bande rouge à gauche dans la boîte de html. Elle se voit à gauche, et pas à droite. html et body sont donc peints par-dessus l'image miroir.

De bas en haut, il y a la page blanche, l'image miroir, html, puis body. L'image miroir ne se voit que là où html et body ne peignent rien, à partir de x = 270. C'est la partie qui était encore blanche. Le miroir apporte le violet et l'aile droite en même temps.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barre du haut | 130 à 270 | 65 à 95 |
| barre du milieu | 130 à 270 | 135 à 165 |
| barre du bas | 130 à 270 | 205 à 235 |

Les barres inclinées font aussi 30px d'épaisseur, à 70px les unes des autres, à 15°. Les trois de gauche s'arrêtent à x = 119, x = 101 et x = 83.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le miroir dessine l'aile droite et son fond pour 31 caractères. Sans lui (124 caractères), tout reste blanc à partir de x = 270, et 30 287 pixels changent.
- Le `-100%` pose l'image sur la boîte. Avec `left` seul (149 caractères), l'aile droite est 140px trop à gauche, en partie cachée par html, et 12 128 pixels changent. Avec `-140px`, la même image prend 156 caractères.
- `left` prend un caractère de moins que `right`. L'image est sur la boîte dans les deux cas : avec `right -100%`, la même image prend 156 caractères.
- Le décalage de l'ombre violette est nécessaire. Avec `0 0 0 2in` (152 caractères), le violet de body cache les barres du centre, le violet de html cache l'image miroir, et 23 122 pixels changent.
- `2in` doit être assez grand. Avec `1in` dans l'ombre violette (155 caractères aussi), des bandes blanches apparaissent en haut et en bas, et 30 361 pixels changent.
- L'ombre violette doit être la dernière. Placée en premier (155 caractères aussi), elle couvre les six copies, et 21 316 pixels changent.
- Le blanc est écrit une seule fois. Avec `#fff` dans les trois ombres et sans `color`, la même image prend 157 caractères.
- L'ombre intérieure est une façon courte de remplir la boîte. Avec `background:#fff` sur `*` à sa place (159 caractères), le côté droit du canevas devient blanc, et 30 509 pixels changent.
- Les marges de body le déplacent sans changer sa largeur. Sans le 170 de droite, avec `0 0 0-170` (153 caractères), body fait 310px de large, et 50 846 pixels changent. Avec `margin:0` et `translate:-170px` à côté de la rotation, la même image prend 162 caractères.
- La rotation ne concerne que body. Placée sur html, sans la règle imbriquée (153 caractères), elle fait tourner toute l'image, et 44 433 pixels changent.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 157 caractères.
- `74q` prend un caractère de moins que `70px`. Les deux valeurs ne sont pas égales : avec `70px` (157 caractères), 1 025 pixels changent, sur les bords des copies. `2in` prend deux caractères de moins que `192px` : avec `192px`, la même image prend 161 caractères.
- Le mode quirks lit en pixels les marges sans unité, et accepte `color` sans `#`. Avec `px`, la même image prend 163 caractères. Avec `#fff`, elle en prend 156.
- Pas d'espace avant un signe moins qui suit un nombre, ni avant le `#` du violet. Avec les trois espaces, la même image prend 158 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 165 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 449 pixels diffèrent de la cible :

- 560 sont sur quatre lignes des barres du centre, à y = 65, 95, 204 et 234. Ils viennent des 0,08px entre `74q` et 70px : avec `70px`, ces quatre lignes sont identiques ;
- 1 462 sont le long des bords des barres inclinées. Sur la cible, ces barres sont 0,2 à 0,3px plus haut que leur position calculée ;
- les 427 autres diffèrent d'un seul niveau de couleur, sur 255.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 52 081 pixels changent. Ajouter `px` et `#` ne suffit pas : html ne remplit plus la hauteur, sa boîte fait 0px de haut, et tout le canevas est violet. 32 544 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
