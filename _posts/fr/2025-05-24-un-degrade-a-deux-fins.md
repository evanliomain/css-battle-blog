---
title: "Un dégradé à deux fins : une montre-bracelet en 163 caractères"
ref: 2025-05-24
permalink: /fr/2025/05/24/un-degrade-a-deux-fins/
description: "Comment un seul dégradé radial, peint sur quatre boîtes avec trois polices différentes, dessine le cadran, les sangles et les repères de la cible CSS Battle du 24 mai 2025."
target: /assets/targets/2025-05-24.png
target_url: https://cssbattle.dev/play/9leyzc3mjABLZpgaVnzP
colors: ["#d95f5b", "#282828"]
player: selenit
chars: 163
score: 684.6
match: 100
code: |
  .<h4><p>.<style>*{+*{font:1em/6 a;margin:40 170;*{rotate:90deg;font:8px/75%a}border-radius:1in}background:radial-gradient(6ch,#D95F5B 62%,0,#282828 104%2lh,#D95F5B
---

La cible du 24 mai montre une montre-bracelet noire sur un fond rouge rosé. Le cadran est un anneau épais, avec quatre petits repères à l'intérieur. Les deux sangles partent vers le haut et vers le bas, avec des bouts ronds. Ilya Streltsyn écrit un seul dégradé radial et le donne à tous les éléments. Sa partie noire a deux fins : l'une suit la taille de la police, l'autre la hauteur de ligne. Avec une police différente sur chaque boîte, le même dégradé dessine le cadran, les sangles et les repères.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes, et la **Vue large** montre jusqu'où irait le dégradé de body. Aux étapes 5 à 7, une loupe montre l'intérieur du cadran en deux fois plus grand.

{% include animations/2025-05-24.html lang=page.lang %}

## Le code, aéré

```css
.<h4><p>.                       /* deux points de texte : ils créent des lignes */
<style>
* {                             /* tous les éléments */
  + * {                         /* body : il vient après head */
    font: 1em/6 a;              /* 16px, hauteur de ligne de 96px */
    margin: 40 170;             /* 60 × 220px */
    * {                         /* h4 et p */
      rotate: 90deg;            /* h4 : 90°, p : 90° + 90° */
      font: 8px/75%a            /* hauteur de ligne de 6px */
    }
    border-radius: 1in          /* 96px, réduits à 30px */
  }
  background: radial-gradient(  /* html, body, h4 et p */
    6ch,                        /* 48px, ou 24px dans h4 et p */
    #D95F5B 62%,
    0,                          /* une indication : pas de fondu */
    #282828 104%2lh,            /* deux fins, la plus lointaine gagne */
    #D95F5B
```

## Comment ça marche

### 1. Quatre boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. Le h4 n'est pas fermé quand le p commence, p va donc dans h4. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc quatre boîtes : html, body, h4 et p.

`+*` vise un élément qui vient juste après un autre. J'ai vérifié : seul body correspond, parce qu'il suit head. h4 est le premier élément de body, et style le premier de p. Le texte ne compte pas.

Le `*` à l'intérieur de cette règle vise tout ce qui est dans body : h4, p, et style, qui n'est pas affiché. Le fond est écrit en dehors, il va donc à tous les éléments.

### 2. Un dégradé à deux fins

Le dégradé est un cercle, au centre de chaque boîte. `6ch` fait six fois la largeur d'un 0. Dans mon Chrome, un 0 fait la moitié de la taille de la police, avec les polices utilisées ici. `lh` est la hauteur de ligne.

Les couleurs se suivent ainsi :

- du rouge jusqu'à 62 % ;
- `0` tout seul est une indication de couleur. Elle dit où se trouve le milieu du fondu. Elle ne peut pas venir avant l'arrêt à 62 %, elle s'y déplace donc. Le fondu n'a plus de place, et le noir commence d'un coup ;
- du noir jusqu'à 104 %, puis jusqu'à `2lh`. Un arrêt ne peut pas revenir en arrière. Si `2lh` tombe avant 104 %, il se déplace à 104 %. C'est donc la fin la plus lointaine qui gagne ;
- du rouge à nouveau. Cette dernière couleur n'a pas de position, elle est donc à 100 %. C'est avant 104 %, elle se déplace aussi, et le changement est net.

Voici les valeurs dans mon Chrome :

| | taille de police | rouge jusqu'à | 104 % | 2lh | fin du noir |
| --- | --- | --- | --- | --- | --- |
| html | 16px | 29,76px | 49,92px | 36px | 49,92px |
| body | 16px | 29,76px | 49,92px | 192px | 192px |
| h4 et p | 8px | 14,88px | 24,96px | 12px | 24,96px |

### 3. html dessine le cadran

html fait 400 × 300px, le centre de son dégradé est donc en (200 ; 150). Il dessine un anneau noir, de 29,76px à 49,92px. Sur la cible, le cadran va de x = 150 à x = 250, et son trou de x = 170 à x = 230.

### 4. body dessine les sangles

La page n'a pas de doctype, elle est donc en mode quirks : body remplit la hauteur de la fenêtre, moins ses marges. Cela donne 400 − 2 × 170 = 60px sur 300 − 2 × 40 = 220px. Le centre est toujours en (200 ; 150), le trou de body tombe donc exactement sur celui de html.

`font:1em/6 a` donne une hauteur de ligne de 6 × 16 = 96px, `2lh` fait donc 192px. Les coins de body sont à 114px du centre. Le noir couvre toute la boîte, sauf le trou. Le trou est aussi large que la boîte : il coupe le noir en deux sangles.

`1in` fait 96px. C'est trop pour une boîte de 60px de large, le navigateur le réduit donc à 30px. Les deux bouts sont des demi-cercles.

### 5. Deux points pour placer les boîtes

Le premier point est un texte en haut de body. Il crée une ligne de 96px. h4 vient en dessous, après sa marge de `1.33em`, celle par défaut : 40 + 96 + 1,33 × 8 = 146,64px.

Le second point est dans p. À `8px/75%`, sa ligne fait 6px de haut. p et h4 font donc tous les deux 60 × 6px, au même endroit. Dans mon Chrome, ils sont peints de y = 147 à y = 153. Les repères de la cible occupent les mêmes lignes.

### 6. Deux repères par boîte, deux rotations

Dans h4 et p, le dégradé est deux fois plus petit. La boîte ne fait que 6px de haut, elle ne garde donc que deux petits morceaux de l'anneau, longs de 10px, un de chaque côté. Le reste de la boîte est rouge, sur le rouge du trou.

`rotate:90deg` va à h4 et à p. h4 tourne de 90° et emporte p. p tourne encore de 90°, donc de 180° en tout. h4 est vertical, p est horizontal. Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| repères de gauche et de droite | 175 à 185, 215 à 225 | 147 à 153 |
| repères du haut et du bas | 197 à 203 | 125 à 135, 165 à 175 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Deux positions sur une couleur, `104%2lh`, font choisir la plus lointaine au navigateur. Avec `max(104%,2lh)`, la même image prend 169 caractères.
- Sans `2lh` (160 caractères), body n'a que l'anneau de html, et les sangles disparaissent : 6 903 pixels changent. Sans `104%` (159 caractères), l'anneau de html commence à s'effacer à 36px, h4 et p ont aussi un fondu, et 2 142 pixels changent.
- 104 % dépasse 100 %, le dernier rouge n'a donc pas besoin de position. Avec `100%` et `2lh`, le cadran perd 1,92px tout autour, et 380 pixels changent.
- L'indication, `0,`, prend deux caractères. Avec `#282828 0,#282828 104%2lh` à la place, la même image prend 171 caractères. Sans elle (161 caractères), le rouge fond vers le noir, et 5 270 pixels changent.
- `ch` suit la police. Avec `50px`, `60%` et `100%` (164 caractères), le dégradé garde sa taille dans h4 et p, les quatre repères disparaissent, et 292 pixels changent.
- h4 a la bonne marge. Avec h3, dont la marge fait 8px, les repères montent de 3px et 220 pixels changent. Avec h5, la marge fait 13,36px : ils descendent de 2px, et 150 pixels changent.
- Sans le premier point (162 caractères), h4 commence en haut de body, et 688 pixels changent. Sans le second (162 caractères), h4 et p n'ont pas de hauteur, il n'y a plus de repères, et 244 pixels changent.
- `75%` n'a pas besoin d'espace avant le `a`. Avec `6px a`, la même image prend 164 caractères.
- `border-radius` vient après la règle imbriquée, où aucun `;` n'est nécessaire avant lui. Placé après la marge, il donne la même image en 164 caractères.
- Le fond vient en dernier, sa parenthèse peut donc rester ouverte. Avec le fond en premier, et la règle imbriquée à la fin de son bloc, la même image prend 164 caractères.
- `+*` prend deux caractères de moins que `body`. Avec `body`, la même image prend 165 caractères.
- `1in` prend un caractère de moins que `30px`, qui donne la même image en 164 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 173 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 432 pixels diffèrent de la cible. 422 d'entre eux sont à moins de 1px des courbes du cadran et des sangles. Les bords droits des repères sont identiques.

Les 10 autres sont les deux points de texte. Ils sont noirs, et ils se voient un peu : le premier sur la sangle du haut, vers (172 ; 92), le second à côté du repère de droite, vers (229 ; 148). Avec une couleur de texte transparente, il reste 422 pixels.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 46 449 pixels changent. Ajouter `px` ne suffit pas : body ne fait que 112,63px de haut, et 13 787 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
