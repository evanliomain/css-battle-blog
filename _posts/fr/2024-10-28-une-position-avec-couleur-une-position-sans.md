---
title: "Une position avec couleur, une position sans : deux demi-anneaux en 112 caractères"
ref: 2024-10-28
permalink: /fr/2024/10/28/une-position-avec-couleur-une-position-sans/
description: "Comment un seul dégradé, partagé par html et body, et une variable dessinent les deux demi-anneaux de la cible CSS Battle du 28 octobre 2024."
target: /assets/targets/2024-10-28.png
target_url: https://cssbattle.dev/play/oqtZFEhtWUQQXqyr9uYL
colors: ["#4a9a86", "#f0f0f0"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 112
score: 737.55
match: 100
code: |
  <style>*{*{--a:129q}background:radial-gradient(1q at bottom,#0000,60px,#F0F0F0 0 5em,#0000)0 var(--a,201q#4A9A86
---

La cible du 28 octobre montre deux arches identiques sur un fond vert. Ce sont des demi-anneaux gris très clair, ouverts vers le bas. La deuxième est 60px plus bas, et son sommet passe entre les pieds de la première. James Whitehead les dessine avec un seul dégradé, donné à html et à body. Une variable dit de combien descend chaque arche. Sur html, elle contient aussi le vert. Sur body, elle ne contient qu'une longueur, et body reste transparent.

Les **Couleurs pédagogiques** permettent de distinguer html de body, et la **Vue large** montre les tuiles, qui dépassent du canevas en haut et en bas.

{% include animations/2024-10-28.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  * {                        /* seulement body */
    --a: 129q                /* 121,89px, et pas de couleur */
  }
  background:
    radial-gradient(
      1q at bottom,          /* un cercle, centré en bas */
      #0000,                 /* transparent au milieu */
      60px,                  /* jusqu'à 60px */
      #F0F0F0 0 5em,         /* gris clair de 60 à 80px */
      #0000                  /* transparent ensuite */
    )
    0                        /* pas de décalage horizontal */
    var(--a, 201q#4A9A86     /* html : 189,92px, et le vert */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le deuxième est imbriqué dedans, il lui faut donc un parent visé lui aussi : des deux boîtes, seul body en a un.

La page n'a pas de doctype, elle est donc en mode quirks, où html et body remplissent la hauteur. body garde sa marge par défaut de 8px. Voici ce que je lis dans chaque boîte :

| | html | body |
| --- | --- | --- |
| x | 0 à 400 | 8 à 392 |
| y | 0 à 300 | 8 à 292 |
| `--a` | n'existe pas | `129q` |
| position du fond | `0px 189.921px` | `0px 121.89px` |
| couleur du fond | `#4a9a86` | transparent |

### 2. Un demi-anneau par tuile

`at bottom` met le centre du dégradé au milieu du bord bas. Seule la moitié haute des cercles est dans l'image, et cela fait une arche.

`1q` est un quart de millimètre, soit 0,945px. Une seule longueur demande un cercle.

`60px` est seul entre deux couleurs. C'est une indication de couleur : elle dit où tombe le milieu du mélange. Le gris demande la position 0, mais une position ne peut pas passer avant la précédente, il est donc poussé à 60px lui aussi. Il ne reste pas de place pour un mélange. L'intérieur reste transparent jusqu'à 60px, et le gris commence d'un coup.

Le gris s'arrête à `5em`, soit 80px. Le dernier `#0000` n'a pas de position. Il serait au bout du rayon, à moins de 1px, il est donc poussé à 80px. Ce bord est net aussi. L'arche fait 160px de large, 80px de haut et 20px d'épaisseur.

### 3. L'arche vient de la tuile du dessus

L'image n'a pas de taille à elle, une tuile est donc aussi grande que la boîte. Sans décalage, l'arche de html serait posée sur le bas du canevas, à y = 300.

`201q` descend la tuile de 189,92px. Son arche arrive à y = 489,92, bien plus bas que le canevas. Mais un fond se répète. Une autre tuile se trouve juste au-dessus, et elle finit là où la première commence : à y = 189,92. C'est son arche qui est sur le canevas.

C'est pareil pour body, 8px plus bas à cause de sa marge : 8 + 121,89 = 129,89.

| | tuile | bas de l'arche sur le canevas | arche suivante, plus bas |
| --- | --- | --- | --- |
| html | 400 × 300px | y = 189,92 | à partir de y = 409,92, hors du canevas |
| body | 384 × 284px | y = 129,89 | à partir de y = 333,89, hors de body |

Le fond de body s'arrête avec sa boîte, à y = 292.

Chaque tuile est aussi large que sa boîte, il y a donc une arche par boîte. Les deux boîtes ont le même milieu, x = 200.

### 4. Une variable, une ou deux valeurs

Dans `var(--a,201q#4A9A86`, tout ce qui suit la virgule est la valeur de repli, utilisée quand `--a` n'existe pas. La parenthèse n'est jamais fermée, mais la fin du code la ferme.

- **Sur html**, il n'y a pas de `--a`. Le navigateur lit `0 201q #4A9A86` : une position, puis une couleur.
- **Sur body**, `--a` vaut `129q`. Le navigateur lit `0 129q` : une position, et c'est tout. La couleur de fond revient à sa valeur par défaut, transparent.

Le vert de html va à tout le canevas. body est peint par-dessus, avec une arche et rien d'autre.

C'est important, car la boîte de body couvre presque tout le canevas. Avec le vert dans `--a` aussi, body cache toute l'arche du bas.

### 5. Transparent aussi à l'intérieur de l'arche

Le haut de l'arche du bas est à l'intérieur de celle du haut, de y = 110 à y = 130. L'arche du haut est celle de body, elle est donc devant. Son intérieur est transparent, et l'arche du bas s'y voit.

Les deux arches ne se touchent pas. Sur la cible, juste au-dessus de y = 130, il y a 7px de vert entre chaque pied de la première arche et la deuxième.

### 6. Sur la cible

| | x | y | y calculé |
| --- | --- | --- | --- |
| arche du haut | 120 à 280 | 50 à 130 | 49,89 à 129,89 |
| arche du bas | 120 à 280 | 110 à 190 | 109,92 à 189,92 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le dégradé est écrit une seule fois pour deux boîtes. Avec un deuxième `background` sur body, et le dégradé rangé dans une variable, la même image prend 131 caractères.
- Une seule variable porte la position et la couleur. Avec une variable pour chacune, la deuxième étant vide sur body, la même image prend 126 caractères. Avec le vert dans une règle à part pour html, elle en prend 133.
- `129q` tout seul suffit à enlever le vert. Avec `129q#4A9A86` (119 caractères), l'arche du bas disparaît, et 4 562 pixels changent.
- Sans variable, `201q#4A9A86` va aux deux boîtes (93 caractères). body cache html, il ne reste qu'une arche, et 7 442 pixels changent.
- Les règles sont imbriquées. Avec `* *{--a:129q}` écrit avant l'autre règle, la même image prend 114 caractères.
- `129q` compte sur la marge par défaut de body. Avec `margin:0` dans la règle imbriquée (121 caractères), l'arche du haut monte de 8px, et 2 880 pixels changent.
- Le premier `0` garde le décalage vertical. Sans lui (110 caractères), la longueur devient la position horizontale, et 17 713 pixels changent : les arches glissent vers la droite, en bas des boîtes.
- Sans l'indication de couleur (107 caractères), le gris commence au centre. Les arches deviennent deux demi-disques pleins, et 10 094 pixels changent.
- Le `0` avant `5em` fait commencer le gris à 60px. Avec `60px` écrit une deuxième fois, la même image prend 115 caractères. Sans rien (110 caractères), la partie transparente fond dans le gris, et 18 740 pixels changent.
- `1q` donne un rayon minuscule, la dernière couleur n'a donc pas besoin de position. Avec `circle` et un `0` à la fin, la même image prend 118 caractères. Avec `circle` et sans ce `0` (116 caractères), le gris s'efface sur une longue distance, et 112 230 pixels changent.
- `#0000` prend 6 caractères de moins que `transparent`. Avec le mot aux deux endroits, la même image prend 124 caractères. Avec le vert comme première couleur (114 caractères), l'arche du haut cache le sommet de celle du bas, et 1 556 pixels changent.
- `5em` prend un caractère de moins que `80px`. Avec `80px`, la même image prend 113 caractères.
- `129q` et `201q` prennent un caractère de moins que `122px` et `190px`. Avec les deux en pixels (114 caractères), 640 pixels changent, tous à moins de 1px des bords des arches.
- Pas d'espace après la parenthèse dans `)0`, ni avant le `#` du vert. Avec un espace, chacun donne la même image en 113 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 122 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 758 pixels diffèrent de la cible. Ils sont tous à moins de 1px des bords des deux arches. Les décalages en `q` n'en expliquent qu'une partie : avec `122px` et `190px`, 450 pixels diffèrent encore.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 8px de haut, et ses tuiles aussi. Elles ne gardent que les pieds de l'arche, et les répètent en deux barres du haut en bas. body n'a plus de hauteur et ne peint rien. 15 324 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
