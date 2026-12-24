---
title: "Un trou sur html, aucun sur body : un anneau ovale et deux blocs en 125 caractères"
ref: 2025-07-18
permalink: /fr/2025/07/18/un-trou-sur-html-aucun-sur-body/
description: "Comment un seul border-image, partagé par html et body, dessine l'anneau ovale et les deux blocs bordeaux de la cible CSS Battle du 18 juillet 2025."
target: /assets/targets/2025-07-18.png
target_url: https://cssbattle.dev/play/yrokcicvRyxbayAtEl7n
colors: ["#f28bbb", "#af3f7e", "#680038"]
player: selenit
chars: 125
score: 721.52
match: 100
code: |
  <style>*{border-image:radial-gradient(7%40q,#F28BBB 4cm,#E7B8 0 629%,#F28BBB)148 24/117q 27q;background:#680038;padding:9%38%
---

La cible du 18 juillet est rose, avec un grand anneau ovale violet. Le canevas coupe l'anneau en haut et en bas. Deux rectangles bordeaux partent de ses bords extérieurs et s'arrêtent avant le centre, avec un vide de 80px entre eux. Ilya Streltsyn donne le même `border-image` à html et à body. Sur html, il dessine l'anneau et laisse un trou, où l'on voit le fond bordeaux. Sur body, il ne laisse pas de trou : c'est un bloc tout rose, qui coupe la barre bordeaux en deux.

Les **Couleurs pédagogiques** montrent body en vert, et la **Vue large** montre jusqu'où l'anneau dépasse du canevas.

{% include animations/2025-07-18.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  border-image:
    radial-gradient(
      7%40q,                    /* une ellipse : 28 × 37,8px sur html */
      #F28BBB 4cm,              /* rose, jusqu'à 151,2px sur les côtés */
      #E7B8 0 629%,             /* rose translucide, jusqu'à 176,1px sur html */
      #F28BBB)                  /* rose à nouveau */
    148 24                      /* où l'image est coupée */
    /117q 27q;                  /* taille des morceaux : 110,6 et 25,5px */
  background: #680038;          /* bordeaux : la barre, et sous l'anneau */
  padding: 9%38%                /* sur html : 36px et 152px */
```

## Comment ça marche

### 1. Deux boîtes, une règle

`*` vise html et body. head et style ne sont pas affichés. La page n'a pas de doctype, elle est donc en mode quirks : html remplit la fenêtre, 400 × 300px, et body remplit ce que html lui laisse.

Le padding de html fait 9 % et 38 % de 400px : 36px en haut et en bas, 152px sur les côtés. body a aussi sa marge par défaut de 8px. Il reste donc :

- 400 − 2 × 152 − 2 × 8 = 80px en largeur ;
- 300 − 2 × 36 − 2 × 8 = 212px en hauteur.

J'ai mesuré body en (160 ; 44), avec une taille de 80 × 212px.

### 2. Une ellipse aux arrêts très éloignés

`7%40q` donne les deux rayons de l'ellipse. Sur html, 7 % de 400px font 28px, et `40q` fait 37,8px. L'ellipse est petite, mais les arrêts vont bien plus loin que 100 %. Sur les côtés, depuis le centre :

| | sur html | couleur |
| --- | --- | --- |
| jusqu'à `4cm` | 151,2px | rose |
| jusqu'à `629%` | 6,29 × 28 = 176,1px | `#E7B8` |
| après | | rose |

Le `0` avant `629%` veut dire « commence là où la couleur d'avant s'arrête » : le bord est net. Le dernier rose n'a pas de position. Il devrait être à 100 %, mais un arrêt ne peut pas passer avant le précédent. Il commence donc à 629 %, avec un bord net aussi.

L'ellipse est 1,35 fois plus haute que large (37,8 ÷ 28). En hauteur, l'anneau va de 204,1px à 237,7px du centre. L'image ne fait que 300px de haut, le haut et le bas de l'anneau sont donc coupés.

### 3. La découpe et les nouvelles tailles

`148 24` coupe l'image de html à 148px du haut et du bas, et à 24px des côtés. Entre les deux grandes tranches, il ne reste que 300 − 2 × 148 = 4px.

Les valeurs après le `/` donnent la taille des morceaux sur la page. Il n'y a pas besoin de bordure.

| | dans l'image | sur la page |
| --- | --- | --- |
| haut et bas, hauteur | 148px | `117q` = 110,6px |
| côtés, largeur | 24px | `27q` = 25,5px |
| côtés, hauteur | 4px | 300 − 2 × 110,55 = 78,9px |

Le haut et le bas sont écrasés. Les côtés sont étirés de 4px à 78,9px. Ils sont roses, et ce sont eux qui font les deux bandes roses aux bouts de la barre.

### 4. Le fond bordeaux, vu deux fois

Le morceau du milieu d'un `border-image` n'est pas peint, sauf si on écrit `fill`. html a donc un trou en son centre. On y voit son fond : dans mon rendu, une barre bordeaux de x = 25 à x = 375 et de y = 110 à y = 190. Les bords tombent sur des pixels entiers.

Ce fond est aussi derrière l'anneau. `#E7B8` est `#ee77bb` avec une opacité de 88 en hexadécimal, soit 136 ÷ 255 = 53 %. Sur le bordeaux, cela donne le violet `#af3f7e`. Sans le fond, l'anneau est rose clair et la barre est blanche.

### 5. Le même border-image remplit body

body a le même `border-image`, mais sa boîte fait 80 × 212px. Deux choses changent.

D'abord, l'image est toute rose. 7 % de 80px font 5,6px, `629%` ne fait donc plus que 35,2px. Mais `4cm` fait toujours 151,2px. La couleur translucide devrait finir avant de commencer : sa bande n'a aucune largeur. Et la boîte ne va qu'à 40px de chaque côté du centre, bien à l'intérieur du premier rose.

Ensuite, il n'y a pas de trou. Les morceaux du haut et du bas demandent 2 × 110,55 = 221,1px, et body fait 212px de haut. Chrome les réduit à 106px chacun, et ils se touchent. Avec un dégradé du rouge au bleu à la place de l'image, je vois les deux morceaux se rejoindre à y = 150.

body est donc un bloc rose de 80 × 212px. Autour de la barre, c'est du rose sur du rose. Seule la partie posée sur la barre compte : 80 × 80px, de x = 160 à x = 240.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bloc de gauche | 25 à 160 | 110 à 190 |
| bloc de droite | 240 à 375 | 110 à 190 |
| anneau, juste au-dessus des blocs | 25 à 50, 350 à 375 | 109 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun canal de couleur ne bouge de plus de 1, sur 255, par rapport à mon rendu du code officiel. Les pixels que je compte sont ceux qui bougent plus.

- Une seule règle dessine les deux boîtes. Avec `&{`, pour html seulement, le code a la même longueur, mais la barre n'est pas coupée : 6 400 pixels changent. Avec un fond rose et une marge pour body dans une règle à part, et plus de padding, la même image prend 145 caractères.
- C'est `4cm` qui garde body tout rose. Sur html, `540%` donne la même distance (151,2px). Sur body, cela fait 30,2px : un anneau fin y apparaît, et 2 204 pixels changent. Ce code prend 126 caractères.
- Le padding est en pourcentage, et body le reçoit aussi : là, 38 % ne font que 36,5px. Avec `padding:36 152` (126 caractères), body reçoit aussi 152px de chaque côté. Il passe à 304px de large, cache le bloc de droite, et 14 178 pixels changent.
- `#E7B8` se sert du fond une deuxième fois. Avec `#AF3F7E`, opaque, la même image prend 127 caractères.
- Le dernier rose n'a pas de position. Avec ` 0` après lui, la même image prend 127 caractères. Sans cette dernière couleur et sans `629%` (112 caractères), le violet remplit tout l'extérieur de l'anneau, et 20 492 pixels changent.
- `7%` est plus court que `28px`, et n'a pas besoin d'un espace avant `40q`. Avec `28px 40q`, la même image prend 128 caractères.
- Avec un seul rayon, `40q` (123 caractères), l'ellipse devient un cercle. L'anneau est bien plus large et déborde dans les coins : 27 360 pixels changent.
- La découpe a besoin de deux valeurs. Avec `148` seul (122 caractères), body a une bande bordeaux en son centre, l'anneau devient fin et part vers les côtés, et 21 492 pixels changent.
- Les 4px laissés entre les tranches sont utiles. Avec `150 24` (125 caractères), il ne reste rien pour les côtés, les blocs vont jusqu'aux bords du canevas, et 4 172 pixels changent.
- `27q` prend un caractère de moins que `25px`. Avec `110px 25px`, la même image prend 127 caractères.
- Pas d'espace après un `%`. Avec `9% 38%`, ou avec `7% 40q`, la même image prend 126 caractères.
- Rien n'est fermé à la fin. Avec `}</style>`, la même image prend 134 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 531 pixels diffèrent nettement de la cible. Ils sont tous sur les bords de l'anneau, à moins de 1px de la courbe. Mon Chrome dessine ces bords en escalier, et ceux de la cible sont lissés. Les bords rectilignes sont identiques. Les couleurs unies ont au plus 1 niveau d'écart : le bordeaux est `#680039` sur la cible, et `#680038` dans le code.

La page ne doit pas avoir de doctype. Avec un doctype, html n'est pas plus haut que son contenu, 105px, les blocs sont perdus, et 65 130 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
