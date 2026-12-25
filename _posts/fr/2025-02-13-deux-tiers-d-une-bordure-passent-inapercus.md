---
title: "Deux tiers d'une bordure passent inaperçus : deux blocs face à face en 84 caractères"
ref: 2025-02-13
permalink: /fr/2025/02/13/deux-tiers-d-une-bordure-passent-inapercus/
description: "Comment une seule bordure sur html et body, et une marge négative sur body, dessinent les deux blocs face à face de la cible CSS Battle du 13 février 2025."
target: /assets/targets/2025-02-13.png
target_url: https://cssbattle.dev/play/b7Z7XfdAXFbEOBuT0a7Q
colors: ["#00b0c8", "#183539"]
player: levito
chars: 84
score: 779.62
match: 100
code: |
  <style>*{margin:30;border-inline:30vw solid#183539;*{margin:60-80;background:#00B0C8
---

La cible du 13 février montre deux blocs vert très sombre sur un fond turquoise. Ils se font face, et chacun a une avancée vers le centre. Une fente étroite les sépare. Veit Lehmann donne la même bordure de 120px à html et à body. Celle de body recouvre celle de html sur 80px, dans la même couleur : seuls les 40 derniers pixels se voient. Une marge négative règle ce recouvrement, et c'est elle aussi qui ouvre la fente.

Les **Couleurs pédagogiques** permettent de distinguer la bordure de html de celle de body.

{% include animations/2025-02-13.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                      /* html et body */
  margin: 30;                            /* html : 340 × 240px */
  border-inline: 30vw solid#183539;      /* 120px, à gauche et à droite seulement */
  * {                                    /* body seulement */
    margin: 60-80;                       /* body : 260 × 120px */
    background: #00B0C8                  /* va à tout le canevas */
```

## Comment ça marche

### 1. html dessine les deux blocs

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur. Le premier `*` vise les deux. Le `*` imbriqué vise ce qui est dans un autre élément : ici, body seulement.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est lue en pixels, et html remplit la hauteur de la fenêtre, moins ses marges. Avec `margin:30`, html fait 400 − 2 × 30 = 340px de large et 300 − 2 × 30 = 240px de haut, bordures comprises.

`border-inline` ne dessine que les bordures de gauche et de droite. `30vw` fait 30 % des 400px du canevas : 120px. Cela donne deux blocs de 120 × 240px, avec 340 − 2 × 120 = 100px entre eux.

### 2. body reçoit la même bordure

Les deux règles visent body. Sa marge est celle de la règle imbriquée, qui vient après. Il n'a pas d'autre bordure, il garde donc la première : 120px de chaque côté.

`60` est la marge du haut et du bas. En mode quirks, body remplit html lui aussi, moins ses propres marges : 240 − 2 × 60 = 120px. Il va de y = 90 à y = 210. Les deux marges du haut s'ajoutent, 30 + 60 : les marges de html, la racine de la page, ne fusionnent jamais avec celles de body.

### 3. La marge négative fait glisser body, puis ouvre la fente

Il n'y a que 100px entre les bordures de html, et les deux bordures de body en prennent 240. Sans marge négative, body part de x = 150 et déborde à droite.

Chaque marge négative donne plus de place à body. Mais une boîte n'est jamais plus étroite que ses propres bordures : les premiers pixels ne font donc que la déplacer. La fente s'ouvre après -70px :

| marge de body sur les côtés | body, de x à x | fente |
| --- | --- | --- |
| 0 | 150 à 390 | aucune |
| -40px | 110 à 350 | aucune |
| -70px | 80 à 320 | aucune |
| -75px | 75 à 325 | 10px |
| **-80px** | **70 à 330** | **20px** |
| -90px | 60 à 340 | 40px |

À -80px, body fait 100 + 2 × 80 = 260px de large. Les 260 − 2 × 120 = 20px qui restent à l'intérieur sont la fente.

### 4. Deux tiers de la bordure passent inaperçus

body est peint après html, ses bordures recouvrent donc celles de html. Celle de gauche va de x = 70 à x = 190, et le bloc de html s'arrête à x = 150. Sur 80px, du vert sombre est peint sur du vert sombre. Les 40 derniers pixels dépassent : c'est l'avancée vers le centre. Le côté droit est son image dans un miroir.

J'ai vérifié avec une bordure rouge sur body : 28 800 pixels deviennent rouges. Avec une bordure transparente à la place, seuls 9 600 pixels changent. Les 19 200 autres, soit les deux tiers, sont au-dessus des blocs de html.

### 5. Le fond de body va partout

Seul body a un fond. Quand html n'en a pas, le navigateur peint celui de body sur tout le canevas. Avec un fond blanc sur html, body garde le sien pour lui : tout le turquoise devient blanc, sauf la fente.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| deux blocs | 30 à 150, 250 à 370 | 30 à 270 | 120 × 240px chacun |
| avancées | 150 à 190, 210 à 250 | 90 à 210 | 40 × 120px chacune |
| fente | 190 à 210 | 90 à 210 | 20 × 120px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le recouvrement évite une deuxième épaisseur. Avec une bordure de 40px seulement sur body, `border-width:10vw;margin:60 0`, la même image prend 101 caractères. Avec toute la bordure écrite une deuxième fois pour body, elle en prend 116.
- `zoom` peut aussi affiner la bordure de body. Avec `zoom:.5;margin:120-40`, la même image prend 93 caractères.
- `-80` fait deux choses : il centre body et il ouvre la fente. Avec `margin:60 0` (83 caractères), body déborde à droite, et 4 800 pixels changent. Avec `margin:60-70` (84 caractères), body est centré, mais la fente est fermée : 2 400 pixels changent.
- `60` rend body moins haut que html. Avec `margin:0-80` (83 caractères), les avancées sont aussi hautes que les blocs, et 9 600 pixels changent.
- La règle imbriquée vient après la marge partagée. Placée tout au début de la première règle (84 caractères aussi), elle perd : body prend la marge de html, et 15 600 pixels changent.
- `border-inline` évite le haut et le bas. Avec `border` (77 caractères), 28 200 pixels changent. Avec `border-block:0` ajouté après, la même image prend 92 caractères.
- `30vw` prend un caractère de moins que `120px`. Le `30` de la marge et celui de `30vw` n'ont rien en commun : l'un fait 30px, l'autre 120px. La bordure a besoin de son unité. Avec `30` (82 caractères) ou `30%` (83 caractères), toute la déclaration est ignorée, et il n'y a plus de vert sombre : 67 200 pixels changent.
- `60-80` et `solid#183539` se passent d'espace : le signe moins et le `#` suffisent à commencer une nouvelle valeur. Avec les deux espaces, la même image prend 86 caractères.
- Les règles sont imbriquées. Écrites côte à côte, `*{` puis `* *{`, elles donnent la même image en 86 caractères. Avec `body{` pour la règle imbriquée, il en faut 87.
- Les marges n'ont pas d'unité, grâce au mode quirks. Avec `px`, la même image prend 91 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 94 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère de la cible. La page n'a pas de texte, et rien ne dépend de la police : avec une police monospace de 60px sur tous les éléments, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 69 120 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, html ne fait que 60px de haut, body n'a plus de hauteur du tout, et 52 800 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
