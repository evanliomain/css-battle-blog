---
title: "Le même écart, dedans et dehors : quatre carrés et quatre disques en 133 caractères"
ref: 2026-02-26
permalink: /fr/2026/02/26/le-meme-ecart-dedans-et-dehors/
description: "Comment quatre boîtes à deux bordures latérales, une seule marge et une variable avec valeur de repli dessinent quatre carrés et quatre disques : la cible CSS Battle du 26 février 2026."
target: /assets/targets/2026-02-26.png
target_url: https://cssbattle.dev/play/fP4hVRznGkMEsMASUMCo
colors: ["#db5ead", "#112299", "#70ccdb"]
player: emohdaziz
chars: 133
score: 712.6
match: 100
code: |
  <h3><p c><p><h3 c><style>[c]{--x:dotted#db5ead}&{background:#129;*{margin:5%10 160;*{height:50;border-inline:53Q var(--x,solid#70ccdb
---

La cible du 26 février montre un carré cyan et un disque rose près de chaque coin d'un canevas bleu foncé. En haut, les carrés sont à l'extérieur. En bas, ce sont les disques. Mohamed Ali utilise quatre boîtes, et chacune n'a qu'une bordure à gauche et une à droite. Une bordure pleine donne deux carrés, une bordure en pointillés ronds donne deux disques. La même marge de 160px sert à l'intérieur d'un titre et entre deux titres, donc les deux boîtes du bas arrivent sur la même ligne.

Avec les **Couleurs pédagogiques**, chacune des quatre boîtes a sa propre couleur.

{% include animations/2026-02-26.html lang=page.lang %}

## Le code, aéré

```css
<h3><p c><p><h3 c>                 /* h3 contient p c et p, puis vient h3 c */
<style>
[c] {
  --x: dotted #db5ead;             /* seulement pour p c et h3 c */
}
& {                                /* html */
  background: #129;
  * {                              /* body, et tout ce qu'il contient */
    margin: 5% 10 160;             /* haut, côtés, bas */
    * {                            /* pas body : seulement son contenu */
      height: 50;
      border-inline: 53Q           /* 50px, à gauche et à droite */
        var(--x, solid #70ccdb     /* pas de --x : bordure pleine cyan */
```

## Comment ça marche

### 1. Quatre balises, deux niveaux

Aucune balise n'est fermée, donc l'analyseur HTML les ferme lui-même :

- `<p c>` va dans le premier h3.
- `<p>` ferme `<p c>`. Il est encore dans le premier h3.
- `<h3 c>` ferme le second p, puis le premier h3 : un titre encore ouvert se termine quand un autre commence. Il est donc à côté du premier h3, pas dedans.

Le `<style>` arrive dans le second h3. Il n'est pas affiché.

Cela donne deux h3 dans body, et deux p dans le premier h3.

### 2. Deux étoiles imbriquées

Il n'y a pas de doctype, donc la page est en mode quirks, et un `10` ou un `50` tout seul est lu en px.

Ici, `&` est html, et son fond couvre le canevas. Le premier `*` vise tout ce qui est dans html : body, les h3 et les p. Tous reçoivent `margin:5%10 160`. Le second `*` vise ce qui est à l'intérieur de ces éléments. body n'en fait pas partie, donc il ne reçoit ni hauteur ni bordure.

### 3. De l'extérieur vers l'intérieur

Chaque boîte est à 10px des côtés de son parent :

- **body** : 400 - 2 × 10 = 380px de large.
- **Les deux h3** : 380 - 2 × 10 = 360px de large, de x = 20 à x = 380.
- **Les deux p** : le h3 a une bordure de 50px de chaque côté, donc il reste 260px à l'intérieur. Les p font 260 - 2 × 10 = 240px de large, de x = 80 à x = 320.

Les bordures sont aux deux bouts de chaque boîte, et chaque boîte est centrée sur le canevas. C'est pour ça que la moitié gauche et la moitié droite sont en miroir.

### 4. Des marges qui fusionnent

`5%` est pris sur la largeur du parent. Cela donne 20px sur body, 19px sur les h3 et 13px sur les p. Ces marges du haut se touchent : rien ne les sépare, car les bordures sont seulement sur les côtés. Elles fusionnent donc, et la plus grande l'emporte. body, le premier h3 et `<p c>` commencent tous en y = 20.

La marge du bas, 160px, sert deux fois :

- **Dans le premier h3** : `<p c>` finit en y = 70, donc le second p commence en 70 + 160 = 230.
- **Dehors** : le premier h3 a une hauteur fixe de 50px, donc il finit lui aussi en y = 70. Le second p en dépasse, et cela ne change rien pour la boîte suivante. `<h3 c>` commence donc aussi en 70 + 160 = 230.

Les deux boîtes du bas sont sur la même ligne. Le p tient entre les deux bordures du h3, comme en haut.

### 5. Une variable, deux sortes de bordure

`[c]` donne à `--x` la valeur `dotted#db5ead` sur `<p c>` et sur `<h3 c>`. La bordure la lit avec `var(--x,solid#70ccdb`. Un élément sans `--x` prend la valeur de repli.

Une variable s'hérite, mais seulement par ce qui est à l'intérieur de l'élément. Le premier h3 n'a pas de `c`, donc son second p ne reçoit rien. Le seul élément à l'intérieur de `<h3 c>` est le `<style>`, et il n'est pas affiché.

- **En haut** : le h3, à l'extérieur, est plein. `<p c>`, à l'intérieur, est en pointillés.
- **En bas** : `<h3 c>`, à l'extérieur, est en pointillés. Le p, à l'intérieur, est plein.

Les carrés et les disques sont ainsi échangés entre le haut et le bas.

### 6. La place pour un seul point

`53Q`, ce sont 53 quarts de millimètre, soit 50,08px. Chrome les dessine sur 50px. Les boîtes font 50px de haut, donc une bordure pleine est un carré de 50 × 50px.

Un point est aussi large que la bordure : 50px. Sur un côté de 50px de haut, il y a la place pour un seul point. Dans mes tests, il n'y a encore qu'un point quand la boîte fait 99px de haut, et il reste en haut. À 100px, il y a deux points qui se touchent.

Les huit bordures ne se chevauchent jamais, donc l'ordre de peinture n'a pas d'importance.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- La variable évite une seconde bordure. Avec `border-inline:53Q solid#70ccdb` pour tout le monde, puis une règle `[c]` avec `border-inline:53Q dotted#db5ead`, la même image demande 139 caractères.
- La valeur de repli évite d'écrire `--x` une seconde fois. Sans `,solid#70ccdb` (120 caractères), les éléments sans `c` n'ont plus de bordure du tout. Les carrés disparaissent, les disques du haut bougent de 50px, et 14 640 pixels changent.
- La règle `[c]` vient en premier, donc la plus longue partie du code reste ouverte à la fin. Avec cette règle à la fin, imbriquée après la bordure, il faut fermer une parenthèse de plus : 134 caractères.
- Aucune balise fermante. Avec `</p>`, `</p>` et `</h3>` écrits, la même image demande 146 caractères.
- La quatrième balise doit être un titre. Avec `<p c>` à la place (132 caractères), elle reste dans le premier h3 et arrive en y = 440, sous le canevas. Les deux disques du bas disparaissent, et 4 044 pixels changent.
- La place du `c` compte. Avec `c` sur le premier h3 au lieu du second (133 caractères), le second p hérite de `--x`. Il n'y a que des disques en haut, le bas est inversé, et 15 000 pixels changent.
- Le second `*` épargne body. Avec un seul `*` pour tout (131 caractères), body reçoit aussi une hauteur et deux bordures, les boîtes sont poussées vers l'intérieur, et 26 280 pixels changent.
- `border-inline` est plus long que `border`, mais il évite le haut et le bas. Avec `border` (126 caractères), 55 788 pixels changent.
- `5%` est plus court que `20`, car le `%` termine le nombre : `5%10 160` n'a besoin que d'un espace. `20 10 160` donne la même image en 134 caractères.
- `53Q` est plus court que `50px`, qui donne la même image en 134 caractères. `52Q` donne une bordure de 49px, et 1 478 pixels changent. `54Q` donne 51px, et 1 501 pixels changent.
- `height:50` marche sans unité en mode quirks. Avec `50px`, le code demande 135 caractères.
- `#129`, c'est `#112299`. La forme longue demande 136 caractères.
- Un `#` commence une nouvelle valeur : il ne faut pas d'espace dans `dotted#db5ead` ni dans `solid#70ccdb`. Un espace à l'un de ces endroits donne 134 caractères.
- Rien n'est fermé à la fin. Avec `)}}}</style>`, la même image demande 145 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome, mon rendu du code officiel diffère de la cible sur 604 pixels, avec la même règle que dans les notes de golf. Ils sont tous sur le bord des disques, 151 sur chacun. La cible lisse ces bords autrement : quatre simples boîtes de 50px avec `border-radius:50%`, aux mêmes endroits, donnent les mêmes 604 pixels. Le bleu du fichier de la cible est `#12219a`, à un cran de `#112299` sur chaque canal.

La page fait 440px de haut, à cause de la marge du bas de body. Si votre navigateur affiche une barre de défilement qui prend de la largeur, le côté droit bouge : avec une barre de 15px, html ne fait plus que 385px de large. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
