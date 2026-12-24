---
title: "Une ombre en commun : deux coins bleus et un disque gris en 195 caractères"
ref: 2025-08-11
permalink: /fr/2025/08/11/une-ombre-en-commun/
description: "Comment html et body partagent une ombre grise, et échangent les autres avec une variable, pour dessiner la cible CSS Battle du 11 août 2025."
target: /assets/targets/2025-08-11.png
target_url: https://cssbattle.dev/play/Dt65i8CbiqEa3dtEsJ1f
colors: ["#b673a6", "#d9d9d9", "#619ebf"]
player: h_blierzt
chars: 195
score: 662.36
match: 100
code: |
  <stylE>*{background:#B673A6;margin:150 412-68-230;border-radius:32q;color:619EBF;box-shadow:var(--s,9lh 0 0-32q,5in 0 0-32q,9lh 0#D9D9D9),5in 0#D9D9D9;*{margin:-9%248 198-70;--s:35pc 32q,25pc 32q
---

La cible du 11 août montre deux blocs bleus sur un fond violet-rose, en bas à gauche et en bas à droite. Chacun a une bande gris clair en haut et sur son côté intérieur, et un disque bleu sur son coin. Un petit disque gris se trouve entre les deux, un peu plus haut. H_Bliertz range html et body à gauche du canevas, et dessine tout avec leurs ombres. Les deux boîtes lisent la même liste. Une variable remplace les trois premières ombres par deux autres sur body, et la dernière ombre est commune aux deux.

La **Vue large** montre les deux boîtes hors du canevas, et les **Couleurs pédagogiques** montrent d'où vient chaque ombre.

{% include animations/2025-08-11.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                             /* html et body */
  background: #B673A6;          /* le canevas */
  margin: 150 412-68-230;       /* html : 218 × 218px, hors du canevas */
  border-radius: 32q;           /* 30,24px */
  color: 619EBF;                /* le bleu des ombres */
  box-shadow:
    var(--s,                    /* html n'a pas de --s, il utilise ceci : */
      9lh 0 0-32q,              /* bloc bleu de gauche */
      5in 0 0-32q,              /* bloc bleu de droite */
      9lh 0#D9D9D9),            /* bloc gris de gauche */
    5in 0#D9D9D9;               /* html : bloc gris de droite, body : disque */
  * {                           /* body */
    margin: -9%248 198-70;      /* environ 40 × 40px */
    --s: 35pc 32q, 25pc 32q     /* ses deux disques bleus */
```

## Comment ça marche

### 1. Deux boîtes à gauche du canevas

La page a deux boîtes affichées, html et body à l'intérieur. `*` les règle toutes les deux, et le `*` imbriqué ne vise que ce qui est dans html, donc body.

Pour html, les marges de côté laissent 400 − 412 + 230 = 218px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 150 + 68 = 218px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -230 à -12 | 150 à 368 | 218 × 218px |
| body | -300 à -260 | 130,39 à 170 | 40 × 39,61px |

Les deux sont entièrement hors du canevas. Seul le fond de html se voit : il va à tout le canevas.

### 2. Deux blocs gris

`9lh` fait neuf fois la hauteur d'une ligne. Dans mon Chrome, une ligne fait ici 18px de haut, donc 9lh fait 162px. `5in` fait 5 × 96 = 480px.

Les deux ombres grises de html ont sa taille et ses coins arrondis. Elles vont de x = -68 à x = 150, et de x = 250 à x = 468. Les deux commencent à y = 150. Leurs coins extérieurs et leurs coins du bas sont hors du canevas, chaque bloc ne montre donc qu'un seul coin arrondi.

### 3. Deux blocs bleus, plus petits

`9lh 0 0-32q` fait le même déplacement, puis a un flou de 0 et un étalement de -32q. 1q est un quart de millimètre, donc 32q font 30,24px. L'ombre perd 30,24px de chaque côté. Son rayon perd aussi 30,24px, et il n'en reste rien : le coin est carré.

Ces deux ombres n'ont pas de couleur, elles prennent donc celle du texte, `619EBF`. La première ombre d'une liste passe au-dessus : les bleues sont écrites avant les grises, et une bande grise d'environ 30px se voit autour d'elles.

### 4. body est un disque

Une marge en % est une part de la largeur du parent, même en haut. 9 % de 218px font 19,62px, et body monte d'autant.

- Largeur : 218 − 248 + 70 = 40px.
- Hauteur : en mode quirks, body remplit aussi html, moins ses propres marges. Cela fait 218 + 19,61 − 198 = 39,61px, avec les 19,61px que mon Chrome utilise.

Le rayon de 30,24px dépasse la moitié de la boîte. Le navigateur le réduit jusqu'à ce que deux coins tiennent sur un côté, et body est un disque.

### 5. Une variable échange les ombres

`var(--s,…)` lit `--s`. Si elle n'existe pas, tout ce qui suit la première virgule est utilisé, les autres virgules comprises. html n'a pas de `--s` : il reçoit les trois ombres du repli, plus la dernière. Cela en fait quatre.

body a sa propre `--s`, avec deux ombres. Elles prennent la place des trois autres, et la dernière reste. Cela en fait trois :

| ombre de body | décalage | arrive à x | y |
| --- | --- | --- | --- |
| `35pc 32q`, bleue | 560px ; 30,24px | 260 à 300 | 160,63 à 200,24 |
| `25pc 32q`, bleue | 400px ; 30,24px | 100 à 140 | 160,63 à 200,24 |
| `5in 0#D9D9D9`, grise | 480px ; 0 | 180 à 220 | 130,39 à 170 |

`5in 0#D9D9D9` fait donc le bloc gris de droite depuis html, et le disque gris depuis body. Les disques bleus couvrent les coins carrés des blocs bleus. body est peint après html, ses ombres passent donc au-dessus.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| blocs gris | 0 à 150, 250 à 400 | 150 à 300 |
| blocs bleus | 0 à 120, 280 à 400 | 180 à 300 |
| disques bleus | 100 à 140, 260 à 300 | 160 à 200 |
| disque gris | 180 à 220 | 130 à 170 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite un deuxième `box-shadow`. Avec une liste complète pour html et une autre pour body, la même image prend 206 caractères.
- L'ombre grise de 480px reste en dehors de la variable, elle est donc écrite une seule fois pour les deux boîtes. Avec cette ombre dans le repli et dans `--s`, la même image prend 208 caractères.
- Quatre ombres sont bleues, et la couleur est écrite une seule fois, dans `color`. Écrite dans chacune des quatre ombres, la même image prend 210 caractères.
- `619EBF` n'a pas de `#` : le mode quirks l'accepte dans `color`. Avec le `#`, la même image prend 196 caractères.
- `32q` revient cinq fois : le rayon, deux étalements et deux décalages. Avec `30px`, le code prend 200 caractères. Les deux valeurs ne sont pas égales : 794 pixels changent.
- `9lh` prend deux caractères de moins que `162px`, et revient deux fois : avec `162px`, la même image prend 199 caractères. `5in` revient aussi deux fois : avec `30pc`, 197 caractères.
- `35pc` et `25pc` prennent un caractère de moins que `560px` et `400px` : avec ces valeurs, la même image prend 197 caractères.
- `-9%248` n'a pas besoin d'espace après le `%`. Avec `-20 248`, la même image prend 196 caractères.
- Un signe moins ou un `#` peut commencer une nouvelle valeur sans espace. Avec tous les espaces, la même image prend 203 caractères.
- L'ordre de la liste compte. Avec l'ombre grise de 9lh en premier dans le repli (195 caractères aussi), elle couvre le bloc bleu de gauche, et 14 097 pixels changent.
- Sans les deux étalements ni les flous, avec `9lh 0,5in 0` (183 caractères), les blocs bleus couvrent les gris, et 14 486 pixels changent.
- Sans `--s` (173 caractères), body utilise aussi le repli. Il garde son disque gris, perd les bleus, et 2 085 pixels changent.
- Le -68 est utile, même si html finit sous le canevas. Avec `412 0-230` (194 caractères), body n'a plus de hauteur et les trois disques disparaissent. 4 141 pixels changent.
- La deuxième règle est imbriquée. Écrite après la première, avec `}* *{`, la même image prend 197 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 212 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 205 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 911 pixels diffèrent de la cible. 396 d'entre eux sont sur les bords rectilignes des blocs bleus : 32q font 30,24px, et la cible a ses bords à 30px. Les 515 autres sont sur les bords des disques et des coins arrondis, à moins de 1px de la courbe. Avec `30px` à la place de `32q`, les bords rectilignes sont identiques et 500 pixels diffèrent, tous sur les courbes.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la couleur du texte sont ignorées, et 45 983 pixels changent. Ajouter `px` et le `#` ne suffit pas : body n'a pas de hauteur, les trois disques disparaissent, et 4 123 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
