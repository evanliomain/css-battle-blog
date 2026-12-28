---
title: "La largeur règle le pas : une colonne festonnée en 82 caractères"
ref: 2024-11-11
permalink: /fr/2024/11/11/la-largeur-regle-le-pas/
description: "Comment une demi-ellipse, rétrécie à la bonne largeur puis répétée par border-image, dessine la colonne festonnée de la cible CSS Battle du 11 novembre 2024."
target: /assets/targets/2024-11-11.png
target_url: https://cssbattle.dev/play/uW5AdLWTjGniqNWjsfOP
colors: ["#ffffff", "#328fc1"]
player: selenit
chars: 82
score: 783.08
match: 100
code: |
  <style>&{border-image:radial-gradient(7%8%,#fff 104%,#328FC1)42.15%198/0 42%repeat
---

La cible du 11 novembre montre une colonne blanche sur un fond bleu, du bord du haut au bord du bas. Ses deux côtés sont festonnés : une bosse arrondie tous les 40px. Ilya Streltsyn la dessine avec un seul `border-image` sur html, et une seule ellipse blanche. Chaque côté du cadre reçoit la moitié de l'ellipse, et la répète sur toute la hauteur. Les 40px ne sont pas dans le code. Ils viennent de la largeur des côtés : le morceau rétrécit pour y tenir, et sa hauteur suit.

Les **Couleurs pédagogiques** permettent de distinguer les deux côtés du milieu, où rien n'est peint.

{% include animations/2024-11-11.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                      /* html, 400 × 300px, sans bordure */
  border-image:
    radial-gradient(
      7% 8%,             /* les deux rayons : 28 et 24px */
      #fff 104%,         /* blanc, jusqu'à 29,1 et 25px */
      #328FC1            /* bleu juste après */
    )
    42.15% 198 /         /* découpe : 126,45px en haut et en bas, 198px sur les côtés */
    0 42%                /* épaisseurs : 0 en haut et en bas, 168px sur les côtés */
    repeat               /* garde les proportions, et répète */
```

## Comment ça marche

### 1. Une boîte sans bordure

En dehors de toute autre règle, `&` vise html. La page n'a pas de doctype, elle est donc en mode quirks, où html remplit la fenêtre : 400 × 300px. body est à l'intérieur, mais rien n'est peint dessus : avec `body{display:none}`, l'image est la même.

html n'a pas de bordure : dans mon Chrome, son style de bordure est `none` et son épaisseur est de 0. L'image de bordure est peinte quand même, car le code lui donne ses propres épaisseurs, après le `/`.

### 2. Une ellipse au centre

Le dégradé a la taille de html. `7%8%` donne les deux rayons d'une ellipse : 7 % de 400 font 28px, et 8 % de 300 font 24px. Le blanc va un peu plus loin, jusqu'à `104%` : 29,12px en largeur et 24,96px en hauteur.

Le bleu n'a pas de position, il serait donc à 100 %. C'est avant 104 %, le navigateur le déplace donc à 104 % aussi. Les deux couleurs se rencontrent au même endroit, et le bord est net.

L'image est une ellipse blanche de 58,2 × 49,9px, centrée en (200 ; 150), sur du bleu uni.

### 3. Une bande de 47,1px de haut

`42.15%198` dit où l'image est coupée :

- `42.15%` depuis le haut et depuis le bas : 126,45px chacun. Entre les deux, il reste 300 − 2 × 126,45 = 47,1px. L'ellipse fait 49,9px de haut, la bande lui coupe donc le haut et le bas, de 1,4px chacun ;
- `198` depuis la gauche et depuis la droite, en pixels. Chaque côté s'arrête 2px avant le centre de l'ellipse. Il en contient presque la moitié.

Chaque côté a donc un morceau de 198 × 47,1px : du bleu, avec une demi-ellipse au bout, vers l'intérieur.

### 4. La largeur règle la hauteur

`0 42%` donne les épaisseurs de la bordure : 0 en haut et en bas, 42 % de 400 = 168px sur les côtés. Avec 0 en haut et en bas, il n'y a pas de coins. Les deux côtés prennent toute la hauteur, 300px.

Le morceau fait 198px de large, et il doit tenir dans 168px. Avec `repeat`, il garde ses proportions, tout rétrécit donc de 168 ÷ 198 = 0,848 :

| | dans l'image | sur le canevas |
| --- | --- | --- |
| largeur du morceau | 198px | 168px |
| hauteur du morceau | 47,1px | 39,96px |
| rayons de l'ellipse | 29,12 × 24,96px | 24,7 × 21,2px |
| bout de l'ellipse, depuis le bord | 170,88px | 145px |

Le morceau fait maintenant 40px de haut, à 0,04px près. C'est le pas des bosses.

Pour le vérifier, je n'ai changé que la largeur des côtés, et j'ai mesuré la distance entre deux creux :

| largeur | sur le canevas | pas calculé | mesuré dans mon rendu |
| --- | --- | --- | --- |
| `41%` | 164px | 39,01px | 39px |
| `42%` | 168px | 39,96px | 40px |
| `43%` | 172px | 40,92px | 40,9px |

### 5. Sept copies et deux bouts

`repeat` place une copie au milieu du côté, de y = 130 à y = 170. Les autres suivent, vers le haut et vers le bas. 300 ÷ 39,96 = 7,5 : il y a sept copies entières, et il reste 10px à chaque bout. Là, la copie est coupée par le bord du canevas.

Deux voisines se rejoignent là où l'ellipse est coupée. C'est le creux entre deux bosses : le blanc y est le plus étroit, mais le bleu n'atteint pas le milieu.

Les 0,04px qui manquent ne se voient pas. Dans un rendu huit fois plus grand, je trouve les creux à y = 10, 50, 90 et 130, puis 170, 210, 250 et 290, à 0,125px près.

### 6. Un milieu qui n'est pas peint

168px de chaque côté laissent 400 − 2 × 168 = 64px. Cette place revient au morceau du milieu, qui n'est peint qu'avec le mot `fill`. Avec un fond rouge sur html, 19 200 pixels deviennent rouges : un rectangle de 64 × 300px, de x = 168 à x = 232.

La colonne est donc faite de deux blancs. Les bosses sont le blanc du dégradé, et le milieu est le blanc de la page. Le code n'a pas de `background`.

### 7. Face à la cible

J'ai mesuré le bord gauche du blanc, rangée par rangée, autour de la bosse du milieu. Les nombres sont des moyennes sur une rangée de 1px de haut :

| rangée | cible | rendu huit fois plus grand |
| --- | --- | --- |
| y = 149, la plus large | 145 | 145 |
| y = 144 | 145,4 | 145,8 |
| y = 139 | 147,6 | 148,3 |
| y = 134 | 151,9 | 152,9 |
| y = 131 | 156,5 | 157,7 |
| y = 129, la plus étroite sur la cible | 161,8 | 160 |

Les deux courbes ne sont pas tout à fait les mêmes, mais elles restent proches. Dans les deux cas, les bosses vont de x = 145 à x = 255.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `repeat` coûte 6 caractères et fait toutes les bosses. Sans lui (76 caractères), la bande est étirée sur les 300px : la colonne devient un seul long tonneau, et 3 032 pixels changent.
- `round` (81 caractères) ajuste la hauteur pour faire tenir des copies entières. Il y en a huit, de 37,5px de haut, et 4 412 pixels changent. `space` (81 caractères) garde sept copies entières et laisse des lignes blanches entre elles : 11 346 pixels changent.
- La largeur des côtés change le pas. Avec `41%` à la place de `42%`, même longueur, 2 632 pixels changent. Avec `43%`, 2 648.
- Les décimales de `42.15%` amènent le pas à 40px. Avec `42%` (79 caractères), la bande fait 48px de haut, le pas passe à 40,7px, et les bosses se décalent peu à peu : 1 384 pixels changent.
- Le `%` garde ces décimales. `126.45` à la place de `42.15%` (83 caractères, avec l'espace qu'il lui faut) donne la même image que `42%` : mon Chrome lit 126.
- `198` place le bord des bosses. Avec `200` (82 caractères aussi), le morceau s'arrêterait juste au centre de l'ellipse. Mais il rétrécit davantage : les bosses commencent à x = 143,5, leur pas est de 39,6px, et 1 424 pixels changent.
- Sans `198` (79 caractères), les côtés sont coupés à 42,15 % de la largeur aussi, soit 168,6px. Ils s'arrêtent avant l'ellipse, et la colonne a des bords droits : 11 156 pixels changent.
- `104%` agrandit l'ellipse sans décimale dans ses rayons. Avec `100%` (82 caractères aussi), la colonne est plus étroite de 2px, et 1 260 pixels changent. Sans rien (77 caractères), le blanc se fond dans le bleu, et 11 156 pixels changent.
- `7%8%` se passe d'espace, grâce au `%`. Avec `28px 24px`, la même image prend 87 caractères. Avec `29.12px 24.96px` et `100%`, elle en prend 93.
- Le `0` des épaisseurs coûte 2 caractères. Sans lui (80 caractères), le haut et le bas font 126px de haut. Il ne reste que 48px aux côtés, la colonne est réduite à son centre, et 25 456 pixels changent.
- Les épaisseurs sont nécessaires. Avec `42.15%198 repeat` (77 caractères), rien n'est peint : la page est blanche, et 90 112 pixels changent.
- `42%` est plus court que `168px`, qui demande aussi un espace avant `repeat` : la même image prend 85 caractères.
- La dernière couleur se passe de position. Avec `#328FC1 0`, la même image prend 84 caractères.
- Il n'est pas utile de peindre le milieu. Avec `fill`, la même image prend 87 caractères.
- `&` prend trois caractères de moins que `html`, qui donne la même image en 85. `*` est aussi court que `&`, mais body reçoit l'image aussi, sur une boîte plus petite, et 3 480 pixels changent.
- Il ne faut pas d'espace après un `%` ni après la `)`. Avec ces quatre espaces, la même image prend 86 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 91 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 836 pixels diffèrent de la cible. Ils sont tous sur les bords des bosses : chacun touche le bord du blanc de la cible. Le reste est identique.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 8px de haut, et 87 744 pixels changent. Avec en plus `height:300px` sur html, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
