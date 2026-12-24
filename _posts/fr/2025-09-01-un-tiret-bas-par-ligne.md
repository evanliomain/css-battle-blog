---
title: "Un tiret bas par ligne : six bandes jaunes en 95 caractères"
ref: 2025-09-01
permalink: /fr/2025/09/01/un-tiret-bas-par-ligne/
description: "Comment trois tirets bas géants et une ombre de texte dessinent les six bandes jaunes de la cible CSS Battle du 1er septembre 2025."
target: /assets/targets/2025-09-01.png
target_url: https://cssbattle.dev/play/YXrg5XBlp9HveJEWqYQi
colors: ["#e25c57", "#f4da64"]
player: beo
chars: 95
score: 761.74
match: 100
code: |
  _ _ _<style>&{background:#E25C57;color:F4DA64;text-shadow:78vw -180q;margin:-115;font:640q/53q'
---

La cible du 1er septembre montre six bandes jaunes horizontales sur un fond rouge corail. Trois sont en haut de la moitié droite, trois en bas de la moitié gauche. Beo tape trois tirets bas dans une police si grande que chacun devient une bande. La page est trop étroite pour en mettre deux côte à côte, il y en a donc un par ligne. Une ombre de texte dessine les trois autres.

La **Vue large** montre les lignes de texte, qui commencent au-dessus du canevas, et les **Couleurs pédagogiques** permettent de distinguer le texte de son ombre.

{% include animations/2025-09-01.html lang=page.lang %}

## Le code, aéré

```css
_ _ _                         /* le texte de body : trois tirets bas */
<style>
& {                           /* html */
  background: #E25C57;        /* tout le canevas */
  color: F4DA64;              /* le texte, et son ombre */
  text-shadow: 78vw -180q;    /* 312px à droite, 170,08px vers le haut */
  margin: -115;               /* html : 630 × 530px */
  font: 640q/53q'             /* lettres de 604,72px, lignes de 50,08px */
```

## Comment ça marche

### 1. Une page plus grande que le canevas

Ici, `&` vise html. Avec une marge de -115px de chaque côté, html fait 400 + 2 × 115 = 630px de large et 300 + 2 × 115 = 530px de haut. body garde la marge de 8px que le navigateur lui donne. Le texte commence à -115 + 8 = -107, sur les deux axes, et body fait 614px de large.

Le fond de html couvre tout le canevas.

### 2. Un tiret bas comme bande

`640q` font 604,72px. À cette taille, un tiret bas est un grand rectangle plat. Dans mon Chrome, il prend 302,4px sur la ligne et il fait 29,8px d'épaisseur. Ces deux nombres dépendent de la police.

Sur la cible, les bandes font 30px d'épaisseur. Les trois de gauche s'arrêtent à x = 200, et les trois de droite commencent là.

### 3. Un tiret bas par ligne

L'espace entre deux tirets bas est grand lui aussi : 151,2px dans mon Chrome. Deux tirets bas et un espace demandent 302,4 + 151,2 + 302,4 = 756px, et body n'a que 614px. Le texte passe donc à la ligne à chaque espace, et les trois tirets bas se retrouvent l'un sous l'autre. Un espace en fin de ligne ne prend pas de place.

### 4. Des lignes basses, des lettres hautes

`53q` est la hauteur de ligne : 50,08px. C'est la distance d'une bande à la suivante. Avec des bandes de 30px d'épaisseur, il reste 20px de fond entre elles.

Les lettres sont bien plus hautes que les lignes. Dans mon Chrome, la police leur réserve 696px, centrés sur une ligne de 50,08px : cela dépasse de 323px en haut et en bas. Un tiret bas est près du bas de cette zone. La première ligne commence à y = -107, au-dessus du canevas, et sa bande n'apparaît qu'à y = 160,3 dans mon Chrome, et à y = 170 sur la cible.

### 5. Une ombre pour les trois autres

`text-shadow:78vw -180q` copie le texte 312px plus à droite et 170,08px plus haut. Le canevas fait 400px de large, 78vw font donc 78 % de 400.

Sur la cible, la première bande de gauche est à y = 170, et la première de droite à y = 0. Ce sont les 170px de l'ombre.

Dans le code, l'ombre n'a pas de couleur : elle prend donc celle du texte. Avec `red` ajouté à la fin de l'ombre, les trois bandes de droite deviennent rouges et les autres restent jaunes.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| texte | 0 à 200 | 170 à 200, 220 à 250, 270 à 300 |
| ombre | 200 à 400 | 0 à 30, 50 à 80, 100 à 130 |

### 6. Un guillemet pour finir la police

`font` a besoin d'une taille et d'une famille. Sans famille, le navigateur ignore toute la déclaration. Ici, la famille est un guillemet simple qui ouvre une chaîne et ne la ferme jamais. Le code s'arrête là, la chaîne est donc vide. C'est quand même un nom de famille valide. Aucune police ne porte ce nom : le navigateur prend donc sa police par défaut.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le guillemet est la famille la plus courte. Avec un nom d'une lettre, `a`, il faut un espace devant, et la même image prend 96 caractères. Sans famille (94 caractères), le canevas est tout corail, et 34 410 pixels changent.
- `font` est à la fin, la chaîne n'a donc pas besoin d'être fermée. Placée au début, la déclaration demande `''`, et la même image prend 96 caractères.
- `font` fixe la taille et la hauteur de ligne d'un coup. Avec `font-size:640q;line-height:53q`, la même image prend 111 caractères.
- Les deux espaces font les retours à la ligne. Avec `<br>` à leur place, la même image prend 101 caractères. Avec `___` (93 caractères), les trois tirets bas restent sur une seule ligne, et 30 595 pixels changent.
- L'ombre évite trois autres tirets bas. Sans elle (72 caractères), les trois bandes de droite disparaissent, et 16 185 pixels changent.
- Pas de couleur dans l'ombre. Avec `#F4DA64` écrit là aussi, la même image prend 102 caractères.
- Pas de `#` dans `color:F4DA64` : le mode quirks l'accepte. Avec le `#`, la même image prend 96 caractères.
- `78vw` prend un caractère de moins que `312px`, `-180q` un de moins que `-170px`, et `53q` un de moins que `50px`. Chacune de ces valeurs donne la même image en 96 caractères.
- `&` à la place de `html` économise trois caractères : 98 pour la même image.
- La marge n'a pas d'unité. Avec `-115px`, la même image prend 97 caractères. Sans la marge (83 caractères), le texte commence à 8px, et 41 398 pixels changent.
- Rien n'est fermé à la fin. Avec `'}</style>` en plus, la même image prend 105 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire, sur un Mac), 22 377 pixels diffèrent de la cible. La police par défaut y est Times. Les six bandes sont 10px trop haut, au pixel près, et elles ne se rejoignent pas au milieu : celles de gauche s'arrêtent à x = 195, celles de droite commencent à x = 205.

C'est la police qui décide. Avec `font:640q/53q Times New Roman`, toujours dans mon Chrome, les bandes arrivent bien à x = 200 des deux côtés, mais elles ne font que 25px d'épaisseur, et leur haut est 67px plus bas qu'avec Times. Cela ne correspond pas non plus à la cible. L'animation place les bandes là où la cible les met.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité et la couleur sans `#` sont ignorées : les bandes deviennent noires, elles se déplacent, et 45 136 pixels changent. Avec `-115px` et `#F4DA64`, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
