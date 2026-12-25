---
title: "Un peu trop large pour tenir deux fois : deux pentagones en 128 caractères"
ref: 2025-04-06
permalink: /fr/2025/04/06/un-peu-trop-large-pour-tenir-deux-fois/
description: "Comment un seul dégradé conique sur html et body, dans une tuile qui ne tient qu'une fois, dessine les deux pentagones de la cible CSS Battle du 6 avril 2025."
target: /assets/targets/2025-04-06.png
target_url: https://cssbattle.dev/play/REquL3hKgzDAib5fOsL2
colors: ["#2a2753", "#c3c441", "#e25c57"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 128
score: 718.1
match: 100
code: |
  <style>*{background:0 0/50.1%130%conic-gradient(from 48deg,#2A2753 73.3%,var(--a,#C3C441)0)space;*{scale:-1;margin:0;--a:#E25C57
---

La cible du 6 avril montre deux pentagones sur un fond bleu nuit. Le vert-jaune remplit le haut à gauche et pointe vers le bas. Le corail remplit le bas à droite et pointe vers le haut : c'est la même forme, tournée d'un demi-tour. James Whitehead peint un seul dégradé conique sur html et sur body. Sa tuile est un tout petit peu plus large que la moitié du canevas, il n'y a donc de la place que pour une. body est ensuite retourné, et sa couleur vient d'une variable.

Les **Couleurs pédagogiques** permettent de distinguer les deux fonds bleu nuit, et la **Vue large** montre la tuile entière, plus haute que le canevas.

{% include animations/2025-04-06.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                         /* html, puis body */
  background:
    0 0 / 50.1% 130%        /* en haut à gauche, une tuile de 200,4 × 390px */
    conic-gradient(
      from 48deg,           /* le tour commence à 48° */
      #2A2753 73.3%,        /* bleu nuit, jusqu'à 311,88° */
      var(--a, #C3C441) 0   /* le reste : vert-jaune, ou --a */
    )
    space;                  /* que des tuiles entières : une seule tient */
  * {                       /* body */
    scale: -1;              /* un demi-tour */
    margin: 0;              /* tout le canevas */
    --a: #E25C57            /* corail */
```

## Comment ça marche

### 1. Un tour, deux couleurs

La tuile fait 50,1 % de 400px en largeur et 130 % de 300px en hauteur : 200,4 × 390px. Un dégradé conique tourne autour du centre de sa tuile. Ici, c'est le point (100,2 ; 195).

Le tour commence à 48°, comptés depuis le haut dans le sens des aiguilles d'une montre. Le bleu nuit en prend 73,3 % : 0,733 × 360 = 263,88°. Il s'arrête donc à 48 + 263,88 = 311,88°. L'autre couleur prend ce qui reste, jusqu'à 48° au tour suivant. Son `0` est avant 73,3 %, il compte donc comme 73,3 % : le bord est net.

Il reste une part ouverte vers le haut, avec 48,12° à gauche de la verticale et 48° à droite. Elle est presque symétrique.

### 2. Une part coupée en pentagone

La part est coupée par les bords haut, gauche et droit de la tuile. Cela fait cinq côtés : trois droits, et deux en biais qui se rejoignent au centre.

Les côtés en biais atteignent les bords de la tuile à ces hauteurs :

- à gauche, 195 − 100,2 ÷ tan 48,12° = 105,16 ;
- à droite, 195 − 100,2 ÷ tan 48° = 104,78.

La page n'a pas de doctype, elle est donc en mode quirks, où html et body remplissent la hauteur de la fenêtre : 300px. Les 90 derniers pixels de la tuile ne sont pas peints. Les 130 % servent à placer le centre, donc la pointe, à y = 195.

### 3. De la place pour une seule tuile

Par défaut, un fond se répète. Avec `space`, seules des tuiles entières sont répétées. Deux tuiles demanderaient 2 × 200,4 = 400,8px, et html fait 400px de large. La deuxième ne tient pas, à 0,8px près.

J'ai rendu html seul pour voir ce qu'il reste. La tuile reste là où `0 0` la place, en haut à gauche. La moitié droite, soit 60 000 pixels, est blanche : rien n'y est peint.

Avec 50 %, deux tuiles tiennent tout juste, et html seul montre deux pentagones côte à côte. Dans ce cas, la position ne compte plus : avec `9vw 0` à la place de `0 0`, l'image est la même. Avec 50,1 %, `9vw` déplace bien la tuile, de 36px.

En hauteur, la tuile dépasse la boîte, donc pas même une tuile entière ne tient. Dans mon Chrome, elle est quand même peinte une fois, depuis la position, et coupée en bas.

### 4. body, la même chose en corail

Toutes les boîtes correspondent au premier `*`. Le `*` imbriqué ne vise que ce qui est dans un autre élément : body, mais pas html. Il vise aussi head et style, mais ils ne sont pas affichés.

Dans `var(--a,#C3C441)`, le vert-jaune est une valeur de repli. Il sert sur html, où `--a` n'existe pas. Sur body, `--a` est le corail.

`margin:0` retire la marge de 8px de body. Sa boîte est alors la même que celle de html, 400 × 300px, et sa tuile aussi.

### 5. Retourné

`scale:-1` multiplie les deux directions par -1, depuis le centre de body, (200 ; 150). Cela donne la même image qu'un demi-tour. Chaque point (x ; y) passe en (400 − x ; 300 − y) :

- la pointe passe de (100,2 ; 195) à (299,8 ; 105) ;
- la tuile va de 199,6 à 400, sur la moitié droite.

La moitié vide de body est maintenant à gauche. Elle est transparente, et html se voit à travers. Chaque boîte peint la moitié que l'autre laisse vide, bleu nuit compris.

Les deux tuiles se chevauchent de 199,6 à 200,4. body est peint par-dessus html. À cinq fois la taille normale, je vois body commencer à 199,6, et html seul finir à 200,4. À la taille normale, le changement tombe exactement à x = 200, comme sur la cible.

### 6. Par rapport à la cible

J'ai ajusté une droite sur chaque côté en biais de la cible. Voici où passent ces droites, à côté des points calculés :

| | y calculé | y sur la cible |
| --- | --- | --- |
| vert-jaune, à x = 0 | 105,16 | 104,98 |
| vert-jaune, à x = 200 | 105,14 | 104,52 |
| vert-jaune, la pointe | 195 | 194,74 |
| corail, à x = 200 | 194,86 | 194,53 |
| corail, à x = 400 | 194,84 | 194,97 |
| corail, la pointe | 105 | 104,74 |

Les côtés droits sont au même endroit : les bords du canevas, et x = 200.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé est écrit pour deux boîtes. Avec un deuxième sur body, dans un `background-image`, la même image prend 175 caractères.
- `scale:-1` prend 5 caractères de moins que `rotate:180deg` ou `rotate:.5turn`. Avec l'un ou l'autre, la même image prend 133 caractères.
- Le `scale` doit être sur body seulement. Dans la première règle (128 caractères aussi), body tourne avec html, puis une fois de plus, et revient en haut à gauche. Il cache le vert-jaune, la moitié droite est blanche, et 90 016 pixels changent. Sans le `scale` (119 caractères), l'image est fausse de la même façon, au pixel près.
- Le `.1` de `50.1%` vaut ses deux caractères. Avec `50%` (126 caractères), deux tuiles tiennent. body couvre tout avec deux pentagones corail, et 55 558 pixels changent. `51%` (126 caractères) ne laisse de la place que pour une tuile, mais elle fait 204px de large, et 1 492 pixels changent.
- `space` prend 4 caractères de moins que `no-repeat`, qui donne la même image en 132 caractères. Sans mot-clé (123 caractères), la tuile se répète, et 55 721 pixels changent. `round` est aussi court que `space`, mais il redimensionne les tuiles pour que deux tiennent, et 58 901 pixels changent.
- `130%` met la pointe à y = 195. Sans cette valeur (124 caractères), la tuile a la hauteur de la boîte, son centre est à y = 150, et 18 000 pixels changent.
- Le deuxième `0` de la position est nécessaire aussi. Avec `0/50.1%130%` (126 caractères), la tuile est centrée en hauteur, son centre est aussi à y = 150, et les mêmes 18 000 pixels changent.
- `73.3%` prend un caractère de moins que `264deg`, qui est exactement symétrique autour de la verticale. Avec `264deg`, le code prend 129 caractères, et 40 pixels changent. Avec `73%` (126 caractères), 336 pixels changent.
- Le `0` après la variable remplace un deuxième `73.3%`. Avec `73.3%`, la même image prend 132 caractères. Sans rien (127 caractères), le bleu nuit se fond dans la couleur, et 59 946 pixels changent.
- `margin:0` est nécessaire. Sans cette marge (119 caractères), body fait 384 × 284px, un bord blanc apparaît sur la moitié droite, et 6 149 pixels changent.
- L'ordre du fond économise des espaces. Le `%` de la taille touche le dégradé, et `space` touche sa parenthèse fermante. Avec `space` avant le dégradé, ou tout au début, il faut un espace, et la même image prend 129 caractères. Le dégradé peut aussi venir en premier, avec `0 0/50.1%130%space` après lui : 128 caractères aussi.
- Les règles sont imbriquées. Avec `* *{` écrit après la première règle, la même image prend 130 caractères. Avec `body{`, elle en prend 131.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 138 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 306 pixels diffèrent de la cible. Ils sont tous sur les côtés en biais, à moins de 0,6px de la ligne. Les côtés droits sont identiques. Mon rendu n'a que trois couleurs, ses côtés en biais sont donc faits de petites marches. La cible a 25 couleurs, avec des teintes intermédiaires sur ces côtés.

La page ne doit pas avoir de doctype. Avec un doctype, html et body n'ont pas de hauteur, 130 % de rien ne font rien, et tout le canevas est blanc. Avec `height:100%` en plus dans la première règle, l'image est la même que sans doctype. Le juge de CSS Battle donne 100 % au code officiel.
