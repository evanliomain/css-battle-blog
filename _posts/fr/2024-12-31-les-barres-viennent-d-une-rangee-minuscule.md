---
title: "Les barres viennent d'une rangée de 0,16px : deux barres suspendues en 84 caractères"
ref: 2024-12-31
permalink: /fr/2024/12/31/les-barres-viennent-d-une-rangee-minuscule/
description: "Comment une ellipse resserrée deux fois par border-image, et une rangée de 0,16px étirée sur 250px, dessinent les deux barres suspendues de la cible CSS Battle du 31 décembre 2024."
target: /assets/targets/2024-12-31.png
target_url: https://cssbattle.dev/play/VTah1lccNS8b4Evv0KFJ
colors: ["#fade8b", "#328fc1"]
player: zpiboo
chars: 84
score: 779.62
match: 100
code: |
  <style>&{border-image:radial-gradient(6%5%,#FADE8B,50vh,#328FC1)200 500/0 93%70%/53q
---

La cible du 31 décembre montre deux larges barres jaune pâle sur un fond bleu. Elles descendent du bord haut, l'une contre le côté gauche, l'autre contre le côté droit, et chacune se termine par un demi-disque. Zpiboo dessine tout avec un seul `border-image` sur html. La moitié basse d'une ellipse est peinte deux fois, et donne les demi-disques. Les barres droites viennent d'une rangée de 0,16px de haut, restée entre deux découpes et étirée sur 250px.

Les **Couleurs pédagogiques** permettent de distinguer la moitié basse et cette rangée, et la **Vue large** montre l'image qui dépasse du canevas.

{% include animations/2024-12-31.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                      /* html, 400 × 300px, sans bordure */
  border-image:
    radial-gradient(
      6% 5%,             /* une petite ellipse : rayons de 30 et 20px */
      #FADE8B,           /* jaune depuis le centre… */
      50vh,              /* …jusqu'à 150px */
      #328FC1            /* bleu juste après */
    )
    200 500 /            /* découpes : 200px en haut et en bas, toute la largeur sur les côtés */
    0 93% 70% /          /* épaisseurs : rien en haut, trop sur les côtés */
    53q                  /* l'image dépasse de html de 50,08px */
```

## Comment ça marche

### 1. Un cadre plus grand que html

En dehors de toute autre règle, `&` vise html. La page n'a pas de doctype, elle est donc en mode quirks, où html remplit le canevas : 400 × 300px. body est à l'intérieur, mais rien n'est peint dessus : avec `body{display:none}`, l'image est la même.

html n'a pas de bordure : dans mon Chrome, son style de bordure est `none` et son épaisseur est 0. L'image de bordure est peinte quand même, car le code lui donne ses propres épaisseurs.

`53q` est le débord. Un `q` est un quart de millimètre, 53q font donc 50,08px. La zone de l'image grandit d'autant de chaque côté : 500,16 × 400,16px, de x = -50 à 450 et de y = -50 à 350. La page ne défile pas pour autant.

### 2. Une petite ellipse, repoussée vers l'extérieur

Le dégradé a la taille de cette zone. `6%5%` donne les deux rayons d'une ellipse : 6 % de 500,16 font 30px, et 5 % de 400,16 font 20px.

`50vh` est seul entre les deux couleurs. Une longueur sans couleur indique où le mélange est à mi-chemin. Ici, elle fait 150px, bien au-delà de l'ellipse. Le bleu n'a pas de position, il serait donc au bout de l'ellipse, à 30px. Mais il ne peut pas venir avant `50vh` : le navigateur le déplace aussi à 150px. Il ne reste aucune place pour un mélange. C'est jaune jusqu'à 150px, puis bleu.

Ces 150px se comptent en largeur. L'ellipse garde ses proportions, 3 pour 2, cela fait donc 100px en hauteur. La forme jaune fait 300 × 200px, au milieu de l'image.

### 3. Deux découpes de 200px

`200 500` dit où l'image est coupée, en pixels : à 200px du haut et du bas, à 500px de la gauche et de la droite.

- En hauteur, 2 × 200 = 400px, et l'image fait 400,16px de haut. Il reste une rangée de 0,16px entre les deux découpes, en plein centre de l'ellipse.
- En largeur, 500px, c'est toute l'image, à 0,16px près. Chaque morceau de gauche contient donc toute la largeur, et chaque morceau de droite aussi.

### 4. Des épaisseurs qui ne tiennent pas

`0 93%70%` donne les épaisseurs de la bordure : 0 en haut, 93 % sur les deux côtés, 70 % en bas. Avec 0 en haut, la moitié haute de l'image n'est pas peinte.

Deux fois 93 %, c'est bien trop large. Dans ce cas, le navigateur réduit toutes les épaisseurs du même facteur : 100 / 186 = 0,54.

| | écrit | en px | réduit |
| --- | --- | --- | --- |
| chaque côté | 93 % de 500,16px | 465,1px | 250,1px |
| bas | 70 % de 400,16px | 280,1px | 150,6px |

Les deux côtés se partagent la largeur à égalité. Ils se rejoignent à x = 200, et il ne reste rien entre eux. Le bas finit à y = 350. Dans mon Chrome, il est peint à partir de y = 200, sur 150px de haut.

### 5. L'ellipse devient un cercle, deux fois

Chaque coin du bas montre la moitié basse de l'image, 500 × 200px, dans une place de 250 × 150px :

- en largeur, elle est resserrée de moitié : 150 × 0,5 = 75px ;
- en hauteur, aux trois quarts : 100 × 0,75 = 75px.

Les deux rayons sont maintenant égaux. La demi-ellipse est devenue un demi-disque, et il y en a un dans chaque coin. Leurs centres sont au milieu des morceaux, à x = 75 et x = 325, sur la ligne y = 200.

### 6. Une rangée de 0,16px fait les barres

Au-dessus des coins, il reste un morceau de chaque côté. Il va de y = -50 à y = 200, et son image est la rangée entre les deux découpes : 0,16px étirés sur 250px, environ 1 600 fois.

La rangée traverse l'ellipse à son endroit le plus large : du bleu, 300px de jaune, du bleu. Resserré de moitié en largeur, le jaune fait 150px, autant que le demi-disque en dessous. C'est la barre.

Avec `50px` à la place de `53q`, l'image fait 400px de haut. Les deux découpes la prennent en entier, et il ne reste pas de rangée. Mon Chrome ne peint rien au-dessus de y = 200 : la page y reste blanche, et on ne voit que les demi-disques.

### 7. Face à la cible

| | x | y |
| --- | --- | --- |
| barres droites | 0 à 150, 250 à 400 | 0 à 200 |
| demi-disques, rayon de 75px | 0 à 150, 250 à 400 | 200 à 275 |

Les quatre morceaux couvrent tout le canevas. Le bleu est la fin du dégradé : il n'y a pas de `background`.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Ce qui compte dans `53q`, ce sont ses 0,08px en trop. Avec `52q` (84 caractères aussi), l'image fait moins de 400px de haut : les barres disparaissent, et 80 134 pixels changent. `50px` (85 caractères) a le même effet, avec 80 036 pixels. `50.08px` donne la même image en 88 caractères.
- La découpe doit faire un peu moins de la moitié. Avec `201 500` (84 caractères aussi), il ne reste pas de rangée, et 80 128 pixels changent. Avec `50%500` (83 caractères), c'est exactement la moitié, et 80 016 pixels changent.
- C'est le `500` qui met toute l'ellipse dans chaque coin. Avec `200` seul (80 caractères), les morceaux des côtés ne contiennent que 200px de l'image, et 69 708 pixels changent.
- Les épaisseurs ne tiennent pas, et cela fait gagner des caractères. Les côtés finissent à 50 %, et le bas à 37,6 %. Écrit directement, `50%37.5%` donne la même image en 86 caractères. `250px 150px` la donne en 89.
- D'autres paires marchent, car seule la proportion compte : `92%69%` donne la même image en 84 caractères.
- Le `0` du haut coûte 2 caractères. Sans lui (82 caractères), la moitié haute de l'image est peinte aussi, et 76 116 pixels changent.
- `6%5%` se passe d'espace, grâce au `%`. Avec `30px 20px`, le code prend 89 caractères, et 2 pixels changent.
- La taille fixe les proportions de l'ellipse. Sans `6%5%,` (79 caractères), l'ellipse est bien plus grande, `50vh` tombe à l'intérieur, et le jaune se fond dans le bleu sur tout le canevas : les 120 000 pixels changent.
- Sans `,50vh` (79 caractères), le jaune est une petite tache floue dans l'image, avec des rayons de 30 et 20px, et 77 656 pixels changent.
- `50vh` prend un caractère de moins que `150px`, qui donne la même image en 85 caractères.
- `&` est plus court que `html`, qui donne la même image en 87 caractères. `*` est aussi court, mais body reçoit l'image lui aussi, et 1 212 pixels changent.
- Pas d'espace après un `%` ni après la `)`. Avec ces trois espaces, la même image prend 87 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 93 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 254 pixels diffèrent de la cible. Ils sont tous sur les courbes des deux demi-disques, à moins de 0,6px. Mon Chrome dessine ces courbes sans lissage, et celles de la cible sont lissées. Les bords rectilignes sont identiques.

La police par défaut ne change rien : avec une police monospace de 40px sur html, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 8px de haut, et 111 268 pixels changent. Avec en plus `height:300px` sur html, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
