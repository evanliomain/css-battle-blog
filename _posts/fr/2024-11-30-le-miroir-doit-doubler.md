---
title: "Le miroir doit doubler : un V barré en 183 caractères"
ref: 2024-11-30
permalink: /fr/2024/11/30/le-miroir-doit-doubler/
description: "Comment trois boîtes imbriquées partagent les deux mêmes bordures et la même inclinaison pour dessiner le V barré de la cible CSS Battle du 30 novembre 2024."
target: /assets/targets/2024-11-30.png
target_url: https://cssbattle.dev/play/URYVfCYRUiY8WCqdtZt3
colors: ["#f5ebd3", "#8f3f4a", "#d96c7b"]
player: h_blierzt
chars: 183
score: 669.92
match: 100
code: |
  <p><stylE>*{*{*{scale:9e6.35;margin:-75 0}background:#C923;scale:-2 1;margin:-65 70.9-65-50;color:8F3F4A}border-block:solid 69q;color:D96C7B;margin:80 149 80 209;transform:skew(-20deg
---

La cible du 30 novembre montre un grand V sur un fond crème. Son bras gauche est bordeaux, son bras droit est rose, et une barre bordeaux traverse tout le canevas. H_Bliertz donne les deux mêmes bordures et la même inclinaison à html, à body et à un p vide. html est le bras rose. body est le bras bordeaux : un `scale` de -2 le fait pencher exactement dans l'autre sens. p est la barre, étirée des millions de fois.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2024-11-30.html lang=page.lang %}

## Le code, aéré

```css
<p>                               /* body > p, vide : la barre */
<stylE>
* {                               /* html, body et p */
  * {                             /* body et p */
    * {                           /* seulement p */
      scale: 9e6 .35;             /* 9 000 000 en largeur, 0,35 en hauteur */
      margin: -75 0               /* 130px de haut, de y = 70 à y = 200 */
    }
    background: #C923;            /* transparent, va à tout le canevas */
    scale: -2 1;                  /* body : deux fois plus large, et retourné */
    margin: -65 70.9 -65 -50;     /* body : 21,1 × 140px */
    color: 8F3F4A                 /* bordures bordeaux */
  }
  border-block: solid 69q;        /* en haut et en bas, 65px chacune */
  color: D96C7B;                  /* html : bordures roses */
  margin: 80 149 80 209;          /* html : 42 × 140px */
  transform: skew(-20deg          /* les trois boîtes penchent */
```

Le E majuscule de `<stylE>` ne change rien : le nom d'une balise s'écrit aussi bien en majuscules qu'en minuscules.

## Comment ça marche

### 1. Les règles imbriquées doivent gagner

Le navigateur ajoute html, head et body. La balise `<stylE>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

Le premier `*` vise les trois boîtes, le deuxième vise body et p, et le troisième vise seulement p. Les trois règles ont le même poids. Quand deux d'entre elles règlent la même chose, c'est donc l'ordre qui décide.

Ici, les déclarations partagées sont écrites après les règles imbriquées. Jusqu'à Chrome 129, le navigateur les remontait avant les règles imbriquées, et celles-ci gagnaient. [Depuis Chrome 130](https://web.dev/blog/css-nesting-cssnesteddeclarations), elles restent à leur place, et ce sont elles qui gagnent. La cible n'apparaît qu'avec la première lecture, c'est donc celle que j'explique ici.

### 2. Deux bordures et un vide

La page n'a pas de doctype, elle est donc en mode quirks : une marge sans unité est en pixels, et html et body remplissent la hauteur qu'on leur laisse.

html fait 400 − 209 − 149 = 42px de large, et 300 − 80 − 80 = 140px de haut. `border-block` dessine seulement la bordure du haut et celle du bas. `69q` font 65,2px, et mon Chrome peint 65px. Il reste 140 − 2 × 65 = 10px entre les deux : c'est le vide étroit de la cible, de y = 145 à y = 155.

La bordure n'a pas de couleur à elle, elle prend donc celle de `color` : rose sur html, bordeaux sur body et p.

Voici les trois boîtes, avant toute transformation :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 209 à 251 | 80 à 220 | 42 × 140px |
| body | 159 à 180,1 | 80 à 220 | 21,1 × 140px |
| p | 159 à 180,1 | 70 à 200 | 21,1 × 130px |

body commence 50px à gauche de html, et ses marges de -65px le placent à la même hauteur. Les deux vides sont alignés.

### 3. html penche

`skew(-20deg)` fait glisser chaque ligne sur le côté, autour du centre de la boîte. La tangente de 20° vaut 0,364 : pour chaque pixel plus bas, la ligne part de 0,364px vers la gauche. html est le bras droit du V.

### 4. body penche dans l'autre sens

Les trois boîtes ont le même `skew`, et une transformation s'applique aussi à ce qui est dans la boîte. body penche donc avec html, puis penche encore de son côté. Sans son `scale`, il pencherait deux fois plus que html, dans le même sens.

`scale` s'ajoute par-dessus le `skew` de la même boîte. Il retourne le glissement de body, mais pas celui de html. Pour chaque pixel plus bas :

| `scale` de body | son glissement | celui de html | total |
| --- | --- | --- | --- |
| `1 1` | -0,364 | -0,364 | -0,728 |
| `-1 1` | 0,364 | -0,364 | 0 |
| `-2 1` | 0,728 | -0,364 | 0,364 |

Avec -1, un simple miroir, body est droit. Il faut -2 pour obtenir l'exact opposé de html. J'ai vérifié les trois cas par un rendu.

Le -2 double aussi la largeur. C'est pour cela que body ne fait que 42 − 70,9 + 50 = 21,1px de large : une fois doublé, il fait 42,2px, presque comme html.

body est peint par-dessus html. En bas du V, le bras bordeaux passe sur le bras rose.

### 5. Une tranche de p

p est vide, ses deux bordures se touchent donc : c'est un bloc bordeaux de 130px. `9e6.35` contient deux nombres. L'exposant de `9e6` ne peut pas avoir de décimales, le point commence donc un second nombre, `.35`. Dans mon Chrome, la valeur calculée est `9e+06 0.35`.

En hauteur, p se réduit à 130 × 0,35 = 45,5px, autour de y = 135. Mais la barre de la cible ne fait que 20px de haut. C'est l'inclinaison qui fait la différence.

En largeur, p est étiré 9 000 000 de fois, et encore deux fois par body. Les 400px du canevas en montrent moins d'un dix-millième de pixel : une ligne verticale qui passe par son centre. Comme p penche, cette ligne ne reste dans p qu'un moment. Elle entre par un côté et sort par l'autre, 21,1 / 0,364 = 58px plus bas. Et 58 × 0,35 = 20,3px.

La barre va donc de y = 124,9 à y = 145,1, et ses bords sont horizontaux. Elle couvre le bas des deux morceaux du haut du V, et s'arrête là où le vide commence. Si p ne penche pas, la barre va de y = 112 à y = 158.

### 6. Un crème transparent

`#C923` est le jaune `#cc9922` à 20 %. html n'a pas de fond, celui de body va donc à tout le canevas. Sur le blanc de la page, il donne `#f5ebd3`. Celui de p est sous ses bordures.

### 7. Sur la cible

| | x en haut | x en bas | y |
| --- | --- | --- | --- |
| bras bordeaux | 123,1 à 165,6 | 174,0 à 216,6 | 80 à 220 |
| bras rose | 233,9 à 276,4 | jusqu'à 225,5 | 80 à 220 |
| barre | 0 à 400 | 0 à 400 | 125 à 145 |
| vide | | | 145 à 155 |

J'ai mesuré les bords penchés à partir de leurs pixels mélangés. Ils se décalent tous de 0,364px pour chaque pixel plus bas, la tangente de 20°.

## Notes de golf

Mon Chrome n'affiche pas le code officiel comme la cible (voir à la fin). Je compare donc avec une version réparée : les règles imbriquées sont à la fin, et p est peint avec un fond à la place de ses deux bordures. Les boîtes sont les mêmes. Chaque variante est réparée de la même façon, et sa longueur est celle qu'elle a dans l'ordre du code officiel. « La même image » veut dire qu'aucun pixel ne change.

- `transform`, `border-block` et `color` sont partagés par trois boîtes. Avec les trois règles écrites l'une après l'autre, `*{`, `* *{` et `* * *{`, la même image prend 190 caractères.
- Les règles imbriquées viennent en premier, `skew(` peut donc rester ouvert à la toute fin. Avec les règles imbriquées en dernier, la même image prend 184 caractères.
- Avec `scale:-1 1` (183 caractères aussi), body est droit et deux fois moins large, et 3 784 pixels changent. Sans le `scale` de body (172 caractères), il penche du même côté que html, mais plus fort, et 6 789 pixels changent.
- Le `1` de `-2 1` est nécessaire. Avec `scale:-2` (181 caractères), body double aussi en hauteur et se retrouve à l'envers, et 33 784 pixels changent.
- Sans le `skew` (161 caractères), les deux bras sont droits et la barre fait 45px de haut. 15 414 pixels changent.
- `9e6.35` n'a pas besoin d'espace. Avec un espace, la même image prend 184 caractères. `9e3.35` donne la même image en 183 caractères. Avec `9e2.35`, la barre est un peu inclinée, et 730 pixels changent.
- Sans le `scale` de p (170 caractères), p prend le `-2 1` de body. C'est un large bloc penché en travers du V, et 14 932 pixels changent.
- Sans la marge de p (170 caractères), p prend les marges de body et ne fait que 0,2px de large. La barre ne fait qu'un pixel de haut, et 7 583 pixels changent.
- `<p>` apporte toute la barre pour 3 caractères. Sans lui (180 caractères), 7 527 pixels changent.
- Les couleurs sont dans `color`, où le mode quirks accepte une couleur hexadécimale sans son `#`. Avec les deux `#`, la même image prend 185 caractères. Avec le rose dans la bordure, `solid 69q#D96C7B`, et `border-color:8F3F4A` pour body et p, elle en prend 184.
- `#C923` prend deux caractères de moins que `#F3EAD2`, le crème exact de la cible. Avec ce dernier (185 caractères), le canevas change de 2 niveaux sur 255 au plus.
- `69q` prend un caractère de moins que `65px`, pour la même image. Avec `68q`, les bordures font 64px, et 2 488 pixels changent. Avec `70q`, elles font 66px, et 2 514 pixels changent.
- `70.9-65-50` n'a pas besoin d'espace : un signe moins commence un nouveau nombre. Avec les deux espaces, la même image prend 185 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 203 caractères : neuf unités, et les deux espaces redeviennent nécessaires.
- `skew` avec une seule valeur fait seulement glisser les lignes sur le côté, comme `skewX`. Avec `skewX`, la même image prend 184 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 193 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel ne dessine qu'un morceau rose, à droite. 18 614 pixels diffèrent de la cible de plus de 2 niveaux. Il y a deux raisons.

La première est l'ordre des règles. Le dernier `margin` gagne pour les trois boîtes, et le rose aussi. html fait alors 710px de haut, et seule sa bordure du haut est visible. Avec les règles imbriquées à la fin, le V revient, avec ses deux couleurs.

La seconde est la barre. Mon Chrome ne peint pas les bordures de p à cette échelle, et je ne sais pas pourquoi. Il ne reste que son fond transparent, une bande crème un peu plus foncée, et 8 854 pixels diffèrent encore. Avec `200 .35` à la place de `9e6.35`, dans un Chrome tout juste ouvert, la barre bordeaux revient, inclinée d'un pixel.

Dans la version réparée, 454 pixels diffèrent de plus de 2 niveaux. Ils sont tous à moins de 1px des bords penchés. Le crème est `#f5ebd3`, et `#f3ead2` sur la cible.

p rend la page large de millions de pixels : mon Chrome lui donne une largeur de défilement de 33 554 432px. Mes rendus cachent les barres de défilement. Si la vôtre prend 15px en hauteur, html ne fait plus que 130px de haut, et le vide se referme.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et les couleurs sans `#` sont ignorées, et 101 571 pixels changent dans la version réparée. Avec `px` et les deux `#`, le vide manque encore, et 2 513 pixels changent. Il faut aussi une hauteur de 10px sur html et body pour retrouver la même image. Le juge de CSS Battle donne 100 % au code officiel.
