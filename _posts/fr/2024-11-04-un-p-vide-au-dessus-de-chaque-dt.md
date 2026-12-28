---
title: "Un p vide au-dessus de chaque dt : une pyramide creuse en 125 caractères"
ref: 2024-11-04
permalink: /fr/2024/11/04/un-p-vide-au-dessus-de-chaque-dt/
description: "Comment sept boîtes de même hauteur, dont deux p vides fermés par un dt, dessinent la pyramide creuse de la cible CSS Battle du 4 novembre 2024."
target: /assets/targets/2024-11-04.png
target_url: https://cssbattle.dev/play/ojcpdfoPpkvaFCqyaBpt
colors: ["#2f5a76", "#f5bb60"]
player: eguiluz
chars: 125
score: 721.52
match: 100
code: |
  <p><dt><dl><p><dt><p><style>*{background:#2f5a76;margin:170 0-170;*{border-inline:10vw solid#f5bb60;height:40;translate:0-5pc
---

La cible du 4 novembre montre un escalier jaune orangé sur un fond bleu foncé. Il monte depuis les deux coins du bas et se rejoint en haut au centre, comme une pyramide creuse. De chaque côté, deux marches sont deux fois plus hautes que les autres. David Eguiluz dessine tout avec des boîtes de même hauteur, 40px. Une marche haute, ce sont deux boîtes l'une sous l'autre : un p vide, et le dt qui le ferme. Chaque niveau d'imbrication monte de 80px de plus que le précédent.

Les **Couleurs pédagogiques** permettent de distinguer les p des dt, et la **Vue large** montre d'où partent les boîtes, sous le canevas.

{% include animations/2024-11-04.html lang=page.lang %}

## Le code, aéré

```css
<p>                                     /* vide : le dt le ferme */
<dt><dl>                                /* le dl est dans le dt */
<p>                                     /* vide aussi */
<dt><p>                                 /* le dernier p est dans le dt */
<style>
* {
  background: #2f5a76;                  /* celui de html va à tout le canevas */
  margin: 170 0-170;                    /* haut, côtés, bas */
  * {                                   /* les sept boîtes, pas html */
    border-inline: 10vw solid#f5bb60;   /* 40px à gauche et à droite */
    height: 40;
    translate: 0-5pc                    /* 80px vers le haut, en plus du parent */
```

## Comment ça marche

### 1. Les balises font les rangées

Le navigateur ajoute html, head et body. Aucune balise n'est fermée dans le code, c'est donc l'analyseur HTML qui décide :

- un p ne peut pas contenir de dt, `<dt>` ferme donc le p ouvert, qui reste vide ;
- un dt peut contenir un dl, et un dl peut contenir un p ou un dt ;
- la balise `<style>` se retrouve dans le dernier p.

J'ai regardé la page que Chrome construit :

```html
<body>
  <p></p>
  <dt>
    <dl>
      <p></p>
      <dt>
        <p>
```

head et style ne sont pas affichés. Il reste sept boîtes, sur cinq niveaux : body, puis p et dt, puis dl, puis encore p et dt, puis le dernier p. Cela fait 1, 2, 1, 2 et 1 boîtes. Toutes font 40px de haut, et les marches font 40, 80, 40, 80 et 40px de haut.

### 2. Chaque niveau perd 80px de large

`10vw` fait 10 % des 400px du canevas : 40px. `border-inline` les place à gauche et à droite. Une boîte se met entre les deux bordures de son parent, chaque niveau perd donc 80px de large : 400, 320, 240, 160 et 80px.

Au dernier niveau, 80px suffisent tout juste pour les deux bordures. Elles se touchent, et font le bloc du haut.

### 3. 170px, seulement deux fois

`170 0-170` se lit comme trois valeurs : 170px en haut, 0 sur les côtés, -170px en bas. Cela remplace les marges par défaut de body, de p et de dl.

- **html** commence à y = 170.
- **body** commence 170px plus bas, à y = 340. La première boîte de chaque niveau a les mêmes 170px en haut, mais rien ne la sépare du haut de son parent. Toutes ces marges fusionnent en une seule, et ne comptent qu'une fois.
- **Entre un p et son dt**, les -170px du bas de l'un et les 170px du haut de l'autre fusionnent aussi. Leur somme fait 0 : le dt commence juste là où le p finit.

Sans `translate`, les sept boîtes sont serrées sur trois rangées sous le canevas, de y = 340 à y = 460.

### 4. 80px de plus à chaque niveau

`5pc` fait 80px, et `translate:0-5pc` fait monter une boîte de 80px. Elle emmène tout son contenu. Contrairement aux marges, ces déplacements s'additionnent donc :

| niveau | boîtes | y avant | déplacement total | y après |
| --- | --- | --- | --- | --- |
| 1 | body | 340 | -80px | 260 |
| 2 | p | 340 | -160px | 180 |
| 2 | dt | 380 | -160px | 220 |
| 3 | dl | 380 | -240px | 140 |
| 4 | p | 380 | -320px | 60 |
| 4 | dt | 420 | -320px | 100 |
| 5 | p | 420 | -400px | 20 |

### 5. À quoi sert le p vide

80px, c'est deux rangées. La première boîte d'un niveau arrive deux rangées au-dessus de son parent, et laisse une rangée vide entre les deux.

Si je retire les deux p vides, c'est ce que je vois : body à y = 260, dt à 180, dl à 100, dt à 20, et le dernier p à -60, hors du canevas. Une rangée sur deux est vide.

Le p vient en premier : il prend donc la place du dt, et le pousse une rangée plus bas, dans la rangée vide. Tout le contenu du dt descend avec lui. Le niveau suivant arrive alors juste au-dessus du p.

### 6. Face à la cible

Sur la cible, je mesure :

| fait par | y | x |
| --- | --- | --- |
| dernier p | 20 à 60 | 160 à 240 |
| p et dt | 60 à 140 | 120 à 160, 240 à 280 |
| dl | 140 à 180 | 80 à 120, 280 à 320 |
| p et dt | 180 à 260 | 40 à 80, 320 à 360 |
| body | 260 à 300 | 0 à 40, 360 à 400 |

Le code donne exactement ces valeurs. Deux marches qui se suivent se touchent par un coin.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Deux p vides font les marches hautes, pour 6 caractères. Sans eux (119 caractères), 22 400 pixels changent. Avec `dt{height:80` à la place, `margin:150 0` et `translate:0-100%`, la même image prend 129 caractères.
- `<p>` prend un caractère de moins que `<dt>`, et le `<dt>` suivant ferme l'un comme l'autre. Avec `<dt>` à la place des deux p vides, la même image prend 127 caractères.
- `<dt>` ferme le p tout seul. Avec un `</p>` après chaque p vide, la même image prend 133 caractères.
- Le dl garde le deuxième dt à l'intérieur du premier. Avec `<dt>` à sa place (125 caractères aussi), le premier dt se ferme, il ne reste que trois niveaux, et 22 400 pixels changent.
- Un div ferme aussi un p, mais pas un autre div. Avec `<p><div><div><p><div><p>`, la même image prend 128 caractères.
- Le dernier p fait le bloc du haut. Sans lui (122 caractères), ce bloc manque, et 3 200 pixels changent.
- Le -170 est utile. Avec `margin:170 0` (121 caractères), chaque dt commence 170px sous son p, et 19 200 pixels changent.
- La marge est aussi sur html, et 170 compte donc deux fois. Avec `160 0-160`, tout est 20px plus haut, et 16 000 pixels changent.
- `translate` déplace aussi le contenu, sans `position`. Avec `position:relative;top:-5pc`, la même image prend 136 caractères. Sans aucun déplacement (109 caractères), toutes les boîtes sont sous le canevas, et 22 400 pixels changent.
- `5pc` prend un caractère de moins que `80px`. Avec `0-80px`, la même image prend 126 caractères. `translate` a besoin de l'unité : avec `0-80` (124 caractères), la déclaration est ignorée, et 22 400 pixels changent.
- Le second `*` évite de donner la bordure à html. Avec une seule règle (123 caractères), html devient un niveau de plus, et 17 600 pixels changent.
- Cette seconde règle est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 127 caractères.
- `border-inline` fixe les deux côtés d'un coup. Avec `border:solid#f5bb60;border-width:0 10vw`, la même image prend 133 caractères. Avec `border` seul (118 caractères), les boîtes ont aussi un haut et un bas, et 32 000 pixels changent.
- Le fond est dans le premier `*`. Dans les boîtes de html, il ne cache rien : avec `&{background:#2f5a76}` pour html seulement, la même image prend 127 caractères.
- `0-170`, `0-5pc` et `solid#f5bb60` se passent d'espace. Avec un seul de ces trois espaces, la même image prend 126 caractères.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 131 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 135 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG : ses couleurs sont un peu décalées, d'un niveau dans les aplats et jusqu'à 10 niveaux près des bords. Sans compter cela, chaque pixel de mon rendu a la bonne couleur, bleu ou jaune orangé (Chrome version 159 au moment d'écrire). C'est pareil avec deux pixels d'écran par pixel CSS. La police par défaut ne change rien : avec une police à chasse fixe de 40px sur html, j'obtiens la même image.

html va de y = 170 à y = 470, la page peut donc défiler. L'escalier est en haut de la page.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées. Les boîtes n'ont plus de hauteur, tout est bleu, et 22 400 pixels changent. Avec un doctype et `px`, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
