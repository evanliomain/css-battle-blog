---
title: "Une boîte couchée, une boîte debout : une croix au trou rond en 114 caractères"
ref: 2025-02-09
permalink: /fr/2025/02/09/une-boite-couchee-une-boite-debout/
description: "Comment html et body, deux boîtes de même centre et de même fond, dessinent la croix bleu marine au trou rond de la cible CSS Battle du 9 février 2025."
target: /assets/targets/2025-02-09.png
target_url: https://cssbattle.dev/play/z9kr3x6xxNNMIUWrRC7K
colors: ["#243d83", "#6592cf"]
player: eguiluz
chars: 114
score: 734.95
match: 100
code: |
  <style>*{margin:75 40;background:radial-gradient(1Q,#243d83 25px,#0000 0 30vw,#243d83)space#6592cf;*{margin:-61 85
---

La cible du 9 février montre une croix bleu marine sur un fond bleu clair. Un grand trou rond la coupe en quatre morceaux, et un petit disque bleu marine se trouve au centre. David Eguiluz la dessine avec html et body seulement. html est une boîte couchée, body est une boîte debout, et les deux ont le même centre. Elles reçoivent le même fond, leurs cercles tombent donc l'un sur l'autre.

Les **Couleurs pédagogiques** montrent quelle boîte dessine quel morceau.

{% include animations/2025-02-09.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                      /* html et body */
  margin: 75 40;         /* html : 320 × 150px */
  background:
    radial-gradient(
      1Q,                /* un cercle */
      #243d83 25px,      /* le disque */
      #0000 0 30vw,      /* transparent jusqu'à 120px */
      #243d83            /* bleu marine au-delà */
    )
    space                /* une seule tuile sur le canevas */
    #6592cf;             /* le bleu clair, sous le dégradé */
  * {                    /* body seulement */
    margin: -61 85       /* 150 × 272px */
```

## Comment ça marche

### 1. Deux boîtes, deux sens

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le second `*` est imbriqué dans le premier, il lui faut donc un parent visé lui aussi : parmi les deux boîtes, seul body en a un.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge peut alors se passer d'unité, et html et body remplissent la hauteur qu'on leur laisse.

- html reçoit `75 40`. Il perd 40px de chaque côté du canevas, et 75px en haut et en bas : 320 × 150px.
- body part de l'intérieur de html. Il perd 85px de chaque côté : 320 − 170 = 150px. Le -61 est négatif, body dépasse donc de html de 61px en haut et en bas : 150 + 122 = 272px.

| | marge | taille | x | y |
| --- | --- | --- | --- | --- |
| html | `75 40` | 320 × 150px | 40 à 360 | 75 à 225 |
| body | `-61 85` | 150 × 272px | 125 à 275 | 14 à 286 |

### 2. Le même centre

Dans chaque marge, la gauche et la droite sont égales, le haut et le bas aussi. html est donc centré dans le canevas, et body est centré dans html. Les deux ont leur centre en (200 ; 150).

Un dégradé radial part du centre de sa boîte si on ne demande rien d'autre. Ses rayons sont ici 25px et 30vw, soit 120px. Ils ne dépendent pas de la boîte. Les cercles de html et ceux de body sont donc les mêmes, au même endroit.

### 3. La boîte coupe le cercle

Le dégradé est bleu marine jusqu'à 25px, transparent jusqu'à 120px, puis de nouveau bleu marine. Le grand cercle fait 240px de diamètre, et il ne tient dans aucune des deux boîtes :

- html est assez large, mais ne fait que 150px de haut. Le cercle sort en haut et en bas, et il reste du bleu marine à gauche et à droite. Au milieu, chaque morceau fait 160 − 120 = 40px d'épaisseur.
- body est assez haut, mais ne fait que 150px de large. Il reste du bleu marine en haut et en bas. Au milieu, chaque morceau fait 136 − 120 = 16px d'épaisseur.

Les quatre morceaux ne se touchent jamais. Les angles rentrants de la croix, comme (125 ; 75), sont à 106px du centre, donc dans le trou.

### 4. Un rayon minuscule, un bord net

`1Q` est un quart de millimètre, soit 0,945px. Une seule longueur demande un cercle. Les premières couleurs ont leur propre position, elles n'utilisent donc pas ce rayon. Le dernier bleu marine n'a pas de position, il serait donc à 100 % du rayon, soit 0,945px. Un arrêt ne peut pas être avant le précédent : le navigateur le ramène à 120px. Le transparent s'arrête là, et le bleu marine y commence, sans fondu.

Le `0` après `#0000` fonctionne de la même façon. Il est ramené à 25px, et le bord du disque est net.

### 5. Une seule tuile sur le canevas

Le fond de html va à tout le canevas. C'est comme ça que `#6592cf` remplit tout. Le dégradé irait partout aussi : sa tuile fait 320 × 150px, la taille de html, et elle se répéterait tout autour.

`space` ne peint que les tuiles entières qui tiennent dans la boîte. Ici, il en tient exactement une, elle est donc peinte une fois, sur html. Je l'ai vérifié en redonnant `repeat` à chaque boîte. Sur html, 39 828 pixels changent. Sur body, aucun : son fond reste dans sa boîte, et sa tuile la remplit déjà.

### 6. Ce que body cache

body est peint par-dessus html, et il a son propre bleu clair. Il couvre le milieu de html, un carré de 150 × 150px. Dans ce carré, html n'avait que du bleu clair et son disque. Ses morceaux bleu marine s'arrêtent à x = 106,33 et reprennent à x = 293,67, en dehors de body.

Le disque est caché, mais body dessine le même au même endroit. Dans le carré, l'image est la même avec ou sans le fond de body. body n'ajoute que les morceaux du haut et du bas : sans son fond, 7 300 pixels changent, et ils sont tous là.

### 7. Face à la cible

| | calculé | sur la cible |
| --- | --- | --- |
| morceaux de gauche et de droite | x = 40 et 360, y = 75 à 225 | pareil |
| morceaux du haut et du bas | x = 125 à 275, y = 14 et 286 | pareil |
| trou | x = 80 à 320, y = 30 à 270 | pareil |
| disque | x = 175 à 225, y = 125 à 175 | pareil |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La seconde boîte coûte 16 caractères : `;*{margin:-61 85`. Sans eux (98 caractères), body reçoit aussi `75 40`. Il fait 240px de large et 0px de haut, et les morceaux du haut et du bas manquent.
- `*{` est plus court que de fermer la règle et de nommer body. Avec `}body{` à la place de `;*{`, la même image prend 117 caractères.
- Les marges n'ont pas d'unité, grâce au mode quirks. Avec `px` sur les quatre nombres, la même image prend 122 caractères.
- `space` est plus court que `no-repeat`, qui donne la même image en 118 caractères. Sans mot-clé (109 caractères), la tuile se répète autour de html, et 39 828 pixels changent. `round` est aussi court que `space`, mais il laisse aussi la tuile se répéter, et autant de pixels changent.
- `#0000` laisse voir le bleu clair sous le dégradé. Avec `#6592cf` une seconde fois, la même image prend 116 caractères.
- `1Q` est plus court que `circle`, et il rend net le bord du trou. Avec `circle` (118 caractères), le dernier bleu marine part dans l'angle de la boîte. Il arrive en fondu, et 21 800 pixels changent. Il faut un `0` après la dernière couleur, et la même image prend alors 120 caractères.
- Sans `1Q,` (111 caractères), le dégradé est une ellipse, et 28 752 pixels changent. Avec un rayon de `0` (113 caractères), toute la croix est bleu marine, sans trou.
- `1q` est la même unité, et donne la même image en 114 caractères aussi.
- Le `0` après `#0000` remplace un second `25px`. Avec `25px`, la même image prend 117 caractères. Sans rien (112 caractères), le bleu marine du disque s'efface peu à peu jusqu'au bord du trou, et 42 140 pixels changent.
- `30vw` prend un caractère de moins que `120px`.
- `-61` tombe juste. Avec `-60` ou `-62`, body est 2px moins haut ou 2px plus haut, et 300 pixels changent.
- Pas d'espace après la parenthèse du dégradé, ni avant `#6592cf`. Chacun de ces espaces donnerait la même image en 115 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 124 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées : son bleu clair est surtout `#6591ce`, et son bleu marine `#253d83`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 178 pixels diffèrent alors de la cible. Ils sont tous sur les bords du trou et du disque, à moins de 0,5px de la courbe. Les bords rectilignes sont identiques.

La page n'a pas de texte, et rien ne dépend de la police : avec une police monospace de 60px, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 8px de haut, et 25 456 pixels changent. Avec `px` sur les marges, les boîtes font encore 0px de haut, et tout le bleu marine manque. Il leur faut aussi un `height`, 150px pour html et 272px pour body, et l'image est alors la même. Le juge de CSS Battle donne 100 % au code officiel.
