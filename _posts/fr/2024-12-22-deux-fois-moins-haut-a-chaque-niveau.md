---
title: "Deux fois moins haut à chaque niveau : sept barres en 140 caractères"
ref: 2024-12-22
permalink: /fr/2024/12/22/deux-fois-moins-haut-a-chaque-niveau/
description: "Comment une seule bordure sur quatre boîtes imbriquées, chacune deux fois moins haute que son parent, et un miroir dessinent les sept barres de la cible CSS Battle du 22 décembre 2024."
target: /assets/targets/2024-12-22.png
target_url: https://cssbattle.dev/play/5b1YhrmtrZdm7DAznU7O
colors: ["#fade8b", "#594c94"]
player: jrojko
chars: 140
score: 705.33
match: 100
code: |
  <dt><p><style>&{scale:-1;background:#FADE8B}*{margin:30 190 30-25;border-inline:solid 5vw#594C94;*{margin:0 74%0-72;height:50%;*{margin:0-70
---

La cible du 22 décembre montre sept barres violettes sur un fond jaune pâle. Elles sont posées sur la même ligne. La plus haute est au milieu, et de chaque côté la suivante est deux fois moins haute. Juraj Rojko met quatre boîtes l'une dans l'autre. Elles partagent une seule bordure, à gauche et à droite, chaque boîte fait donc deux barres. Chacune est deux fois moins haute que celle qui l'entoure. Tout est construit la tête en bas, puis retourné.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes, et la **Vue large** les montre avant qu'elles soient retournées : la plupart des barres commencent hors du canevas.

{% include animations/2024-12-22.html lang=page.lang %}

## Le code, aéré

```css
<dt><p>                               /* body > dt > p, vides */
<style>
& {                                   /* html */
  scale: -1;                          /* retourne tout */
  background: #FADE8B                 /* le canevas */
}
* {                                   /* html, body, dt et p */
  margin: 30 190 30-25;               /* html : 235 × 240px */
  border-inline: solid 5vw#594C94;    /* deux barres par boîte, de 20px */
  * {                                 /* body, dt et p */
    margin: 0 74%0-72;                /* body : côtés de 144,3 et -72px */
    height: 50%;                      /* la moitié du parent */
    * {                               /* dt et p */
      margin: 0-70                    /* 70px dehors de chaque côté */
```

## Comment ça marche

### 1. Quatre boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. `<dt>` ouvre body, `<p>` va dans dt, et la balise `<style>` se retrouve dans p. head et style ne sont pas affichés. Il reste quatre boîtes : html, body, dt et p.

Les trois `*` sont imbriqués, et chacun descend d'un niveau :

- le premier vise les quatre boîtes, et leur donne la bordure ;
- le deuxième vise body, dt et p, et leur donne la hauteur ;
- le troisième vise dt et p.

Il y a une marge par règle, et c'est la règle la plus profonde qui gagne. Ces marges remplacent aussi celles que body et p ont par défaut.

`&`, en dehors de toute autre règle, ne vise que html. Son fond va à tout le canevas.

### 2. Deux barres par boîte

`border-inline` dessine la bordure gauche et la bordure droite, et rien en haut ni en bas. `5vw` fait 5 % des 400px du canevas : 20px.

Quatre boîtes avec deux bordures chacune font huit barres. La cible en a sept. Celle qui est en trop est à html : elle est hors du canevas.

Voici les boîtes telles que je les mesure dans Chrome, sans `scale:-1`, puis avec :

| | taille | x avant | x après | y avant | y après |
| --- | --- | --- | --- | --- | --- |
| html | 235 × 240px | -25 à 210 | -25 à 210 | 30 à 270 | 30 à 270 |
| body | 122,7 × 120px | -77 à 45,7 | 139,3 à 262 | 30 à 150 | 150 à 270 |
| dt | 222,7 × 60px | -127 à 95,7 | 89,3 à 312 | 30 à 90 | 210 à 270 |
| p | 322,7 × 30px | -177 à 145,7 | 39,3 à 362 | 30 à 60 | 240 à 270 |

### 3. La moitié, trois fois de suite

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 30 − 30 = 240px.

Une hauteur en pourcentage se compte sur la hauteur du parent. `height:50%` est écrit une fois et s'applique trois fois, à un parent chaque fois plus petit :

- body : 240 ÷ 2 = 120px
- dt : 120 ÷ 2 = 60px
- p : 60 ÷ 2 = 30px

Les marges de body, dt et p sont à 0 en haut. Les trois boîtes partent donc du haut de leur parent, toutes à y = 30. À ce stade, les barres pendent d'une ligne au lieu d'y être posées.

### 4. Les largeurs

- html : 190px à droite et -25px à gauche laissent 400 − 190 + 25 = 235px. Entre ses bordures, il reste 195px.
- body : 74 % de ces 195px font 144,3px, à droite. Avec -72px à gauche, body fait 195 − 144,3 + 72 = 122,7px de large.
- dt et p : -70px de chaque côté. La boîte part de l'intérieur des bordures de son parent, 20px plus loin du bord. Elle dépasse donc de 70 − 20 = 50px de chaque côté.

Ces 50px sont l'écart entre deux barres, de body à dt, puis de dt à p.

### 5. Le miroir

`scale:-1` retourne html de haut en bas et de gauche à droite, avec tout ce qu'il contient. Cela revient à un demi-tour : avec `rotate:180deg`, aucun pixel ne change.

Le retournement se fait autour du centre de html, en (92,5 ; 150). html occupe la même place avant et après, mais ses deux bordures ont changé de côté. La grande barre au milieu de l'image est sa bordure gauche. La droite va maintenant de x = -25 à x = -5, hors du canevas.

Les autres boîtes ne sont pas centrées dans html, elles se déplacent donc. Le haut passe en bas : elles finissent toutes à y = 270. La gauche passe à droite : le bord de body à x = -77 arrive à 185 + 77 = 262, où 185 est le double de 92,5.

### 6. Les barres, une par une

Sur la cible, je mesure :

| faites par | x | y | hauteur |
| --- | --- | --- | --- |
| html | 190 à 210 | 30 à 270 | 240px |
| body | 139 à 159, 242 à 262 | 150 à 270 | 120px |
| dt | 89 à 109, 292 à 312 | 210 à 270 | 60px |
| p | 39 à 59, 342 à 362 | 240 à 270 | 30px |

L'écart est de 50px partout, sauf autour de la grande barre : 51px à sa gauche et 52px à sa droite. Ces deux-là viennent des marges de body, 74 % et -72px. C'est pour cela que body a besoin d'une marge à lui.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `height:50%` est écrit une fois pour trois hauteurs. Avec `height:120`, `height:60` et `height:30`, une par niveau, la même image prend 162 caractères.
- Sans la hauteur (129 caractères), body est aussi haut que html et il ne reste rien pour dt et p. Deux paires disparaissent, et 8 400 pixels changent.
- `scale:-1` remet les barres sur leurs pieds. Sans lui (131 caractères), elles pendent de y = 30, la barre de gauche de chaque paire est hors du canevas, et 12 600 pixels changent.
- `scale:-1` est plus court que `rotate:180deg`, qui prend 145 caractères. Un retournement de haut en bas seulement, `scale:1-1`, en prend 141, et les paires restent à gauche : 10 920 pixels changent.
- Le fond est seulement sur html. Avec `background` dans le premier `*` (140 caractères aussi), chaque boîte cache les barres qui sont derrière elle, et 6 000 pixels changent.
- `border-inline` laisse le haut et le bas vides. Avec `border` (133 caractères), 28 715 pixels changent.
- Les -25px servent deux fois : ils mettent une barre de html hors du canevas, et ils donnent à body les 195px sur lesquels se comptent ses 74 %. Avec `margin:30 190` (134 caractères), html ne fait que 40px de large, ses deux barres se touchent, et 19 200 pixels changent.
- `74%0` se passe d'espace, grâce au `%`. Avec `144 0`, la même image prend 141 caractères. Avec `73%` ou `75%`, les barres de gauche se décalent de 2px, et 840 pixels changent.
- dt et p ont besoin de leur propre marge. Sans la troisième règle (126 caractères), ils prennent celle de body, les paires ne sont plus centrées, et 3 780 pixels changent.
- Le `0` de `0-70` compte. Avec `margin:-70` (139 caractères), les marges du haut de dt et p fusionnent avec celle de body et l'entraînent : les trois boîtes se décalent de 70px, et 8 400 pixels changent.
- `<p>` apporte les deux plus petites barres pour 3 caractères. Sans lui (137 caractères), elles manquent, et 1 200 pixels changent.
- Les règles sont imbriquées. Avec `}* *{` à la place du premier `;*{`, et `}dt,p{` à la place du second, la même image prend 145 caractères.
- `5vw` prend un caractère de moins que `20px`, qui donne la même image en 141 caractères.
- `30-25`, `0-72` et `0-70` se passent d'espace : le signe moins commence un nouveau nombre. Avec les trois espaces, la même image prend 143 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 155 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 141 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 151 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est identique à la cible : 0 pixel diffère.

C'est avec un pixel d'écran par pixel CSS. Les 74 % placent le bord gauche de body à x = 139,3, et Chrome le dessine à partir de 139. Avec deux pixels d'écran par pixel CSS, il le dessine à partir de 139,5. Par rapport à la cible agrandie deux fois, 840 pixels diffèrent, sur 480 000, sur les trois barres de gauche. Avec `144 0`, aucun ne diffère.

La page ne défile pas, et la police par défaut ne change rien : avec une police monospace de 40px sur html, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 13 840 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, il fait 0px de haut, la moitié de 0 fait toujours 0, et toutes les barres disparaissent. Avec `height:240px` sur html en plus, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
