---
title: "Le vide de la rangée du haut, c'est body : deux signes égal et un tiret en 107 caractères"
ref: 2024-11-24
permalink: /fr/2024/11/24/le-vide-de-la-rangee-du-haut-c-est-body/
description: "Comment une seule balise body, cachée entre deux barres, dessine avec ses cinq ombres les cinq barres de la cible CSS Battle du 24 novembre 2024."
target: /assets/targets/2024-11-24.png
target_url: https://cssbattle.dev/play/EjcLXrFb5D13grsZK36u
colors: ["#328fc0", "#eeb850"]
player: gunnar
chars: 107
score: 744.26
match: 100
code: |
  <body bgcolor=328FC text=EEB85 style=margin:118+150+162;box-shadow:-131q+0,-131q+6ex,0+3ex,131q+0,131q+6ex>
---

La cible du 24 novembre montre cinq barres jaune orangé sur un fond bleu. Elles ont toutes la même taille, et on dirait deux signes égal avec un tiret au milieu. Gunnar Bittersmann les dessine avec une seule balise `<body>`. body est une sixième barre, dans le vide de la rangée du haut, et on ne la voit pas. Les cinq autres sont ses ombres.

Les **Couleurs pédagogiques** permettent de distinguer les trois rangées.

{% include animations/2024-11-24.html lang=page.lang %}

## Le code, aéré

```css
<body
  bgcolor=328FC           /* bleu, #328fc0 : va à tout le canevas */
  text=EEB85              /* jaune orangé, #eeb850 : pour les ombres */
  style=
    margin:118+150+162;   /* body : 100 × 20px, dans la rangée du haut */
    box-shadow:
      -131q+0,            /* à gauche, rangée du haut */
      -131q+6ex,          /* à gauche, rangée du bas */
      0+3ex,              /* au centre, rangée du milieu */
      131q+0,             /* à droite, rangée du haut */
      131q+6ex            /* à droite, rangée du bas */
>
```

Cette version sert seulement à lire. Dans le vrai code, la valeur de `style` n'a ni espace ni retour à la ligne.

## Comment ça marche

### 1. Une boîte de la taille d'une barre

La valeur de `style` n'a pas de guillemets, un espace y mettrait donc fin. Le code utilise des signes `+` à la place. Un signe commence un nouveau nombre : `118+150+162` est lu 118, +150 et +162. Dans Chrome, la marge calculée est `118px 150px 162px` : le haut, les côtés, le bas.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, ces nombres sont lus en pixels, et un body vide remplit la hauteur de la fenêtre, moins ses marges.

- largeur : 400 − 2 × 150 = 100px ;
- hauteur : 300 − 118 − 162 = 20px.

C'est la taille d'une barre. La boîte va de x = 150 à x = 250, et de y = 118 à y = 138.

### 2. Une boîte qu'on ne voit pas

`bgcolor` donne son fond à body. html n'a pas de fond, le bleu va donc à tout le canevas. Il n'est pas peint une seconde fois dans la boîte.

Pour vérifier, j'ai donné un fond blanc à html. Le canevas devient blanc, et un rectangle bleu de 100 × 20px apparaît à la place de body.

### 3. Deux couleurs à cinq chiffres

`bgcolor` et `text` sont de vieux attributs HTML, avec leur propre façon de lire les couleurs. Ils se passent du `#`, et une valeur de cinq chiffres reçoit un 0 à la fin :

- `328FC` devient `#328fc0` ;
- `EEB85` devient `#eeb850`.

Il n'y a pas de texte dans la page. Mais une ombre sans couleur prend celle du texte, les cinq ombres sont donc jaune orangé.

### 4. Cinq copies

Avec deux longueurs, une ombre est une copie exacte de la boîte, aux bords nets. La première longueur la déplace sur le côté, la seconde vers le bas.

Un `q` est un quart de millimètre, 131q font donc 123,78px. Un `ex` est à peu près la hauteur d'un x minuscule, et il dépend de la police. Dans mon Chrome, avec la police par défaut, 3ex font 21,54px et 6ex font 43,08px.

| ombre | x | y | cible, x | cible, y |
| --- | --- | --- | --- | --- |
| `-131q+0` | 26,22 à 126,22 | 118 à 138 | 26 à 126 | 118 à 138 |
| `-131q+6ex` | 26,22 à 126,22 | 161,08 à 181,08 | 26 à 126 | 162 à 182 |
| `0+3ex` | 150 à 250 | 139,54 à 159,54 | 150 à 250 | 140 à 160 |
| `131q+0` | 273,78 à 373,78 | 118 à 138 | 274 à 374 | 118 à 138 |
| `131q+6ex` | 273,78 à 373,78 | 161,08 à 181,08 | 274 à 374 | 162 à 182 |

### 5. Sortir de sous la boîte

Une ombre n'est jamais peinte sous sa propre boîte, même quand on ne voit pas la boîte. Aucune de ces cinq ombres ne peut donc remplir la place de body. Une ombre laissée juste dessus, `0+0`, ne peint rien du tout.

L'ombre du milieu ne fait que descendre. Avec `0+10px`, je n'en vois que la moitié du bas. La boîte fait 20px de haut, et 3ex font un peu plus : la barre est dehors en entier, 1,54px sous body.

### 6. Pourquoi la rangée du haut

La cible a trois rangées, espacées de 22px. Celle du haut et celle du bas ont une barre à chaque bout, et body pourrait se cacher dans l'un ou l'autre vide.

Dans la rangée du haut, les barres descendent de 0, 3ex ou 6ex. Aucune ombre ne monte, la seconde longueur n'a donc jamais besoin d'un signe moins. C'est important, car `131q-6ex` n'est pas lu comme deux longueurs : le navigateur prend `q-6ex` pour l'unité. Il ne connaît pas cette unité, et il ignore toute la liste. Un `+` ne pose pas ce problème. Le signe moins de `-131q` ne gêne pas non plus, car il vient juste après un deux-points ou une virgule.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- body se cache dans la rangée du haut. Dans celle du bas, avec `margin:162 150 118`, trois ombres montent. Pour deux d'entre elles, il faut un espace avant le signe moins, donc des guillemets autour de `style`, et le code prend 110 caractères.
- Pas de guillemets autour de `style`. Avec des guillemets, et des espaces à la place des `+`, la même image prend 108 caractères.
- Avec un espace dans `118 150` et sans guillemets (107 caractères aussi), `style` s'arrête à `margin:118`. Il ne reste que du bleu, et 10 382 pixels changent.
- Il n'y a pas de balise `<style>`. Avec `<style>&{`, les deux couleurs et les mêmes déclarations, la même image prend 110 caractères.
- `text` donne sa couleur à cinq ombres. Avec `#EEB850` dans chacune à la place, la même image prend 131 caractères. Avec `color:EEB850` dans `style`, elle en prend 109.
- Le dernier chiffre ne peut sauter que dans les attributs. Avec `color:EEB85` dans `style` (108 caractères), la couleur est ignorée, les barres sont noires, et 10 382 pixels changent.
- Chaque 0 absent économise un caractère. Avec `328FC0` ou avec `EEB850`, la même image prend 108 caractères.
- `bgcolor` est plus court qu'un fond dans `style`. Avec `background:#328FC0` à cet endroit, la même image prend 112 caractères.
- Les deux attributs se passent du `#`. Avec les deux, la même image prend 109 caractères.
- `131q` prend un caractère de moins que `124px`, et il est écrit quatre fois. Avec les pixels, le code prend 111 caractères, et 164 pixels changent.
- `3ex` et `6ex` prennent chacun un caractère de moins que `22px` et `44px`. Avec les pixels, le code prend 110 caractères, et 604 pixels changent.
- La troisième marge fixe la hauteur. Avec `118+150` (103 caractères), body et ses ombres font 64px de haut, et 18 314 pixels changent.
- Le `+0` doit rester. Avec `-131q` et `131q` seuls (103 caractères), toute la liste est ignorée, et il ne reste que du bleu.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 113 caractères. Les ombres ont besoin de la leur : avec `-124+0,-124+44,0+22,124+0,124+44` (100 caractères), il ne reste que du bleu.
- body n'est pas fermé. Avec `</body>` en plus, la même image prend 114 caractères.
- Le dernier `>` est nécessaire. Sans lui (106 caractères), la balise n'est jamais finie, et la page reste blanche.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le bleu est `#328fc0`, et celui de la cible est `#328fc1`. Ce seul niveau d'écart ne se voit pas. À part cela, 760 pixels diffèrent de la cible, tous sur les bords des barres.

- 160 sont sur les bords gauche et droit des quatre barres extérieures, trop proches du centre de 0,22px.
- 600 sont sur les bords du haut et du bas des trois barres les plus basses. Celle du milieu est trop haute de 0,46px, les deux autres de 0,92px.

Avec `124px`, `22px` et `44px`, il ne reste aucun de ces 760 pixels. L'animation se termine avec les barres là où la cible les place.

L'image dépend de la police par défaut, à cause de `ex`. Avec une taille par défaut de 20px au lieu de 16px, 6ex font 53,85px, et 5 644 pixels changent. Avec Arial en 16px sur html, ils font 49,78px, et 3 628 pixels changent. Avec `22px` et `44px`, l'image ne change dans aucun des deux cas.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, body fait 0px de haut, et il ne reste que du bleu : 10 382 pixels changent. Ajouter `px` ne suffit pas, car body n'a toujours pas de hauteur. Avec `height:20px` en plus, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
