---
title: "Deux zéros et demi : le nombre 500 en 139 caractères"
ref: 2024-11-08
permalink: /fr/2024/11/08/deux-zeros-et-demi/
description: "Comment un seul dégradé en em, sur html, body et un img vide, dessine le fond, les anneaux et la barre de la cible CSS Battle du 8 novembre 2024."
target: /assets/targets/2024-11-08.png
target_url: https://cssbattle.dev/play/tntyBvRBBvtnvqpI1Dim
colors: ["#fade8b", "#61a74e"]
player: selenit
chars: 139
score: 706.34
match: 100
code: |
  <img><style>*{*{margin:0 5%0 80;*{padding:5%30;margin:60 0}font:5%a}background:100%/40%radial-gradient(1q,#FADE8B 19em,#61A74E 0 60px,#0000
---

La cible du 8 novembre montre le nombre 500 en vert sur un fond jaune pâle. Les deux zéros sont des anneaux épais qui se touchent. Le 5 est la moitié droite du même anneau, sous une barre. Ilya Streltsyn peint une rangée d'anneaux où il y a la place pour deux et demi : le demi-anneau fait le bas du 5. Le même dégradé donne aussi le jaune uni de html et la barre verte d'un img vide, parce que la police est 20 fois plus petite à chaque niveau.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2024-11-08.html lang=page.lang %}

## Le code, aéré

```css
<img>                          /* pas de src : une boîte vide */
<style>
* {                            /* html, body et img */
  * {                          /* body et img */
    margin: 0 5%0 80;          /* body : 300 × 300px */
    * {                        /* img */
      padding: 5%30;           /* 60 × 30px, la barre */
      margin: 60 0             /* 60px plus bas, contre le bord gauche de body */
    }
    font: 5%a                  /* 0,8px sur body, 0,04px sur img */
  }
  background:
    100% / 40%                 /* des tuiles alignées à droite */
    radial-gradient(
      1q,                      /* un cercle */
      #FADE8B 19em,            /* jaune : 304px, 15,2px, puis 0,76px */
      #61A74E 0 60px,          /* vert jusqu'à 60px */
      #0000                    /* transparent après */
```

## Comment ça marche

### 1. Trois boîtes

Le navigateur ajoute html, head et body. La balise `<img>` ouvre body, et la balise `<style>` vient après, dans body elle aussi. head et style ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre.

Chaque `*` imbriqué descend d'un niveau. Le premier vise tout, le deuxième laisse html de côté, le troisième laisse aussi body de côté. La page n'a pas de doctype, elle est donc en mode quirks : une marge ou un padding sans unité est en pixels, et html et body remplissent la hauteur disponible.

- html fait tout le canevas.
- body a 80px à gauche, et 5 % de 400px, soit 20px, à droite.
- img n'a pas de `src`, il n'a donc pas de contenu. C'est son padding qui lui donne sa taille : 5 % des 300px de body, soit 15px, en haut et en bas, et 30px de chaque côté.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 80 à 380 | 0 à 300 | 300 × 300px |
| img | 80 à 140 | 60 à 90 | 60 × 30px |

### 2. 20 fois plus petit à chaque niveau

La déclaration `font` est dans la deuxième règle, elle s'applique donc à body et à img. Une taille de police en % se compte sur la police du parent. html garde les 16px du navigateur, et chaque niveau prend 5 % du précédent :

| | taille de police | `19em` |
| --- | --- | --- |
| html | 16px | 304px |
| body | 5 % de 16 = 0,8px | 15,2px |
| img | 5 % de 0,8 = 0,04px | 0,76px |

Mon Chrome annonce une police de 6px sur body et sur img, son minimum. Les `em` du dégradé suivent quand même la vraie taille : dans les styles calculés, je lis 304px, 15,2px et 0,76px.

`font` demande aussi un nom de police. Ici, c'est `a`. Aucune police n'a besoin de porter ce nom.

### 3. html : pas de place pour le vert

`40%` est la largeur d'une tuile : 160px sur html. La hauteur manque, et un dégradé n'a pas de taille à lui. La tuile prend donc toute la hauteur, 300px.

Les coins de cette tuile sont à 170px de son centre. Le jaune va jusqu'à 304px. Il remplit toute la tuile, et le vert n'apparaît jamais. Le fond de html va à tout le canevas, qui est donc entièrement jaune.

### 4. body : un anneau

Sur body, une tuile fait 40 % de 300px, soit 120px de large. Le jaune s'arrête à 15,2px : c'est le trou. Le vert a deux positions, `0` et `60px`. Le `0` est avant 15,2px, le navigateur le ramène donc à cet endroit, et le bord est net. Le vert va ensuite jusqu'à 60px, la moitié de la largeur de la tuile. C'est pour cela que les anneaux se touchent.

Après vient `#0000`, qui est transparent. Le jaune de html se voit autour des anneaux. Dans les trous, body peint son propre jaune.

### 5. Deux tuiles et demie

`100%` place une tuile contre le bord droit de body, de x = 260 à x = 380. Le fond se répète vers la gauche. Une deuxième tuile va de 140 à 260. La troisième irait de 20 à 140, mais body commence à x = 80 : il coupe la tuile en plein milieu. 300 / 120 = 2,5.

La position verticale manque, elle est donc centrée. Les centres des anneaux sont à y = 150.

### 6. img : le trou se referme

img fait 60px de large, ses tuiles font donc 24px de large et 30px de haut. Là aussi, il y a la place pour deux tuiles et demie. Leurs coins sont à 19,2px du centre. Le vert va jusqu'à 60px, et il les remplit.

Le jaune s'arrête à 0,76px. Dans mon Chrome, il reste un point de 4 pixels au milieu de chaque tuile entière, et 2 pixels dans la demi-tuile. La cible n'a pas ces 10 pixels : sa barre est d'un vert uni.

### 7. Sur la cible

| | x | y |
| --- | --- | --- |
| barre | 80 à 140 | 60 à 90 |
| demi-anneau | 80 à 140 | 90 à 210 |
| premier zéro | 140 à 260 | 90 à 210 |
| second zéro | 260 à 380 | 90 à 210 |
| trous des zéros | 185 à 215, 305 à 335 | 135 à 165 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé peint trois choses. Avec du jaune sur html, le dégradé sur body seulement, du vert sur img et `4mm` pour le trou, il n'y a plus de police, mais le code prend 168 caractères. 30 pixels changent : les 10 pixels jaunes de la barre deviennent verts, et 20 sont sur les bords des trous.
- Ce sont les `em` qui donnent les trois tailles. Avec `4mm` à la place de `19em` (138 caractères), le rayon fait 15,1px partout. html a lui aussi des anneaux, sur un canevas blanc, et 91 198 pixels changent.
- Le `%` fait la différence entre body et img. Avec `font:.8px a` (142 caractères), les deux ont le même `em`. Les trous de la barre prennent le rayon de ceux des anneaux, plus d'une demi-tuile, et 1 610 pixels changent.
- Le nom de la police prend un caractère. Sans lui (138 caractères), la déclaration n'est pas valide, tout est jaune, et 28 220 pixels changent. Avec `font-size:5%`, la même image prend 143 caractères.
- `1q` sert à deux choses. Il donne un cercle : sans lui (136 caractères), les anneaux sont de hautes ellipses, et 62 630 pixels changent. C'est aussi un tout petit rayon, et `#0000`, qui n'a pas de position, arrive au bout de ce rayon. C'est avant 60px, il est donc ramené à 60px, et le bord extérieur est net. Avec `circle` (143 caractères), le vert s'efface peu à peu, et 59 940 pixels changent. Avec `circle` et `#0000 0`, la même image prend 145 caractères.
- Le `0` après le vert vaut ses deux caractères. Sans lui (137 caractères), le jaune se fond dans le vert, et 28 120 pixels changent.
- `#0000` est plus court que le jaune. Avec `#FADE8B` à la fin, la même image prend 141 caractères. Sans rien (133 caractères), le vert remplit body, et 59 940 pixels changent.
- `100%` met le demi-anneau à gauche. Avec `0` (136 caractères), il passe à droite, et 15 680 pixels changent.
- `40%` suit la boîte. Avec `120px` (142 caractères), les anneaux ne changent pas, mais img montre la moitié d'une tuile de 120px. Les coins droits de la barre sont coupés, deux de ses points disparaissent, et 26 pixels changent.
- Les `5%` à droite de body règlent aussi la taille des tuiles. Avec `0` (139 caractères aussi), body fait 320px de large et ses tuiles 128px. Les anneaux ne se touchent plus, le dernier va jusqu'à x = 396, et 6 813 pixels changent.
- `<img>` est en ligne, et c'est son padding qui fait sa largeur. Avec `<p>` (137 caractères), la barre est aussi large que body, et 7 146 pixels changent. Avec `width:60;height:30` à la place du padding (145 caractères), Chrome dessine aussi le cadre gris d'une image manquante, et 176 pixels changent.
- Un `%` termine un nombre, il n'y a donc besoin de rien après. Avec des espaces dans `5%0`, `5%30`, `5%a` et après `40%`, la même image prend 143 caractères. `20 0 80` et `15 30` prennent un caractère de plus que `5%0 80` et `5%30`.
- Les règles sont imbriquées. Avec `* *{`, `* * *{` et `*{` écrites l'une après l'autre, la même image prend 145 caractères.
- Le dégradé vient en dernier, sa parenthèse reste donc ouverte. Avec le fond en premier, la même image prend 140 caractères.
- Les marges et le padding n'ont pas d'unité. Avec `px`, la même image prend 145 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 149 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 627 pixels diffèrent de la cible. 10 d'entre eux sont les pixels jaunes de la barre : avec un img d'un vert uni, ils disparaissent et rien d'autre ne change. Les 617 autres sont sur les bords des anneaux et de leurs trous, à moins de 1px des cercles. Mon rendu n'a que deux couleurs, alors que la cible a des teintes intermédiaires sur ses courbes. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 30 060 pixels changent. Ajouter `px` ne suffit pas : les anneaux montent jusqu'à y = 16, par-dessus la barre, et 36 419 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
