---
title: "L'anneau est une ombre, le tube est la valeur de secours : un cylindre en 137 caractères"
ref: 2025-02-20
permalink: /fr/2025/02/20/le-tube-est-la-valeur-de-secours/
description: "Comment une seule ligne box-shadow donne à html et à body deux ombres différentes, et dessine le cylindre de la cible CSS Battle du 20 février 2025."
target: /assets/targets/2025-02-20.png
target_url: https://cssbattle.dev/play/zeU7419ICIJhJK3tIIMU
colors: ["#3f4869", "#fbe374", "#9d893a"]
player: gunnar
chars: 137
score: 708.39
match: 100
code: |
   <style>*{background:#3F4869;margin:90 80;*{margin:85 90 5;scale:3 2;border-radius:50%;--s:7q 0 10px#FBE374}box-shadow:0 var(--s,5lh#ca2a
---

La cible du 20 février montre un cylindre vu d'en haut, sur un fond bleu ardoise. Son sommet est une ellipse jaune pâle, avec un trou bleu ardoise plus près du haut que du bas. Sa paroi olive descend jusqu'au bas du canevas. Gunnar Bittersmann dessine le jaune et l'olive avec une seule ligne `box-shadow`, partagée par html et body. Une variable CSS donne à body sa propre ombre. html n'a pas cette variable, il prend donc la valeur de secours.

Les **Couleurs pédagogiques** distinguent les deux boîtes et leurs ombres. La **Vue large** montre où part l'olive sans le caractère invisible au début du code.

{% include animations/2025-02-20.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                              /* du texte : body n'est pas vide */
<style>
* {                                 /* html et body */
  background: #3F4869;              /* le canevas, et le trou */
  margin: 90 80;                    /* html : 240 × 120px */
  * {                               /* body */
    margin: 85 90 5;                /* 60 × 30px */
    scale: 3 2;                     /* 180 × 60px à l'écran */
    border-radius: 50%;             /* une ellipse */
    --s: 7q 0 10px#FBE374           /* l'ombre jaune */
  }
  box-shadow: 0 var(--s,5lh#ca2a    /* ou l'ombre olive */
```

## Comment ça marche

### 1. Deux boîtes faites de marges

Le code commence par un espace insécable. C'est du texte, le navigateur ouvre donc body pour lui, et `<style>` se retrouve dans body. head et style ne s'affichent pas. Il reste deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux. Le `*` imbriqué veut dire `* *`, un élément placé dans un autre : il vise body, mais pas html. body reçoit ainsi ses propres marges.

Aucune boîte n'a de largeur ni de hauteur. La page n'a pas de doctype, elle est donc en mode quirks : html remplit la hauteur de la fenêtre, body remplit celle de html, et chacun retire ses marges.

| | largeur | hauteur | position |
| --- | --- | --- | --- |
| html | 400 − 2 × 80 = 240px | 300 − 2 × 90 = 120px | x de 80 à 320, y de 90 à 210 |
| body | 240 − 2 × 90 = 60px | 120 − 85 − 5 = 30px | x de 170 à 230, y de 175 à 205 |

### 2. Une ligne, deux ombres

Les deux boîtes reçoivent la même déclaration :

```css
box-shadow: 0 var(--s,5lh#ca2a
```

`var(--s,5lh#ca2a)` veut dire : la valeur de `--s`, ou `5lh#ca2a` s'il n'y a pas de `--s`. Le navigateur ferme lui-même la parenthèse à la fin du code.

- **Sur html**, il n'y a pas de `--s`. Le navigateur lit `0 5lh#ca2a` : une ombre descendue de 5 lignes, sans flou ni étalement.
- **Sur body**, la règle imbriquée définit `--s`. Le navigateur lit `0 7q 0 10px#FBE374` : une ombre descendue de 7q, sans flou, avec un étalement de 10px.

Une variable passe du parent à l'enfant, jamais dans l'autre sens. Le `--s` de body n'arrive donc pas à html. Le premier `0`, le décalage horizontal, est le même pour les deux ombres : il reste en dehors de la variable.

### 3. La paroi olive

`lh` est la hauteur d'une ligne de texte, elle dépend donc de la police. Dans mon Chrome, elle fait 18px, et 5lh font 90px. L'ombre de html va de y = 180 à y = 300, le bas du canevas.

Une ombre n'est jamais peinte sous sa propre boîte, même transparente. html s'arrête à y = 210, l'olive ne commence donc que là.

`#ca2a` est l'abrégé de `#ccaa22aa`. Les deux derniers chiffres sont l'opacité : 170 sur 255, soit deux tiers. Sur le bleu ardoise, cela donne `#9d893a`, l'olive que je mesure dans mon rendu. Dans la cible, c'est `#9c8a39`, à un niveau près sur chaque canal.

### 4. L'anneau jaune

`border-radius:50%` fait de body une ellipse de 60 × 30px, et son ombre est aussi une ellipse. L'étalement ajoute 10px de chaque côté : 80 × 50px. Puis l'ombre descend de 7q. Un `q` est un quart de millimètre, 7q font donc 6,61px.

`scale:3 2` rend body trois fois plus large et deux fois plus haut, à partir de son centre, en (200 ; 190). L'ombre suit :

| | avant | après `scale` |
| --- | --- | --- |
| body | 60 × 30px | 180 × 60px |
| ombre | 80 × 50px | 240 × 100px |
| étalement, sur les côtés | 10px | 30px |
| étalement, en haut et en bas | 10px | 20px |
| descente | 6,61px | 13,23px |

Un seul étalement donne donc un anneau plus large sur les côtés, et l'ellipse a la largeur de html. Le trou est body lui-même. L'ombre descend et body ne bouge pas : il reste environ 6,8px de jaune au-dessus du trou, et 33,2px en dessous.

### 5. Pourquoi le trou a besoin d'un fond

Le jaune n'est pas peint sous body. Mais le trou descend jusqu'à y = 220, et l'olive de html commence à y = 210. Avec un body transparent, de l'olive se voit au bas du trou. Le fond de body a la couleur du canevas, et il le cache.

Le fond de html couvre tout le canevas.

### 6. À quoi sert l'espace insécable

Sans lui, `<style>` va dans head, et body est vide. Quand rien ne sépare la marge du haut et la marge du bas d'une boîte, elles peuvent fusionner, et la plus grande l'emporte. Ici, 85px et 5px deviennent 85px.

body ne bouge pas. Mais sous lui, html a maintenant 85px et non 5px : 85 + 30 + 85 = 200px de haut, et c'est ce que je mesure. L'olive ne commence qu'à y = 290, et presque tout sort du canevas. Avec d'autres marges pour body, le calcul reste juste : `60 90 5` donne 60 + 55 + 60 = 175px. Et `height:30` sur body, sans l'espace insécable, redonne la même image.

### 7. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| anneau, en x | 80 à 320 | 80 à 320 |
| anneau, en y | 153,2 à 253,2 | 153 à 253 |
| trou, en x | 110 à 290 | 110 à 290 |
| trou, en y | 160 à 220 | 160 à 220 |
| paroi, en x | 80 à 320 | 80 à 320 |

Un détail diffère. L'anneau est le plus large à y = 203, et l'olive ne commence qu'à y = 210. Entre les deux, le bord de l'ellipse rentre d'environ 1px, et on y voit du bleu ardoise. Dans la cible, ce mince écart est olive.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel. Quand je compte des pixels, je laisse de côté les écarts d'un seul niveau sur 255, qui ne se voient pas.

- La variable évite un second `box-shadow`. Avec un par boîte, la même image prend 138 caractères.
- Le `0` commun reste en dehors de la variable. Écrit dans les deux valeurs, `--s:0 7q…` et `var(--s,0 5lh…`, la même image prend 139 caractères.
- La règle imbriquée vient en premier. Avec `box-shadow` avant elle, il faut fermer `var(` et ajouter un `;`, pour un seul `}` de moins : 138 caractères pour la même image.
- `--s` doit être sur body. Sur html, body en hérite, les deux boîtes ont une ombre jaune, et 17 711 pixels changent, pour 137 caractères aussi.
- Imbriquer est plus court que deux règles côte à côte. Avec `* *{` après la première règle, la même image prend 140 caractères.
- `scale` avec deux valeurs rend l'anneau inégal. Avec `scale:3` (135 caractères), les ellipses sont trop hautes, et 13 003 pixels changent.
- `50%` donne une ellipse. Avec `1in`, aussi court, les bouts de body sont des demi-cercles avant l'agrandissement, le haut et le bas restent plats, et 3 993 pixels changent.
- `5lh` prend un caractère de moins que `90px`, pour la même image. Un pixel de moins, `89px`, laisse une ligne bleu ardoise en bas.
- `7q` prend un caractère de moins que `7px`, et il est plus proche de la cible. Avec `7px`, 951 pixels changent.
- `#ca2a` contient une opacité, et prend deux caractères de moins que l'opaque `#9d893a`, pour la même image.
- Le fond est sur les deux boîtes. Sur html seul, avec `&{background:#3F4869}` (139 caractères), l'olive se voit dans le trou, et 987 pixels changent.
- L'espace insécable compte pour un caractère. Sans lui (136 caractères), ou avec un espace normal (137 caractères), 11 573 pixels changent. Écrit `&nbsp;`, il donne la même image en 142 caractères, et un `<br>` à sa place en prend 140.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 147 caractères.
- Pas d'espace avant le `#` des ombres. Chaque espace coûterait un caractère.
- Rien n'est fermé à la fin, pas même `var(`. Avec `)}</style>` en plus, la même image prend 147 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 087 pixels diffèrent de la cible de plus d'un niveau. Ils sont tous sur les bords des deux ellipses, à moins de 1px de la courbe. La paroi olive est partout à un niveau près, ce qui ne se voit pas.

Si l'olive a presque disparu, vérifiez que votre éditeur a gardé l'espace insécable. S'il s'arrête avant le bas du canevas, regardez la hauteur d'une ligne dans votre police : 5lh doivent faire au moins 90px.

La page ne doit pas non plus avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 51 537 pixels changent. Ajouter `px` ne suffit pas : body n'a plus que la hauteur de sa ligne de texte, 18px dans mon Chrome, et 11 947 pixels changent. Avec en plus `height:120px` sur html et `height:30px` sur body, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
