---
title: "Un demi-pixel garde la rangée suivante dehors : trois triangles en 119 caractères"
ref: 2024-12-01
permalink: /fr/2024/12/01/un-demi-pixel-garde-la-rangee-suivante-dehors/
description: "Comment un seul dégradé conique en tuiles, sur html et body, et une échelle de -.5 dessinent les trois triangles sarcelle de la cible CSS Battle du 1er décembre 2024."
target: /assets/targets/2024-12-01.png
target_url: https://cssbattle.dev/play/489akgLd6hU3e5e9vBEs
colors: ["#4a7d7b", "#0b2429"]
player: selenit
chars: 119
score: 728.67
match: 100
code: |
  <style>*{*{margin:-37%100;scale:-.5}background:0 0/50vw 63.4%conic-gradient(from.41turn at 50%58%,#4A7D7B 18%,#0B2429 0
---

La cible du 1er décembre montre trois triangles sarcelle en rangée sur un fond bleu nuit. Le premier et le troisième pointent vers le haut, celui du milieu vers le bas. Ilya Streltsyn les dessine avec un seul dégradé conique, découpé en tuiles, sur html et sur body. Les tuiles de html font les deux triangles du dehors. body est à peu près deux fois plus haut que html, son triangle est donc à peu près deux fois plus grand, et `scale:-.5` le ramène à la bonne taille, à l'envers. Les tuiles se répètent aussi vers le bas, mais les pointes de la rangée suivante tombent un demi-pixel en dehors du canevas.

La **Vue large** montre la rangée suivante et toute la hauteur de body, et les **Couleurs pédagogiques** permettent de distinguer html de body.

{% include animations/2024-12-01.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                            /* html et body */
  * {                          /* seulement body */
    margin: -37% 100;          /* 200 × 596px */
    scale: -.5                 /* moitié moins grand, et un demi-tour */
  }
  background:
    0 0 /                      /* les tuiles partent d'en haut à gauche */
    50vw 63.4%                 /* 200px de large, 63,4 % de la boîte en hauteur */
    conic-gradient(
      from .41turn             /* commence à 147,6° */
      at 50% 58%,              /* la pointe du triangle */
      #4A7D7B 18%,             /* sarcelle sur 64,8° */
      #0B2429 0                /* bleu nuit pour le reste */
```

## Comment ça marche

### 1. Deux boîtes

Il n'y a qu'une balise `<style>`. Le navigateur la met dans head, et ajoute html et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Celui qui est imbriqué ne vise que ce qui est dans html, donc body.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge peut se passer d'unité, et html et body remplissent la hauteur qu'on leur donne.

### 2. Un triangle dans une tuile

html fait 400 × 300px. Sa tuile fait `50vw`, soit 200px de large, et 63,4 % de 300px de haut : 190,2px.

Un dégradé conique tourne autour d'un point, dans le sens des aiguilles d'une montre, et 0° pointe vers le haut. Ici, le point est à 50 % et 58 % de la tuile, donc en (100 ; 110,3). La couleur sarcelle commence à `.41turn`, soit 147,6°, et prend 18 % du tour, soit 64,8°. Elle finit à 212,4°.

La verticale vers le bas est à 0,5 tour, et 0,41 + 0,18 ÷ 2 = 0,5. La part va donc aussi loin à gauche qu'à droite, 32,4° de chaque côté. Le bas de la tuile la coupe, et cela donne un triangle : sa pointe est à y = 110,3, et sa base à y = 190,2.

Le `0` du bleu nuit demande une position avant 18 %. Un arrêt de couleur ne peut pas revenir en arrière, le navigateur le déplace donc à 18 %. Les deux couleurs se touchent sans fondu.

### 3. La rangée suivante

Deux tuiles de 200px tiennent dans 400px. Cela donne les deux triangles du dehors.

Le fond se répète aussi vers le bas. La deuxième rangée commence à y = 190,2, avec ses pointes à 190,2 + 110,3 = 300,5. Le canevas s'arrête à 300 : on ne voit que la partie sombre de ces tuiles.

Cela marche de la même façon dans n'importe quelle boîte. Les pointes de la deuxième rangée sont à 63,4 % × 1,58 = 100,2 % de sa hauteur, donc juste en dehors. C'est important pour body aussi.

### 4. Un body très haut

100px de chaque côté laissent 400 − 200 = 200px, la largeur d'une tuile exactement.

Une marge en % se compte sur la largeur du parent, même en haut et en bas. 37 % de 400px font 148px. Ces marges sont négatives, body gagne donc en hauteur : 300 + 2 × 148 = 596px. Il va de y = -148 à y = 448.

`50vw` ne dépend que de la fenêtre. La tuile de body fait toujours 200px de large. Mais les 63,4 % se comptent maintenant sur 596px. Les angles sont les mêmes, dans une tuile presque deux fois plus haute : le triangle est donc presque deux fois plus grand.

### 5. Moitié moins grand, à l'envers

`scale:-.5` fait deux choses. Le `.5` réduit tout de moitié, autour du centre de body, (200 ; 150). Le signe moins retourne body dans les deux sens, ce qui revient à un demi-tour.

| | html | body, avant `scale` | body, à l'écran |
| --- | --- | --- | --- |
| boîte | 400 × 300px | 200 × 596px | 100 × 298px |
| tuile | 200 × 190,2px | 200 × 377,9px | 100 × 188,9px |
| triangle, hauteur | 79,9px | 158,7px | 79,4px |
| triangle, base | 101,4px | 200px | 100px |

body va maintenant de x = 150 à x = 250 et de y = 1 à y = 299. Sa première tuile part du bas, puisqu'il est retourné. La base de son triangle est à 299 − 188,9 = 110,1, et sa pointe à 189,4.

La part ferait 201,4px de large en bas de la tuile. Les côtés de la tuile la coupent à 200px.

### 6. Du sombre sur du sombre

body est opaque. Si je le peins en rouge, je vois un rectangle de 100 × 298px au milieu du canevas. Mais html n'a rien à montrer à cet endroit. Avec body caché, je ne trouve aucun pixel sarcelle entre x = 150 et x = 250. body ne couvre donc que du bleu nuit, et presque tout ce qu'il peint est du même bleu nuit.

### 7. Face à la cible

| | calculé | sur la cible |
| --- | --- | --- |
| triangles du dehors, base | y = 190,2 | y = 190 |
| triangles du dehors, pointe | y = 110,3 | y = 110 |
| triangle du milieu, base | y = 110,1 | y = 110 |
| triangle du milieu, pointe | y = 189,4 | y = 189 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La hauteur de la tuile doit suivre la boîte. Avec `190px` et l'espace qu'il lui faut avant `conic` (120 caractères), body a trois petits triangles, l'un au-dessus de l'autre, et 5 656 pixels changent.
- La largeur, elle, ne doit pas la suivre. Avec `50%` à la place de `50vw` (118 caractères), la tuile de body ne fait que 100px de large. Ses triangles sont coupés et forment un seul bloc, et 3 052 pixels changent. `200px` donne la même image en 120 caractères.
- `63.4%` a besoin de sa décimale. Avec `63%` (117 caractères), les bases se déplacent, la rangée suivante entre avec 4 pixels sarcelle tout en bas du canevas, et 1 026 pixels changent. Avec `64%` (117 caractères), 1 202 pixels changent.
- `-37%` prend un caractère de moins que `-148` avec l'espace qu'il lui faut, pour la même image. Avec `-36%` et `-38%`, 294 et 316 pixels changent.
- Avec `margin:0 100` (117 caractères), body ne fait que 300px de haut, son triangle est deux fois plus petit que les autres, et 3 126 pixels changent.
- `scale:-.5` réduit et retourne à la fois. Avec `scale:.5` (118 caractères), le triangle du milieu pointe vers le haut comme les autres, et 4 160 pixels changent. Avec `scale:.5;rotate:180deg`, la même image prend 132 caractères.
- Sans `scale` (109 caractères), body montre son grand triangle, par-dessus les bords des deux autres, et 16 330 pixels changent.
- `.41turn` commence par un point, il peut donc toucher `from`. Avec un espace, la même image prend 120 caractères. Avec `147.6deg`, elle en prend 121. `from 148deg` est aussi long que le code officiel, mais la part n'est plus centrée, et 359 pixels changent.
- `18%` prend deux caractères de moins que `65deg`, qui change 84 pixels.
- `at 50%58%` place les pointes. Sans lui (109 caractères), c'est le centre de la tuile qui sert, les parts sont plus longues, et 5 514 pixels changent.
- `0 0` met les tuiles en haut à gauche. Avec un seul `0` (117 caractères), elles sont centrées en hauteur, et 33 558 pixels changent.
- La taille est écrite dans `background`, après le `/`. Avec `background-size` écrit à part, la même image prend 133 caractères.
- `0` pour le bleu nuit prend deux caractères de moins qu'un second `18%`, pour la même image. Sans aucune position (117 caractères), la couleur sarcelle s'efface lentement sur tout le tour, et 107 714 pixels changent.
- html doit rester en dehors de la règle imbriquée. Avec tout dans un seul `*{…}` (117 caractères), il reçoit aussi les marges, et 35 562 pixels changent.
- La règle imbriquée vient en premier, la parenthèse du dégradé peut donc rester ouverte. Avec la règle imbriquée à la fin, la même image prend 120 caractères. Avec deux règles l'une après l'autre, `* *{` et `*{`, elle en prend 121, et avec `body{` à la place du `*{` imbriqué, 122.
- Pas d'espace après un `%` : avec un espace entre les deux marges, ou entre `50%` et `58%`, ou avant `conic`, la même image prend 120 caractères.
- La marge de 100px n'a pas d'unité, grâce au mode quirks. Avec `px`, la même image prend 121 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 129 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées : sa couleur sarcelle est surtout `#4b7d7c` au lieu de `#4a7d7b`. Dans mon Chrome (version 159 au moment d'écrire), 15 928 pixels en diffèrent, de 97 niveaux sur 255 au plus. Quand je donne à chaque pixel la plus proche des deux couleurs, 160 pixels diffèrent. Ils sont tous à moins de 0,5px des côtés inclinés des triangles.

La page n'a pas de texte, et la police par défaut ne change rien : avec une police monospace de 20px sur html, j'obtiens la même image. La page ne défile pas.

La page ne doit pas avoir de doctype. Avec un doctype, la marge est ignorée parce que `100` n'a pas d'unité, et html ne fait que 8px de haut. Sa tuile fait 5px de haut, répétée sur toute la hauteur du canevas, et 12 822 pixels changent. Avec `100px`, html n'a plus de hauteur du tout, et le canevas est blanc. Avec en plus des hauteurs de 300px pour html et de 596px pour body, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
