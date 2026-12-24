---
title: "Une barre trop longue, glissée sous le bleu : un haltère en 101 caractères"
ref: 2026-02-14
permalink: /fr/2026/02/14/une-barre-trop-longue/
description: "Comment une seule boîte vide, garée hors du canevas, dessine avec quatre ombres la cible CSS Battle du 14 février 2026, un haltère."
target: /assets/targets/2026-02-14.png
target_url: https://cssbattle.dev/play/JPVE4Jns85UEDSezOXL4
colors: ["#ff5d20", "#2869fe", "#030504", "#fff9f1"]
player: emohdaziz
chars: 101
score: 752.75
match: 100
code: |
  <style>&{margin:115 505 115-245;box-shadow:7cm 0#f40d,513Q 0#2869fe,4in 0 0-5vw#030504,0 0 0 9in#fa31
---

La cible du 14 février montre un haltère sur un fond crème : un bloc orange à gauche, un bloc bleu à droite, et une fine barre noire entre les deux. Mohamed Ali le dessine avec une seule boîte vide, html, garée à gauche du canevas. Ses quatre ombres font tout ce qu'on voit. La barre est trop longue de 20px, et ce qui dépasse est glissé sous le bloc bleu.

html est hors du canevas : la **Vue large** permet de le voir. Avec les **Couleurs pédagogiques**, le crème et la barre prennent des couleurs plus marquées.

{% include animations/2026-02-14.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                            /* html */
  margin: 115 505 115 -245;    /* 140 × 70, en (-245 ; 115) */
  box-shadow:
    7cm 0 #f40d,               /* bloc orange, 264,57px à droite */
    513Q 0 #2869fe,            /* bloc bleu, 484,72px à droite */
    4in 0 0 -5vw #030504,      /* barre noire, 384px à droite, 20px de moins de chaque côté */
    0 0 0 9in #fa31            /* crème, 864px de plus de chaque côté */
```

## Comment ça marche

### 1. Une boîte garée hors du canevas

`&`, en dehors de toute autre règle, désigne la racine de la page, html. body ne reçoit rien de cette règle, et il reste invisible.

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px dans `margin`. Les quatre valeurs sont le haut, la droite, le bas et la gauche. La largeur de html est 400 - 505 + 245 = 140px. En mode quirks, html remplit aussi la hauteur de la fenêtre, moins ses marges : 300 - 115 - 115 = 70px.

html a donc la taille des deux grands blocs. Il va de x = -245 à x = -105, entièrement à gauche du canevas.

### 2. Pourquoi hors du canevas

Une ombre n'est jamais peinte sous sa propre boîte, même quand la boîte est transparente. html fait le même trou dans ses quatre ombres. Ici, le trou est à 105px du canevas, on ne le voit donc jamais.

J'ai essayé de mettre html en x = 20, à la place du bloc orange, en déplaçant les autres ombres d'autant. L'ombre orange est alors exactement sous sa boîte, et le crème a son trou au même endroit. Le bloc orange devient un trou blanc de 9 800 pixels.

### 3. Le crème : une très grande ombre

La dernière ombre n'est pas décalée, mais elle s'agrandit de `9in`, soit 864px, de chaque côté. Son bord droit est à -105 + 864 = 759, bien après le canevas. Elle le couvre en entier.

`#fa31` est la forme courte de `#ffaa3311` : un jaune orangé à 6,7 % d'opacité. Sur la page blanche, il donne le crème `#fff9f1`.

### 4. La barre : une ombre rétrécie

L'ombre noire se décale de `4in`, soit 384px. Son étalement est négatif : `-5vw`, c'est 5 % de 400, donc 20px de moins de chaque côté. Les 140 × 70 de html deviennent 100 × 30.

L'étalement retire autant dans les deux sens. La hauteur est bonne, mais la barre n'a besoin que de 80px de large sur la cible. Il faut cacher les 20px en trop.

### 5. Le bleu cache le bout

La première ombre de la liste est peinte tout en haut, et la dernière tout au fond. Le bleu est écrit avant le noir, il est donc peint par-dessus.

La barre va de x = 159 à x = 259. Le bloc bleu commence en 239,72. Il est opaque et cache les 19,28 derniers pixels de la barre.

### 6. L'orange laisse voir à travers

`#f40d`, c'est `#ff4400` à 86,7 % d'opacité. Sur le crème, il donne `#ff5d20`.

Sur le noir, il serait plus sombre. Avec `3in` à la place de `4in`, la barre commence en x = 63, et elle se voit à travers l'orange : c'est une bande `#dd3b00`. La longueur en trop est donc mieux sous le bleu, qui est opaque.

Dans le code officiel, le bloc orange va de 19,57 à 159,57, et il ne recouvre la barre que sur 0,57px. Le chevauchement tient sur une seule colonne de pixels, x = 159. Elle est `#7f2302` dans mon rendu, un mélange du bord de l'orange et du noir en dessous.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Les deux couleurs translucides économisent deux caractères chacune. `#f40d` remplace `#ff5c21`, l'orange de la cible, et `#fa31` remplace `#fff9f1`, le crème. Avec les deux écrites en entier, le code prend 105 caractères, et 30 pixels changent, tous dans la colonne où l'orange touche la barre.
- Le crème en ombre fait deux caractères de moins qu'en fond. Avec `background:#fa31` à la place de la dernière ombre, la même image prend 103 caractères.
- La place de html est choisie pour les trois décalages. Depuis x = -245, `7cm` et `513Q` posent les deux blocs à moins d'un demi-pixel de leur place sur la cible. `4in` fait commencer la barre 1px trop tôt, sous le bord de l'orange.
- `7cm` fait deux caractères de moins que `265px`, et `4in` deux de moins que `384px`. `513Q` en fait un de moins que `485px`. L'unité marche dans les deux casses, `Q` ou `q`.
- `5in` ferait un caractère de moins que `513Q`, mais le bloc bleu commencerait en x = 235, et 700 pixels changent.
- `-5vw` fait un caractère de moins que `-20px`.
- L'ordre des ombres compte. Avec la noire écrite en premier, la longueur est la même, mais la barre est peinte par-dessus les deux blocs, et 630 pixels changent.
- `9in` a de la marge. `6in`, `7in` et `8in` ont la même longueur et donnent la même image. `5in` s'arrête en x = 375, et 7 150 pixels changent.
- Un signe moins peut toucher le nombre qui le précède : `115-245` et `0-5vw` se lisent tous les deux comme deux valeurs. Un `#` aussi, comme dans `0#f40d` et `9in#fa31`.
- En mode quirks, les marges se passent d'unité. Avec `px` sur les quatre nombres, la même image prend 110 caractères : huit pour les unités, et un pour un espace, car `115px-245px` se lit comme un seul nombre avec une drôle d'unité.
- `&` fait trois caractères de moins que `html`.
- Rien n'est fermé. Avec l'accolade et le `</style>`, la même image prend 110 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 280 pixels s'écartent de plus de 8 niveaux de la cible. Ils sont tous dans quatre colonnes, sur les bords gauche et droit des deux blocs. Sur la cible, ces bords sont à 20, 160, 240 et 380. Le code officiel les place à 19,57 ; 159,57 ; 239,72 et 379,72, mon rendu a donc des pixels mélangés à ces endroits. Avec `265px` et `485px`, il en reste 30, là où l'orange couvre alors la barre sur un pixel entier. L'orange est aussi à un niveau de la cible sur deux canaux, `#ff5d20` au lieu de `#ff5c21`, trop peu pour que ça se voie. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
