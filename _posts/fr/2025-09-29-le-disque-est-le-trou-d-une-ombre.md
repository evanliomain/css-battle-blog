---
title: "Le disque est le trou d'une ombre : une icône de profil en 146 caractères"
ref: 2025-09-29
permalink: /fr/2025/09/29/le-disque-est-le-trou-d-une-ombre/
description: "Comment la valeur de repli d'un var() donne trois ombres à html et une seule à body, et comment le trou de l'ombre de body fait le disque de la cible CSS Battle du 29 septembre 2025."
target: /assets/targets/2025-09-29.png
target_url: https://cssbattle.dev/play/H0AoZgbNjtdO6czvvcPU
colors: ["#f9fafd", "#a7c2f8", "#4f73d9"]
player: h_blierzt
chars: 146
score: 699.48
match: 100
code: |
  <stylE>*{border-radius:2in;margin:66%182 0;color:4F73D9;box-shadow:var(--s,0-62q 0 45q,0-9lh 0 3vw,#26E6)0 0 0 9in;*{margin:-194-62 70;--s:#F9FAFD
---

La cible du 29 septembre est une icône de profil : un disque bleu clair sur un fond blanc cassé, avec une tête ronde bleue et des épaules bleues coupées par le bord du disque. H_Bliertz dessine tout avec des ombres, sur deux cercles vides, html et body. Les trois ombres de html font le bleu clair, la tête et les épaules. L'unique ombre de body couvre tout le reste, et le disque est le trou qu'elle laisse.

Les **Couleurs pédagogiques** permettent de distinguer les quatre ombres.

{% include animations/2025-09-29.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                         /* html, head, style, body */
  border-radius: 2in;       /* 192px : html et body sont des cercles */
  margin: 66%182 0;         /* html : 36 × 36px, en bas */
  color: 4F73D9;            /* sans # : lu comme #4F73D9 */
  box-shadow:
    var(--s,                /* pas de --s sur html : il reçoit toute la suite */
      0-62q 0 45q,          /* les épaules, de la couleur du texte */
      0-9lh 0 3vw,          /* la tête, de la couleur du texte */
      #26E6)                /* bleu, opaque à 40 % */
    0 0 0 9in;              /* 864px de chaque côté : couvre tout */
  * {                       /* head, style, body */
    margin: -194-62 70;     /* body : 160 × 160px, au centre */
    --s: #F9FAFD            /* body : une seule ombre, blanc cassé */
```

## Comment ça marche

### 1. Deux cercles vides

Le navigateur ajoute html, head et body. head et style ne sont pas affichés. `*` vise html et body, et le `*` imbriqué ne vise que ce qui est dans html, donc body.

La page n'a pas de doctype, elle est donc en mode quirks : une marge sans unité est lue en px, et html et body s'étirent pour remplir la hauteur.

- html : une marge en % est une part de la largeur, même en haut. 66 % de 400, c'est 264px. Il reste 400 − 2 × 182 = 36px de large, et 300 − 264 = 36px de haut.
- body : ses marges négatives le font sortir de html. Il fait 36 + 2 × 62 = 160px de large et 36 + 194 − 70 = 160px de haut. Son haut est à 264 − 194 = 70px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 182 à 218 | 264 à 300 | 36 × 36px |
| body | 120 à 280 | 70 à 230 | 160 × 160px |

`2in` vaut 192px, plus que la moitié de chaque boîte : les deux sont des cercles. body a un rayon de 80px, autour du centre du canevas. Aucun des deux n'a de fond.

### 2. Une déclaration, deux listes d'ombres

html et body reçoivent la même `box-shadow`. Elle commence par `var(--s,…)`. La valeur de repli d'un `var()`, c'est tout ce qui suit sa première virgule, les autres virgules comprises.

html n'a pas de `--s`, il reçoit donc le repli : deux ombres entières, puis le début d'une troisième, `#26E6`. Le `0 0 0 9in` écrit après la parenthèse la termine. body a `--s:#F9FAFD`, une couleur et rien d'autre. Le même `0 0 0 9in` termine sa seule ombre.

| | html | body |
| --- | --- | --- |
| 1 | `0 -58.58px 0 42.52px`, bleu | `0 0 0 864px #F9FAFD` |
| 2 | `0 -162px 0 12px`, bleu | |
| 3 | `0 0 0 864px #26E6` | |

La première ombre d'une liste est au-dessus. Les deux premières de html n'ont pas de couleur, elles prennent donc celle du texte, `#4F73D9`.

### 3. Les trois ombres de html

- Le bleu clair : `#26E6` est le raccourci de `#2266EE66`, un bleu opaque à 40 %. Son étalement de 864px couvre tout le canevas. html est transparent et le canevas est blanc, le bleu se mélange donc au blanc : il devient `#a7c2f8`.
- La tête : `9lh` fait 162px dans mon Chrome, où une ligne fait 18px de haut. Le cercle monte de 162px, et `3vw` ajoute 12px de chaque côté : 36 + 2 × 12 = 60px. La tête va de y = 90 à y = 150.
- Les épaules : 62Q plus haut, soit 58,58px, avec 45Q, soit 42,52px, ajoutés de chaque côté. Cela donne une forme de 121,04 × 121,04px, de y = 162,9 à y = 283,94.

### 4. L'ombre de body découpe le disque

body est peint après html, son ombre passe donc par-dessus les trois autres. Elle est blanc cassé et opaque, et elle dépasse de body de 864px de chaque côté.

Mais une ombre n'est jamais peinte sous sa propre boîte, même quand la boîte est transparente. body est un cercle de 160px : son ombre a un trou rond de 160px. Par ce trou, je vois la tête, le haut des épaules et le bleu clair. C'est le disque.

Autour du trou, l'ombre cache tout : le bleu clair, le bas des épaules, et le petit cercle de html, resté vide pour la même raison. Avec `--s:#0000`, une ombre transparente, 100 227 pixels changent : le bleu clair remplit le canevas, et les épaules se voient jusqu'à y = 283,94, sauf sous html.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le `var()` permet d'écrire `box-shadow` une seule fois pour deux listes. Avec `box-shadow:0-62q 0 45q,0-9lh 0 3vw,0 0 0 9in#26E6` dans la première règle et `box-shadow:0 0 0 9in#F9FAFD` dans la règle imbriquée, la même image prend 153 caractères.
- `color:4F73D9` donne la couleur une seule fois pour deux ombres. Avec `#4F73D9` dans chacune et sans `color`, la même image prend 147 caractères.
- En mode quirks, `color` accepte une couleur hexadécimale sans son `#`. Avec le `#`, la même image prend 147 caractères. Dans `--s`, le `#` doit rester : sans lui (145 caractères), l'ombre de body n'est pas valide, et 100 227 pixels changent.
- `#26E6` prend 5 caractères. La couleur opaque qu'il donne sur du blanc, `#A7C2F8`, en prend 7 : la même image prend 148 caractères.
- `66%182` se passe d'espace : après un `%`, un nouveau nombre peut commencer. Avec `264 182`, la même image prend 147 caractères.
- `9lh` prend deux caractères de moins que `162px`, et `3vw` un de moins que `12px`. La même image prend 148 et 147 caractères.
- `62q` et `45q` prennent un caractère de moins que `59px` et `43px`, les pixels entiers les plus proches. Ces deux valeurs ne donnent pas tout à fait la même image : 241 et 258 pixels changent, le long du bord des épaules.
- `9in` est bien plus grand que nécessaire, mais il faut une valeur assez grande. Avec `2in`, le bleu clair s'arrête à y = 72, juste sous le haut du disque, et 110 pixels changent.
- `border-radius:2in` arrondit la tête, les épaules et le disque. Sans lui (128 caractères), ce sont des carrés et 8 489 pixels changent.
- Pas d'espace avant un signe moins, ni après le `%`, ni après la parenthèse du `var()`. Avec les cinq espaces facultatifs, la même image prend 151 caractères.
- Le E majuscule de `<stylE>` ne change rien : `<style>` a la même longueur et donne la même image.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 156 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le disque, la tête et les couleurs tombent au bon endroit, mais les épaules n'ont pas tout à fait la forme de la cible. Dans mon rendu, c'est le haut d'un cercle. Sur la cible, elles sont plus larges en haut, avec un petit bord plat.

| | épaules à y = 165 | à y = 180 | à y = 200 |
| --- | --- | --- | --- |
| cible | x = 174 à 225 | 152 à 247 | 141 à 257 |
| mon rendu | 182 à 217 | 157 à 242 | 144 à 255 |

L'image de la cible est un JPEG, je ne compte donc un pixel comme différent que si l'un de ses canaux bouge de plus de 32. Avec cette règle, 630 pixels diffèrent, dont 462 le long des épaules. J'ai essayé de remplacer la première ombre par une boîte de même taille, avec ses propres coins. Parmi les rayons essayés, 51px est le plus proche de la cible : il ne reste que 204 pixels. L'animation dessine les épaules de cette façon.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 20 343 pixels changent : le canevas est blanc cassé partout. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, et le résultat est le même. Le juge de CSS Battle donne 100 % au code officiel.
