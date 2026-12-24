---
title: "Les tuiles s'écartent : une croix bleu marine à deux anneaux en 160 caractères"
ref: 2025-08-06
permalink: /fr/2025/08/06/les-tuiles-s-ecartent/
description: "Comment des tuiles espacées et un anneau coupé, dessinés par html puis par body, font la croix de la cible CSS Battle du 6 août 2025."
target: /assets/targets/2025-08-06.png
target_url: https://cssbattle.dev/play/vQDkZK0jRWSfPOlM8eLB
colors: ["#23384b", "#88ebf8"]
player: cbolson
chars: 160
score: 687.05
match: 100
code: |
  <style>*{background:radial-gradient(1Q at 2.8%74Q,#0000 5vh,#23384b 0 37Q,#0000 0)70vh,linear-GRadient(#88ebf8)0/47.5%35vw space#23384b;*{scale:-1;margin:40%0 0
---

La cible du 6 août montre une croix bleu marine sur un fond bleu clair. Ses deux traits traversent tout le canevas. Un anneau dépasse à droite du trait vertical en haut, et un autre à sa gauche en bas. cbolson ne dessine jamais les traits : c'est la couleur de fond, vue entre des tuiles bleu clair. html et body partagent ce fond, et body est retourné pour placer le second anneau de l'autre côté.

Les **Couleurs pédagogiques** séparent le dessin de html de celui de body. La **Vue large** montre la partie de html qui descend sous le canevas.

{% include animations/2025-08-06.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  background:
    radial-gradient(1Q at 2.8%74Q,   /* centre : 11,2px ; 69,9px */
      #0000 5vh,                 /* transparent jusqu'à 15px */
      #23384b 0 37Q,             /* bleu marine jusqu'à 35px */
      #0000 0)                   /* transparent à nouveau */
      70vh,                      /* 210px vers la droite */
    linear-GRadient(#88ebf8)     /* une seule couleur, unie */
      0/47.5%35vw                /* des tuiles de 190 × 140px */
      space                      /* des tuiles entières, espacées */
    #23384b;                     /* ce qui se voit entre elles */
  * {                            /* body, pas html */
    scale: -1;                   /* un demi-tour */
    margin: 40%0 0               /* 160px en haut */
```

## Comment ça marche

### 1. Un seul fond, deux boîtes

`*` vise html et body. Le `*` imbriqué vise ce qui est dans un autre élément : body, mais pas html. Les deux boîtes ont donc le même fond, et seul body reçoit la marge et le retournement.

Dans mon Chrome, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 460 | 400 × 460px |
| body | 0 à 400 | 160 à 300 | 400 × 140px |

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de la fenêtre, moins ses marges : 300 − 160 = 140px. html est plus haut que le canevas : 300px, plus la marge de 160px de body. Avec une marge de `30%`, soit 120px, il fait 420px de haut.

### 2. La croix est un vide

`linear-gradient(#88ebf8)` est un dégradé d'une seule couleur : une image bleu clair unie. CSS ne tient pas compte des majuscules dans les noms de fonctions, `linear-GRadient` marche donc pareil.

L'image fait 47,5 % de 400px en largeur, soit 190px, et 35vw en hauteur, soit 140px. Avec `space`, le navigateur ne garde que des tuiles entières, et il partage entre elles la place qui reste :

- en largeur, deux tuiles tiennent : 400 − 2 × 190 = 20px, en un seul vide ;
- en hauteur, trois tuiles tiennent dans html : 460 − 3 × 140 = 40px, en deux vides de 20px.

La première tuile touche le coin en haut à gauche. Les vides vont de x = 190 à 210, et de y = 140 à 160. Le second vide horizontal, de y = 300 à 320, est sous le canevas. Le bleu marine `#23384b`, à la fin de la liste, est sous les tuiles : il ne se voit que dans les vides, et c'est la croix.

### 3. Un anneau en trois arrêts

`1Q` est le rayon du dégradé, 0,945px. Il dit seulement que c'est un cercle : tous les changements de couleur sont plus loin.

- `#0000 5vh` : transparent jusqu'à 15px ;
- `#23384b 0 37Q` : bleu marine. Le 0 est avant l'arrêt précédent, le bleu marine commence donc à 15px. Il finit à 37Q, soit 35px ;
- `#0000 0` : transparent à partir de là. Le 0 joue le même rôle.

Une couleur qui commence là où finit la précédente donne un bord net. L'anneau fait 20px d'épaisseur, comme les traits. Le trou et l'extérieur laissent voir les tuiles bleu clair.

### 4. Le bord de l'image coupe l'anneau

Cette image n'a pas de taille écrite, elle est donc aussi grande que sa boîte. Le centre de l'anneau est à 11,2px de son bord gauche, 2,8 % de 400px, et à 69,9px du haut. Avec un rayon de 35px, l'anneau ne tient pas : le bord gauche le coupe.

`70vh` pousse ensuite l'image de 210px vers la droite. Son bord gauche est maintenant à x = 210, exactement là où finit le trait vertical. L'anneau semble sortir du trait, et le trait coupe aussi son trou.

### 5. body recommence, à l'envers

body fait 140px de haut : exactement une rangée de tuiles. Il peint le vide vertical et un anneau, par-dessus le bas de html.

`scale:-1` le retourne horizontalement et verticalement. C'est la même chose qu'un demi-tour autour de son centre, en (200 ; 230). Les deux tuiles échangent leurs places et le vide reste au milieu, la croix ne change donc pas. L'anneau passe de la droite du trait à sa gauche : son centre va de x = 221,2 à x = 400 − 221,2 = 178,8.

La croix est déjà complète sur html. Avec un body transparent, il ne manque que l'anneau du bas : 2 034 pixels changent.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| trait vertical | 190 à 210 | 0 à 300 |
| trait horizontal | 0 à 400 | 140 à 160 |
| anneau du haut, partie visible | 210 à 256 | 35 à 105 |
| anneau du bas, partie visible | 144 à 190 | 195 à 265 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul fond sert aux deux boîtes. Avec les deux anneaux écrits sur html seulement, avec `&{` et aucune règle pour body, le code prend 204 caractères, et 194 pixels changent le long des bords de l'anneau du bas.
- Sans `space` (154 caractères), les tuiles se touchent et cachent tout le bleu marine en dessous : la croix disparaît, et 13 600 pixels changent.
- `scale:-1` retourne dans les deux sens à la fois. Avec `rotate:180deg`, la même image prend 165 caractères.
- Sans le retournement (151 caractères), l'anneau du bas reste à droite du trait, et 4 068 pixels changent.
- Le dernier 0 de `margin:40%0 0` est la marge du bas. Sans lui (158 caractères), le bas reçoit aussi 160px, body n'a plus de hauteur, et l'anneau du bas disparaît : 2 034 pixels changent.
- `margin-top:40%` est plus long (161 caractères), et laisse à body ses marges par défaut de 8px sur les trois autres côtés : 5 221 pixels changent.
- `40%0` n'a pas besoin d'espace après le `%`. Avec `160 0 0`, la même image prend 161 caractères. Pour la même raison, `47.5%35vw` prend un caractère de moins que `190px 35vw`, et `2.8%74Q` trois de moins que `11.2px 74Q`.
- `5vh`, `35vw` et `70vh` prennent chacun un caractère de moins que `15px`, `140px` et `210px`. Chacune de ces valeurs donne la même image en 161 caractères.
- `1Q` suffit pour avoir un cercle. Avec `circle`, la même image prend 164 caractères.
- Le trou est transparent. Avec `#88ebf8` à la place, la même image prend 162 caractères.
- L'image de l'anneau se répète, mais la suivante est 400px plus loin, hors du canevas. Avec `no-repeat`, la même image prend 170 caractères.
- La seconde règle est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 162 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 170 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 208 pixels diffèrent de la cible. Ils sont tous sur les bords des deux anneaux, à moins de 1px de la courbe. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, body n'a pas de hauteur, html ne fait que 160px de haut, et 58 766 pixels changent. Avec `height:140px` ajouté à la règle de body, le doctype ne change plus aucun pixel. Le juge de CSS Battle donne 100 % au code officiel.
