---
title: "Un point écrit deux fois : un nœud papillon en 155 caractères"
ref: 2025-09-28
permalink: /fr/2025/09/28/un-point-ecrit-deux-fois/
description: "Comment une bordure étirée, deux p et un polygone qui passe deux fois par le même point dessinent le nœud papillon blanc de la cible CSS Battle du 28 septembre 2025."
target: /assets/targets/2025-09-28.png
target_url: https://cssbattle.dev/play/qVS4RQQTFZPZVXvx5e8S
colors: ["#ea9a52", "#6255aa", "#ffffff"]
player: gunnar
chars: 155
score: 691.3
match: 100
code: |
  <p><p><style>&{border:35vw solid#EA9A52;scale:1 6}p{+p{scale:-1}border:11q solid#6255AA;margin:-8-98-20;clip-path:polygon(30%0,70%0,50%8q,30%0,30%5vw,3%50%
---

La cible du 28 septembre montre un nœud papillon blanc sur un fond orange. Quatre triangles violets l'entourent : un en haut, un en bas et un plus grand de chaque côté. Gunnar Bittersmann ne peint jamais le blanc : c'est la page nue, vue par un trou dans la bordure orange de html. Deux p dessinent les triangles, deux chacun, avec un seul polygone qui passe deux fois par le même point.

Les **Couleurs pédagogiques** permettent de distinguer les deux p, et la **Vue large** montre la bordure de html qui dépasse du canevas.

{% include animations/2025-09-28.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* triangles du haut et de gauche */
<p>                             /* triangles du bas et de droite */
<style>
& {                             /* html */
  border: 35vw solid#EA9A52;    /* 140px : laisse un trou de 120 × 20px */
  scale: 1 6                    /* le trou passe à 120 × 120px */
}
p {
  + p {
    scale: -1                   /* le second p, tourné d'un demi-tour */
  }
  border: 11q solid#6255AA;     /* 10px en haut et en bas */
  margin: -8-98-20;             /* 300px de large, un p sur l'autre */
  clip-path: polygon(
    30%0, 70%0, 50%8q,          /* triangle du haut */
    30%0, 30%5vw, 3%50%         /* retour au premier point, triangle de gauche */
```

## Comment ça marche

### 1. Une bordure avec un trou

Ici, `&` vise html. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit la fenêtre : 400 × 300px, bordure comprise.

`35vw` fait 35 % de 400px : 140px. La bordure prend 140px de chaque côté. À l'intérieur, il reste 400 − 2 × 140 = 120px de large et 300 − 2 × 140 = 20px de haut.

`scale:1 6` garde la largeur et multiplie la hauteur par 6, depuis le centre de html. Le trou passe à 120 × 120px. Il va de x = 140 à x = 260 et de y = 90 à y = 210. html va de y = -750 à y = 1050, sa bordure couvre donc tout le reste du canevas.

### 2. Le blanc est la page nue

Aucune boîte n'a de fond. Dans le trou, c'est la page elle-même qu'on voit, et elle est blanche. Je l'ai vérifié de deux façons : avec `background:red` sur html, le nœud papillon devient rouge. Et quand je place la page dans un cadre sur un fond vert, il devient vert.

### 3. Deux p au même endroit

Le premier p est fermé par le second. La balise `<style>` se retrouve dans le second p. Elle n'est pas affichée, elle ne prend donc pas de place, et les deux p sont vides.

Un p vide n'a pas de hauteur, mais ses bordures en ont une. `11q` fait 10,39px, et Chrome en fait une bordure de 10px. La bordure du haut et celle du bas se touchent : à elles deux, elles font un bloc plein de 20px de haut. L'étirement de html le porte à 120px, comme le trou.

Les trois valeurs de `margin:-8-98-20` ont chacune un rôle :

- body a une marge de 8px. Le `-8` l'annule en haut, et p commence en haut du trou ;
- body fait 120 − 2 × 8 = 104px de large. Les `-98` sur les côtés donnent 104 + 2 × 98 = 300px ;
- le `-20` du bas correspond à la hauteur de p. Le second p remonte d'autant, et tombe pile sur le premier.

Sur le canevas, les deux p vont de x = 50 à x = 350 et de y = 90 à y = 210.

### 4. Un polygone, deux triangles

Le polygone a six points. Dans p, les pourcentages se comptent sur 300px de large et 20px de haut. Toutes les hauteurs sont ensuite multipliées par 6.

| | point | sur le canevas |
| --- | --- | --- |
| 1 | `30%0` | (140 ; 90) |
| 2 | `70%0` | (260 ; 90) |
| 3 | `50%8q` | (200 ; 135,35) |
| 4 | `30%0` | (140 ; 90) |
| 5 | `30%5vw` | (140 ; 210) |
| 6 | `3%50%` | (59 ; 150) |

Les points 1, 2 et 3 font le triangle du haut. Le point 4 reprend le point 1 : le premier triangle est fermé. De là, les points 5 et 6 font le triangle de gauche, et le polygone se ferme tout seul. Les deux triangles ne se touchent qu'en (140 ; 90), et rien n'est peint entre eux.

### 5. Un demi-tour pour les deux autres

Dans la règle de p, `+p` vise un p qui vient juste après un autre p : le second. `scale:-1` le retourne de gauche à droite et de haut en bas, ce qui fait un demi-tour. Il tourne autour de son propre centre, (200 ; 150), qui est aussi le centre du canevas.

Il reste donc à sa place. Son triangle du haut passe en bas, avec la pointe à y = 164,65, et son triangle de gauche passe à droite, avec la pointe à x = 341.

Sur la cible, je mesure :

| | base | pointe |
| --- | --- | --- |
| triangle du haut | y = 90, de x = 140 à 260 | (200 ; 135) |
| triangle du bas | y = 210, de x = 140 à 260 | (200 ; 165) |
| triangle de gauche | x = 140, de y = 90 à 210 | (60 ; 150) |
| triangle de droite | x = 260, de y = 90 à 210 | (340 ; 150) |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Sans le second `30%0` (150 caractères), le tracé va tout droit du point 3 au point 5. Le violet déborde dans le nœud papillon, il ne reste qu'une fine bande blanche, et 7 382 pixels changent.
- Grâce à `scale:1 6`, une seule épaisseur de bordure suffit pour les deux sens, et les autres valeurs restent courtes. Sans lui, il faut `border-width:90 140` sur html, une bordure de `64q` sur p, une marge de `-120`, et `48q` et `30vw` dans le polygone. Cela prend 163 caractères, et 82 pixels changent encore sur les bords des triangles.
- Si je retire seulement `;scale:1 6` (145 caractères), le trou et les triangles font 20px de haut, et 21 480 pixels changent.
- Le second p économise des points. J'ai aussi écrit les quatre triangles en un seul polygone de 12 points, sur un seul p. Cela prend 177 caractères, et 219 pixels changent encore sur les bords.
- Sans `+p{scale:-1}` (143 caractères), le second p redessine les deux mêmes triangles, au même endroit. 8 121 pixels changent.
- `scale:-1` prend cinq caractères de moins que `rotate:180deg`, qui donne la même image en 160 caractères.
- `+p` est imbriqué dans la règle de p. Avec `p+p{scale:-1` dans une règle à part, à la fin, la même image prend 157 caractères.
- Sans le `-20` (152 caractères), le second p se retrouve 72px plus bas que le premier, html grandit, et 24 216 pixels changent.
- Avec une marge du haut de `0` au lieu de `-8` (154 caractères), les deux p descendent de 48px, soit 6 × 8. 23 572 pixels changent.
- `5vw` fait 20px, toute la hauteur de p. C'est un caractère de moins que `100%` ou `20px`. `35vw` en prend aussi un de moins que `140px`, et `11q` un de moins que `10px`. Chacune de ces valeurs donne la même image en 156 caractères.
- Les signes moins séparent les marges : `-8-98-20` se passe d'espaces et d'unités. En mode quirks, ces nombres sont lus en pixels. Avec `px`, il faut remettre les espaces, et la même image prend 163 caractères.
- Pas d'espace après les `%` du polygone. Avec ces espaces, la même image prend 161 caractères.
- Pas d'espace avant le `#` des deux bordures. Avec ces espaces, la même image prend 157 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 165 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 803 pixels diffèrent de la cible. Ils sont tous à moins de 1px des bords obliques des triangles. Les bords horizontaux et verticaux sont identiques. Les pointes des triangles de côté sont à x = 59 et x = 341 dans mon rendu, et à x = 60 et x = 340 sur la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 36 851 pixels changent. Ajouter `px` ne suffit pas : html fait 288px de haut au lieu de 300px, les deux p ne sont plus alignés avec le trou, et 22 268 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
