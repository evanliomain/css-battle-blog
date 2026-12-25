---
title: "Une seule liste d'ombres, rétrécie pour le poteau : une boîte aux lettres rose en 147 caractères"
ref: 2025-04-11
permalink: /fr/2025/04/11/une-seule-liste-d-ombres-retrecie-pour-le-poteau/
description: "Comment deux ombres intérieures, partagées par html et un body rétréci, dessinent la boîte aux lettres rose et son poteau de la cible CSS Battle du 11 avril 2025."
target: /assets/targets/2025-04-11.png
target_url: https://cssbattle.dev/play/TepLBs6NaCqKPin7WJiy
colors: ["#a4c6bb", "#da6c7c", "#8d424d"]
player: selenit
chars: 147
score: 698.53
match: 100
code: |
  <style>*{box-shadow:inset -95q 0#E78C,inset 0 9in#8D424D}&{margin:80 105;border-radius:53q 53q 0 0;background:#7a9a;*{margin:-7-24-230 76;scale:.22
---

La cible du 11 avril montre une boîte aux lettres américaine rose sur un fond vert sauge. Son sommet est arrondi, et celui de sa face avant, plus foncée, à gauche, l'est aussi. Un poteau, foncé sur son bord gauche, descend jusqu'en bas du canevas. Ilya Streltsyn peint la boîte aux lettres et le poteau avec les deux mêmes ombres intérieures. html est la boîte aux lettres. body est une grande boîte, rétrécie avec ses ombres jusqu'à être aussi fine que le poteau.

Les **Couleurs pédagogiques** permettent de distinguer les deux ombres, et la **Vue large** montre body avant qu'il rétrécisse.

{% include animations/2025-04-11.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  box-shadow:
    inset -95q 0#E78C,           /* rose, au-dessus, opaque à 80 % */
    inset 0 9in#8D424D           /* foncée, remplit toute la boîte */
}
& {                              /* html : la boîte aux lettres */
  margin: 80 105;                /* 190 × 140px */
  border-radius: 53q 53q 0 0;    /* sommet arrondi, 50,08px */
  background: #7a9a;             /* va à tout le canevas */
  * {                            /* body : le poteau */
    margin: -7-24-230 76;        /* 138 × 377px */
    scale: .22                   /* 30,36 × 82,94px */
```

## Comment ça marche

### 1. Deux boîtes

Le code n'a qu'une balise `<style>`. Le navigateur la met dans head, et aucun des deux n'est affiché. Il reste html et body.

- Le premier `*` vise les deux : ils partagent les ombres.
- `&`, en dehors de toute autre règle, vise html. Il reçoit les coins arrondis et le fond.
- Le `*` imbriqué vise ce qui est dans html. body est la seule boîte affichée qu'il touche.

### 2. Les tailles

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est lue en pixels, html remplit la hauteur de la fenêtre moins ses marges, et body remplit html moins les siennes.

html fait 400 − 2 × 105 = 190px de large et 300 − 2 × 80 = 140px de haut.

Pour body, `-7-24-230 76` donne quatre valeurs : -7 en haut, -24 à droite, -230 en bas et 76 à gauche. Un signe moins suffit pour commencer un nouveau nombre. Une marge négative agrandit la boîte : body fait 190 − 76 + 24 = 138px de large et 140 + 7 + 230 = 377px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 105 à 295 | 80 à 220 | 190 × 140px |
| body, avant `scale` | 181 à 319 | 73 à 450 | 138 × 377px |
| body, après `scale` | 234,82 à 265,18 | 220,03 à 302,97 | 30,36 × 82,94px |

### 3. L'ombre foncée remplit la boîte

Une ombre `inset` fonctionne comme un trou. Le trou a la forme de la boîte, et l'ombre est peinte partout dans la boîte sauf dans le trou.

`0 9in` descend le trou de 9 × 96 = 864px. La boîte la plus haute fait 377px, le trou sort donc des deux. Elles sont entièrement peintes en `#8D424D`, comme avec un fond.

### 4. L'ombre rose laisse la face avant

Dans une liste d'ombres, la première est au-dessus. `-95q 0` décale le trou de l'ombre rose vers la gauche de 95 × 0,945 = 89,76px. Le rose couvre les 89,76px de droite. Ce qui est encore dans le trou reste foncé.

Sur html, il reste 190 − 89,76 = 100,24px. Le trou a les coins arrondis de html : son coin de droite coupe le rose en courbe. La partie foncée a donc le coin de la boîte à gauche, et le coin du trou à droite, tous les deux avec un rayon de 53q = 50,08px. C'est la face avant de la boîte aux lettres, avec son sommet arrondi.

### 5. body rétrécit avec ses ombres

`scale:.22` rétrécit body autour de son centre, en (250 ; 261,5). Tout ce qu'il contient rétrécit aussi : les 89,76px de l'ombre deviennent 19,75px. Le poteau fait 30,36px de large, avec 19,75px de rose à droite et 10,61px de foncé à gauche.

Son sommet arrive à y = 220,03, juste sous la boîte aux lettres. Son bas, à y = 302,97, est juste en dehors du canevas. body n'a pas de `border-radius`, le poteau a donc des coins carrés.

### 6. Deux couleurs transparentes

Avec quatre chiffres, le dernier est l'opacité.

- `#E78C`, c'est `#EE7788` à 80 %. Cette couleur est toujours posée sur l'ombre foncée, et le mélange donne `#da6c7c`.
- `#7a9a`, c'est `#77AA99` à 67 %. Le fond de html va à tout le canevas, par-dessus le blanc de la page. Le mélange donne `#a4c6bb`.

### 7. Sur la cible

| | x | y | taille visible |
| --- | --- | --- | --- |
| boîte aux lettres | 105 à 295 | 80 à 220 | 190 × 140px |
| sa face avant | 105 à 205 | 80 à 220 | 100 × 140px |
| poteau | 235 à 265 | 220 à 300 | 30 × 80px |
| bord foncé du poteau | 235 à 245 | 220 à 300 | 10 × 80px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres sert à deux boîtes. Avec `&` à la place du premier `*` (147 caractères aussi), body ne peint rien : le poteau disparaît, et 2 400 pixels changent.
- `scale` rétrécit d'un coup la boîte et le décalage de l'ombre. Sans lui (137 caractères), body couvre une grande partie de la boîte aux lettres, et 18 433 pixels changent. Avec `transform:scale(.22`, la même image prend 157 caractères.
- L'ordre des ombres compte. Avec la foncée en premier (147 caractères aussi), elle cache tout le rose, et 14 263 pixels changent.
- `9in` n'a qu'un chiffre et va assez loin. `864px` donne la même image en 149 caractères. Avec `2in` (147 caractères aussi), le trou ne sort pas de body : le bas du poteau perd sa couche foncée, et 1 140 pixels changent.
- Les deux zéros de `border-radius` gardent le bas carré. Avec `53q` seul (139 caractères), les coins du bas de la boîte aux lettres sont arrondis aussi, et 1 800 pixels changent.
- `#E78C` prend deux caractères de moins que `#DA6C7C`, la version opaque du mélange. Avec elle, aucune composante de couleur ne bouge de plus de 8 sur 255. `#7a9a` prend aussi deux caractères de moins que `#A4C6BB`, et là, la limite est de 2. Chacune de ces deux valeurs opaques donne 149 caractères.
- Le -7 en haut de body remonte le poteau jusqu'à la boîte aux lettres. Avec `0-24-230 76` (146 caractères), le poteau commence à y = 224,3, et 150 pixels changent.
- Le -230 rend le poteau assez long. Avec `-7-24 0 76` (145 caractères), body ne fait que 147px de haut. Une fois rétréci, c'est un petit bloc posé sur la boîte aux lettres, et 2 924 pixels changent.
- `-7-24-230 76` n'a besoin que d'un seul espace, devant le nombre sans signe. Avec un espace devant chaque valeur, la même image prend 149 caractères.
- `95q` prend un caractère de moins que `90px`, et ce n'est pas tout à fait la même longueur : avec `90px`, 263 pixels changent, le long des bords entre le rose et le foncé.
- La règle de body est imbriquée. Côte à côte, avec `* *{`, la même image prend 149 caractères. Avec `body` à la place du `*` imbriqué, ou `html` à la place de `&`, elle en prend 150.
- Pas d'espace avant le `#` des ombres. Chacun ferait 148 caractères. Le 0 de `0.22` aussi.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 161 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 157 caractères.

## Si vous l'essayez chez vous

L'image de la cible est un JPEG, et ses couleurs sont un peu décalées : son fond est `#a4c5be`, là où le code peint `#a4c6bb`. Dans mon Chrome (version 159 au moment d'écrire), aucun pixel n'est strictement identique. Si je donne à chaque pixel la plus proche des trois couleurs du code, 63 diffèrent. Ils sont tous à moins de 1px du bord d'un coin arrondi.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 31 188 pixels changent. Ajouter `px` ne suffit pas : html et body font alors 0px de haut, il ne reste que la couleur du canevas, et 28 004 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
