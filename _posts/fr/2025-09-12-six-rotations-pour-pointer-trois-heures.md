---
title: "Six rotations pour pointer trois heures : une horloge en 199 caractères"
ref: 2025-09-12
permalink: /fr/2025/09/12/six-rotations-pour-pointer-trois-heures/
description: "Comment un seul dégradé radial, vu à travers quatre bandes tournées, et l'ombre d'une image vide dessinent l'horloge de la cible CSS Battle du 12 septembre 2025."
target: /assets/targets/2025-09-12.png
target_url: https://cssbattle.dev/play/S777cDYs3i8iZJ2UqSNJ
colors: ["#f3da7a", "#d24444"]
player: beo
chars: 199
score: 660.03
match: 100
code: |
  <dl><dl><dl><dl><img><style>img{padding:30 40;translate:-75q;box-shadow:5vw 5vw#F3DA7A}&,dl{background:radial-gradient(1q,#D24444 7.2em,#F3DA7A 0 143q,#D24444);*{height:20;font:14q'';offset:ray(45deg
---

La cible du 12 septembre montre une horloge jaune pâle sur un fond rouge : un anneau, huit graduations et deux aiguilles à angle droit. Beo emboîte six boîtes, et chacune tourne de 45° dans la précédente. Un seul dégradé radial dessine l'anneau sur html, puis les graduations sur quatre bandes fines. La sixième boîte est une image vide, et son ombre fait les aiguilles.

Les **Couleurs pédagogiques** permettent de distinguer les quatre bandes, et la **Vue large** montre où elles dépassent du canevas.

{% include animations/2025-09-12.html lang=page.lang %}

## Le code, aéré

```css
<dl><dl><dl><dl><img>          /* cinq boîtes, l'une dans l'autre */
<style>
img {
  padding: 30 40;              /* avec les 20px de haut : 80 × 80px */
  translate: -75q;             /* recule de 70,9px, sur l'axe du dernier dl */
  box-shadow: 5vw 5vw#F3DA7A   /* les aiguilles */
}
&, dl {                        /* html et les quatre dl */
  background:
    radial-gradient(
      1q,                      /* un cercle minuscule */
      #D24444 7.2em,           /* rouge jusqu'à 115,2px sur html, 95,2px sur dl */
      #F3DA7A 0 143q,          /* jaune jusqu'à 135,1px */
      #D24444                  /* puis rouge */
    );
  * {                          /* body, les quatre dl et img */
    height: 20;
    font: 14q'';               /* 1em = 13,2px */
    offset: ray(45deg          /* centré, puis tourné */
```

## Comment ça marche

### 1. html fait l'anneau

`&` vise html, et son fond remplit le canevas. Le dégradé est rouge jusqu'à `7.2em`. Sur html, 1em fait 16px : 7,2 × 16 = 115,2px. Il est ensuite jaune jusqu'à `143q`, soit 135,1px, puis de nouveau rouge.

Le `0` devant `143q` veut dire « pas avant l'arrêt précédent ». Le jaune commence juste là où le rouge finit, le bord est donc net. Le dernier rouge n'a pas de position : il se place à 100 %, au bout du cercle de `1q`. C'est à moins de 1px du centre, il est donc repoussé à 135,1px. Ce bord est net lui aussi.

### 2. Six boîtes qui tournent

Le navigateur ajoute html et body. Les balises vont l'une dans l'autre : body, quatre dl, puis img. La balise `<style>` n'est pas affichée.

`&,dl{…;*{…}}` vise tout ce qui est dans html ou dans un dl. Ces six boîtes reçoivent donc toutes `height:20`, la petite police et `offset:ray(45deg)`.

Le rayon part du centre du parent, et le centre de la boîte vient s'y placer. `45deg` se compte depuis la verticale, dans le sens des aiguilles d'une montre. La boîte s'aligne ensuite sur le rayon : son axe horizontal pointe en haut à droite. C'est une rotation de 45° vers la gauche.

Une boîte entraîne ses enfants quand elle tourne, les rotations s'ajoutent donc. J'ai mesuré les coins des boîtes. Elles ont toutes leur centre en (200 ; 150), avant le `translate` de img :

| boîte | rotation totale | ce qu'elle dessine |
| --- | --- | --- |
| body | 45° | rien |
| premier dl | 90° | graduations du haut et du bas |
| deuxième dl | 135° | en haut à gauche et en bas à droite |
| troisième dl | 180° | à gauche et à droite |
| quatrième dl | 225° | en haut à droite et en bas à gauche |
| img | 270° | les deux aiguilles |

body n'a pas de fond. Il ne fait qu'ajouter ses 45°.

### 3. Le même dégradé, une police plus petite

body fait 400 − 2 × 8 = 384px de large, à cause de ses marges par défaut. Les quatre dl ont la même largeur, et 20px de haut. Chacun est une bande fine qui passe par le centre de l'horloge.

Ils ont le même dégradé que html, centré lui aussi. Mais `font:14q''` rend leur texte plus petit : 14q font 13,23px. `7.2em` ne fait donc plus que 7,2 × 13,23 = 95,2px. `143q` ne dépend pas de la police : le jaune s'arrête toujours à 135,1px.

Sur une bande, le jaune va 20px plus loin vers le centre que sur l'anneau. Cela donne deux graduations de 20px de large, qui dépassent de 20px à l'intérieur de l'anneau. Le reste de la bande est rouge, comme le canevas. Les bandes ne se croisent que près du centre, où elles sont toutes rouges : aucune ne cache les graduations d'une autre.

### 4. Une image vide de 80px

img n'a pas de source, son contenu fait donc 0px de large. `height:20` compte quand même. Avec les marges intérieures, la boîte fait 40 + 40 = 80px de large et 30 + 20 + 30 = 80px de haut.

`translate:-75q` la déplace de 70,9px. Ce déplacement suit les axes de son parent, le quatrième dl, tourné de 225°. Reculer, c'est alors aller en haut à droite à l'écran. 70,9px en diagonale, cela fait 50,1px vers la droite et 50,1px vers le haut.

### 5. Une ombre en L

L'ombre est le même carré, décalé de 20px vers la droite et de 20px vers le bas. Mais elle tourne avec img, de 270°. À l'écran, elle va de 20px vers le bas et de 20px vers la gauche.

Une ombre n'est jamais peinte sous sa propre boîte, même quand la boîte est transparente. La boîte cache un carré de 60 × 60px dans un coin de l'ombre. Il reste un L, avec deux branches de 80px de long et de 20px d'épaisseur : les aiguilles. Sur la cible, elles vont de x = 190 à 270 et de y = 80 à 160.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `font:14q''` change un seul nombre du dégradé, sans second dégradé. Avec le dégradé écrit deux fois, `7.2em` pour html et `95.2px` pour dl, la même image prend 259 caractères. Avec une variable, `var(--a,7.2em)` et `--a:95.2px`, elle en prend 208.
- Les deux apostrophes sont un nom de police vide. Sans elles (197 caractères), la déclaration est ignorée, 1em reste à 16px partout, les graduations disparaissent, et 3 342 pixels changent. `font-size:14q` donne la même image en 202 caractères.
- `&,dl` évite de donner le fond à img. Avec `*` à la place (196 caractères), img reçoit un fond rouge qui cache la graduation en haut à droite, et 665 pixels changent.
- `&` est plus court que `html` : avec `html`, la même image prend 202 caractères.
- `offset` centre et tourne. Avec `rotate:45deg` (195 caractères), les boîtes tournent mais ne sont pas centrées, et 12 081 pixels changent.
- Le nombre de dl compte pour les graduations et pour les aiguilles. Avec trois (195 caractères), il manque deux graduations, les aiguilles sont tournées de 45°, et 5 355 pixels changent.
- img a d'elle-même une largeur de 0. Avec `<p>` (195 caractères), la boîte prend la largeur de son parent, et 4 528 pixels changent. Il lui faut un `width:0`, et la même image prend 203 caractères.
- `1q` termine le dégradé tout de suite. Avec `circle` (203 caractères), le dernier rouge va jusqu'au coin de la boîte, le jaune s'efface lentement, et 62 639 pixels changent. Avec un `0` sur le dernier rouge, la même image prend 205 caractères.
- `5vw` prend un caractère de moins que `20px`. Avec `20px 20px`, la même image prend 201 caractères.
- La règle des six boîtes est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 201 caractères.
- La hauteur et les marges intérieures n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 205 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 210 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 266 pixels diffèrent de la cible. Ils sont tous sur les bords des formes. Sur mon rendu, le dégradé passe du rouge au jaune d'un seul coup, alors que la cible a quelques pixels intermédiaires. Les aiguilles sont 0,1px trop à droite et trop haut.

Une fois tournées, les bandes dépassent de la page, qui peut donc défiler. Si votre navigateur affiche des barres de défilement qui prennent 15px, html est plus petit, et toute l'horloge se décale de 7,5px vers la gauche et de 7,5px vers le haut.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 41px de haut, l'anneau n'a plus la bonne forme, et 27 954 pixels changent. Ajouter `px` ne suffit pas : 28 939 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
