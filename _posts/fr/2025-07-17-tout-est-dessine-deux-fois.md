---
title: "Tout est dessiné deux fois, dont une hors de vue : deux rectangles bleus en 128 caractères"
ref: 2025-07-17
permalink: /fr/2025/07/17/tout-est-dessine-deux-fois/
description: "Comment une seule liste de six ombres sur body dessine deux rectangles bleu clair et deux L blancs, et pourquoi la même liste sur html reste hors de vue, dans la cible CSS Battle du 17 juillet 2025."
target: /assets/targets/2025-07-17.png
target_url: https://cssbattle.dev/play/zm1omIB70COQnFWceuh8
colors: ["#6592cf", "#fff", "#243d83"]
player: h_blierzt
chars: 128
score: 718.1
match: 100
code: |
  <stylE>*{margin:60 85 30 65;color:243D83;box-shadow:inset 2in 0#6592CF,-64q -64q,64q 64q,0 0 0 3vw#fff,5ch -64q#6592CF,0 0 0 9in
---

La cible du 17 juillet montre deux rectangles bleu clair sur un fond bleu marine. Ils ont la même taille et se chevauchent en diagonale. Un L blanc entoure le coin en bas à gauche de celui de devant, et un autre L blanc entoure son coin en haut à droite, par-dessus celui de derrière. H_Bliertz dessine tout avec six ombres sur body, fond compris. La règle s'applique aussi à html, qui peint une version plus grande du même dessin, mais la dernière ombre de body la recouvre.

Les **Couleurs pédagogiques** permettent de distinguer les ombres bleu marine du fond.

{% include animations/2025-07-17.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                          /* html, et body à l'intérieur */
  margin: 60 85 30 65;       /* html : 250 × 210px, body : 100 × 120px */
  color: 243D83;             /* bleu marine, pour les ombres sans couleur */
  box-shadow:
    inset 2in 0#6592CF,      /* 192px de large : remplit body */
    -64q -64q,               /* bleu marine, coupe le haut gauche du cadre */
    64q 64q,                 /* bleu marine, coupe son bas droit */
    0 0 0 3vw#fff,           /* cadre blanc, 12px d'épaisseur */
    5ch -64q#6592CF,         /* le rectangle de derrière */
    0 0 0 9in                /* bleu marine, 864px tout autour : le fond */
```

## Comment ça marche

### 1. Les marges s'additionnent

`*` vise tous les éléments. Ici, deux d'entre eux ont une boîte à l'écran : html et body. Ils reçoivent les mêmes marges, et body est dans html, donc sa position est la somme des deux :

- à gauche : 65 + 65 = 130px ;
- en haut : 60 + 60 = 120px ;
- à droite : 85 + 85 = 170px ;
- en bas : 30 + 30 = 60px.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les marges sans unité sont des pixels, et html et body remplissent la hauteur disponible, moins leurs marges.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 65 à 315 | 60 à 270 | 250 × 210px |
| body | 130 à 230 | 120 à 240 | 100 × 120px |

### 2. Le rectangle de devant est une ombre intérieure

`inset 2in 0` décale l'ombre intérieure de 2in vers la droite : elle peint donc une bande le long du bord gauche de la boîte. Cette bande peut faire jusqu'à 192px de large. body ne fait que 100px de large, il est donc rempli d'un côté à l'autre.

### 3. Deux copies bleu marine coupent le cadre blanc

`0 0 0 3vw#fff` n'a ni décalage ni flou, seulement un étalement : 3 % de 400px, soit 12px. Cela fait un cadre blanc tout autour de body.

`-64q -64q` et `64q 64q` sont deux copies de body, l'une décalée vers le haut et la gauche, l'autre vers le bas et la droite. Un q est un quart de millimètre, donc 64q font 16mm, soit 60,47px. Ces deux ombres n'ont pas de couleur à elles, elles prennent donc celle de `color`, le bleu marine. `243D83` n'a pas de `#` : le mode quirks l'accepte.

La première ombre d'une liste est peinte au-dessus. Les deux copies bleu marine viennent avant le cadre blanc, elles cachent donc son coin en haut à gauche et son coin en bas à droite. Il reste deux L, aux deux autres coins.

Une ombre extérieure n'est jamais peinte sous sa propre boîte : les copies bleu marine ne touchent donc pas au rectangle de devant.

### 4. Le rectangle de derrière passe sous le cadre

`5ch -64q#6592CF` est encore une copie de body, en bleu clair. `5ch` fait cinq fois la largeur d'un 0 : 40px dans mon Chrome. La copie part de 40px vers la droite et de 60,47px vers le haut. Elle vient après le cadre blanc dans la liste, donc le L en haut à droite reste visible par-dessus.

### 5. Le fond cache le dessin de html

`0 0 0 9in` est la dernière ombre, donc la plus basse. Elle s'étale de 864px de chaque côté de body et couvre tout le canevas, en bleu marine.

html a les mêmes six ombres. Sa boîte est plus grande, ses rectangles le sont donc aussi. Mais body est peint après html : sa dernière ombre couvre tout ce qui est hors de body, et son ombre intérieure couvre le dedans. Quand je mets les six ombres de html en rouge, aucun pixel ne change. Quand je retire plutôt celles de body, la version de html apparaît, et 52 075 pixels changent.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| rectangle de devant | 130 à 230 | 120 à 240 | 100 × 120px |
| rectangle de derrière | 170 à 270 | 60 à 180 | 100 × 120px |
| L en bas à gauche | 118 à 190 | 180 à 252 | 72 × 72px, 12px d'épaisseur |
| L en haut à droite | 170 à 242 | 108 à 180 | 72 × 72px, 12px d'épaisseur |

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change du tout.

- `*` partage les marges entre deux boîtes, et `60 85 30 65` n'a que des nombres à deux chiffres. Pour html seul, avec `&{margin:30%170 60 130`, la même image prend 130 caractères.
- `color:243D83;` fait 13 caractères et sert à trois ombres. Avec `#243D83` sur chacune des trois à la place, la même image prend 136 caractères. Sans aucune couleur, les trois ombres deviennent noires, et 98 044 pixels changent.
- Pas de `#` dans `color`. Avec lui, la même image prend 129 caractères.
- `64q` fait 3 caractères, `60px` en fait 4, et cette valeur sert cinq fois. Avec `60px`, le code prend 133 caractères. Les copies bougent de moins d'un demi-pixel, et 176 pixels changent.
- `3vw` au lieu de `12px`, et `5ch` au lieu de `40px` : un caractère de moins à chaque fois. Avec l'une ou l'autre des deux valeurs plus longues, la même image prend 129 caractères.
- L'ordre compte. Avec le cadre blanc avant les deux copies bleu marine, il reste entier, et 2 688 pixels changent. Avec le rectangle de derrière avant le cadre, le L en haut à droite disparaît, et 1 584 pixels changent. Avec `0 0 0 9in` juste après l'ombre intérieure, elle couvre les quatre autres, et 10 132 pixels changent.
- L'étalement doit atteindre le bord droit du canevas, à 170px de body. `9in` va bien au-delà. Avec `1in`, soit 96px, la version de html se voit autour, et 5 237 pixels changent.
- L'ombre intérieure doit faire au moins 100px de large. Avec `1in`, une bande de 4px reste blanche à droite du rectangle de devant : 480 pixels.
- Pas d'espace avant un `#`. Avec un espace devant chacun des trois, la même image prend 131 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 136 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 137 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les formes sont au même endroit que sur la cible, mais 1 394 pixels diffèrent de plus de 8 niveaux. Ils sont tous à 5px au plus du bord d'une forme. Les couleurs de l'image cible y varient un peu, alors que les miennes sont unies. Le bleu marine de la cible est aussi légèrement différent : `#253d83` dans le coin de l'image, alors que le code dit `#243D83`.

Quelques-uns de ces pixels viennent des 64q. La cible place le haut du rectangle de derrière à y = 60. Le mien commence 0,47px plus haut, donc la rangée y = 59 est un mélange des deux bleus, sur 100 pixels. Avec `60px` à la place de `64q`, cette rangée n'a plus que 4 pixels différents, et le total descend à 1 259.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et toute l'image change. Ajouter `px` et `#` ne suffit pas : body ne remplit plus la hauteur, sa boîte fait 0px de haut, et 21 880 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
