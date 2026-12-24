---
title: "html dessine les colonnes, body les barres : les lettres AI en 136 caractères"
ref: 2026-01-18
permalink: /fr/2026/01/18/html-dessine-les-colonnes-body-les-barres/
description: "Comment deux boîtes, une liste d'ombres partagée et une variable avec un repli dessinent la cible CSS Battle du 18 janvier 2026."
target: /assets/targets/2026-01-18.png
target_url: https://cssbattle.dev/play/aTyZceqlnFulxyPo3EsC
colors: ["#668884", "#eed9d9"]
player: emohdaziz
chars: 136
score: 709.43
match: 100
code: |
  <style>*{background:#668884;margin:30 363 30-3;color:EED9D9;*{margin:0-15 200;--j:8em 0,8em 25vw}box-shadow:310q 0,var(--j,73px 0,61vh 0
---

La cible du 18 janvier montre les lettres A et I, grandes et faites de rectangles, en rose pâle sur un fond gris-vert. Mohamed Ali utilise deux boîtes, html et body, avec trois ombres chacune. Les ombres hautes de html sont les colonnes des lettres, et les ombres larges de body sont leurs barres. Les deux boîtes partagent un seul `box-shadow`, et une variable avec un repli donne à chacune sa propre fin de liste.

Activez les **Couleurs pédagogiques** pour voir les deux boîtes, qui ont la même couleur que le canevas.

{% include animations/2026-01-18.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                            /* html et body */
  background: #668884;
  margin: 30 363 30 -3;        /* html : 40 × 240px */
  color: EED9D9;               /* la couleur des ombres */
  * {                          /* body */
    margin: 0 -15 200;         /* body : 70 × 40px */
    --j: 8em 0, 8em 25vw;      /* les barres du A */
  }
  box-shadow:
    310q 0,                    /* le I : sa colonne et sa barre */
    var(--j,                   /* body a --j */
      73px 0, 61vh 0);         /* pas html : les jambes du A */
}
```

## Comment ça marche

### 1. Deux règles, deux éléments

`*` touche html et body. Le `*` imbriqué veut dire « un élément dans un autre élément » : il touche body, mais pas html. Les deux règles ont le même poids, et la règle imbriquée vient après : ses marges gagnent donc sur body.

Les règles touchent aussi head et style, mais ils ne sont pas affichés.

### 2. html : 40 × 240px

`30 363 30-3` est lu comme quatre valeurs : 30 en haut, 363 à droite, 30 en bas, -3 à gauche. Un signe moins peut commencer un nouveau nombre sans espace.

Le canevas fait 400 × 300px. html fait 400 − 363 + 3 = 40px de large et 300 − 30 − 30 = 240px de haut. Il va de x = -3 à 37 et de y = 30 à 270.

### 3. body : 70 × 40px

`0-15 200` donne trois valeurs : 0 en haut, -15 sur les côtés, 200 en bas. body dépasse html de 15px de chaque côté : 40 + 30 = 70px de large, de x = -18 à 52.

Il n'y a pas de doctype, la page est donc en mode quirks, et body remplit la hauteur que les marges laissent : 300 − 60 − 200 = 40px, de y = 30 à 70. C'est aussi grâce au mode quirks que les marges marchent sans unité, et `EED9D9` sans son `#`.

### 4. La première ombre : le I

`310q 0` est commun aux deux boîtes. Cela fait 292,91px vers la droite, sans flou : chaque boîte donne donc une copie d'elle-même.

- html donne une colonne de 40 × 240px.
- body donne une barre de 70 × 40px, en haut de la colonne. Elle dépasse de 15px de chaque côté.

### 5. Un repli pour html : les jambes du A

`var(--j,73px 0,61vh 0` a un nom, `--j`, et un repli : tout ce qui suit la première virgule. Le repli peut aussi contenir des virgules.

`--j` est défini seulement dans la règle imbriquée, html ne l'a donc pas. Il utilise le repli, qui ajoute deux ombres : une à 73px, et une à `61vh`, 61 % de 300px, soit 183px. Ce sont les deux jambes du A.

### 6. Une variable pour body : les barres du A

Sur body, `--j` vaut `8em 0,8em 25vw`, et le repli est ignoré. La taille de police est de 16px, donc `8em` vaut 128px. `25vw` vaut 100px.

Les deux copies de body vont 128px vers la droite, juste entre les jambes : de x = 110 à 180. La seconde est 100px plus bas. Rien ne découpe le trou du A : c'est la place laissée entre les jambes et les barres, 70 × 60px.

### 7. Les boîtes elles-mêmes

Les ombres n'ont pas de couleur dans le code, elles prennent donc celle du texte, `EED9D9`.

Le fond de html va sur tout le canevas. body a la même couleur, dans sa propre boîte. Avec un fond rouge sur body, je vois un rectangle de 52 × 40px contre le bord gauche. Il ne touche aucune lettre : la jambe du A commence à x = 70.

| Forme | Dessinée par | Sur la cible |
| --- | --- | --- |
| Jambe gauche du A | html, `73px 0` | x = 70 à 110, y = 30 à 270 |
| Jambe droite du A | html, `61vh 0` | x = 180 à 220, y = 30 à 270 |
| Barre du haut du A | body, `8em 0` | x = 110 à 180, y = 30 à 70 |
| Barre du milieu du A | body, `8em 25vw` | x = 110 à 180, y = 130 à 170 |
| Colonne du I | html, `310q 0` | x = 290 à 330, y = 30 à 270 |
| Barre du I | body, `310q 0` | x = 275 à 345, y = 30 à 70 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `box-shadow` sert aux deux boîtes. Avec une liste complète de trois ombres dans chaque règle, et sans variable, la même image prend 142 caractères.
- Le repli économise une déclaration. Avec `--j:73px 0,61vh 0` dans la première règle, et `var(--j` sans repli, la même image prend 140 caractères.
- `box-shadow` vient en dernier, sa parenthèse reste donc ouverte. Placé avant la règle imbriquée, il lui faut `);`, et la même image prend 137 caractères.
- `color` donne le rose une seule fois. Écrit plutôt dans chacune des cinq ombres, avec son `#`, la même image prend 158 caractères.
- `EED9D9` n'a pas de `#`. Avec le `#`, la même image prend 137 caractères.
- `8em` remplace `128px`. Avec `128px` aux deux endroits, la même image prend 140 caractères.
- `61vh` et `25vw` ont un caractère de moins que `183px` et `100px`. Avec l'un des deux en px, la même image prend 137 caractères.
- `310q` a un caractère de moins que `293px`, à 0,09px près.
- Pas d'espace avant un signe moins. Avec `30 -3` et `0 -15`, la même image prend 138 caractères.
- Pas d'unité dans les marges. Avec des px, la même image prend 149 caractères.
- `*` est plus court que `body`. Avec `body` pour la règle imbriquée, la même image prend 139 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>`, la même image prend 146 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 480 pixels diffèrent de la cible, tous sur les bords gauche et droit du I. `310q` vaut 292,91px : ces bords tombent 0,09px avant un pixel entier, et Chrome y mélange les deux couleurs. Avec `293px`, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, et avec les unités et le `#` écrits, body a une hauteur de 0 et html fait 200px de haut. 11 720 pixels changent : il reste trois colonnes, sans aucune barre. Le juge de CSS Battle donne 100 % au code officiel.
