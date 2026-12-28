---
title: "Sur la lune, sous l'œuf : deux ellipses jaunes en 103 caractères"
ref: 2024-10-25
permalink: /fr/2024/10/25/sur-la-lune-sous-l-oeuf/
description: "Comment un point médian, étiré 53 fois, et deux de ses ombres dessinent l'ellipse entaillée et l'ellipse entière de la cible CSS Battle du 25 octobre 2024."
target: /assets/targets/2024-10-25.png
target_url: https://cssbattle.dev/play/U6jnytK2S70tvGlRINya
colors: ["#623070", "#62306d", "#f7ec80"]
player: beo
chars: 103
score: 749.87
match: 100
code: |
  ·<body bgcolor=62307 text=F7EC8 style=margin:49%211q;scale:53+42.4;text-shadow:-1.44q+0#62306D,-.9vh+0>
---

La cible du 25 octobre montre deux ellipses jaune pâle côte à côte, sur un fond violet. Il manque une bouchée à droite de celle de gauche, comme une lune. Celle de droite est entière, comme un œuf. Beo tape un seul point médian, de 2px de large, et l'étire jusqu'à en faire l'œuf. Une ombre jaune fait la lune. Une seconde ombre, violette, se place entre les deux. Elle chevauche les deux, mais elle ne mord que la lune : elle passe sur l'une et sous l'autre.

Les **Couleurs pédagogiques** montrent l'ombre violette, presque de la même couleur que le fond.

{% include animations/2024-10-25.html lang=page.lang %}

## Le code, aéré

```css
·                              /* la seule chose dessinée : un point médian */
<body
  bgcolor=62307                /* lu comme #623070 : le canevas */
  text=F7EC8                   /* lu comme #F7EC80 : le point, et une ombre */
  style=
    margin:49%211q;            /* 196px en haut, 199,37px sur les côtés */
    scale:53+42.4;             /* 53 fois plus large, 42,4 fois plus haut */
    text-shadow:
      -1.44q+0#62306D,         /* violet : 1,36px à gauche, avant l'étirement */
      -.9vh+0                  /* jaune : 2,7px à gauche, avant l'étirement */
>
```

Cette version sert seulement à lire. Dans le vrai code, la valeur de `style` n'a ni espace ni retour à la ligne.

## Comment ça marche

Le dessin dépend de la police, et le code n'en nomme aucune. Mon Chrome prend alors Times. Avec Liberation Serif, une police libre, les ellipses ont la taille de la cible, mais elles ne sont pas à la bonne place. J'y reviens à la fin. J'ai mesuré les tailles ci-dessous avec cette police, et l'animation place les formes là où la cible les a.

### 1. Un point, puis un body

Le code commence par le point. Le navigateur ouvre body tout seul pour l'y mettre. Quand il lit `<body …>` juste après, body existe déjà : il lui ajoute seulement les attributs. J'ai vérifié dans la page : il y a un seul body, avec les trois attributs, et le point est dedans.

Il n'y a rien d'autre dans la page.

### 2. Un point étiré en ellipse

Le texte a la taille par défaut, 16px. Dans Liberation Serif, le point médian est alors un disque de 1,89px de large.

`scale:53+42.4` prend deux nombres, un pour la largeur et un pour la hauteur :

- 53 × 1,89 = 100px de large ;
- 42,4 × 1,89 = 80px de haut.

53 / 42,4 fait exactement 1,25, comme 100 / 80. Le disque devient une ellipse aux proportions de la cible.

### 3. Les ombres sont étirées aussi

L'étirement s'applique à tout ce que body peint, une fois le texte et ses ombres en place. Les petits décalages des ombres sont donc multipliés par 53, eux aussi :

| ombre | dans le code | avant l'étirement | sur le canevas |
| --- | --- | --- | --- |
| jaune | `-.9vh` | 2,7px vers la gauche | 143,1px vers la gauche |
| violette | `-1.44q` | 1,36px vers la gauche | 72,1px vers la gauche |

`1vh` fait 1 % de la hauteur du canevas, donc 3px. `1q` fait un quart de millimètre, environ 0,945px.

Sur la cible, il y a 144px d'une ellipse jaune à l'autre, et le bord de la bouchée est 72px à droite du bord gauche de la lune. La copie violette est donc à mi-chemin entre les deux autres.

### 4. Sur l'une, sous l'autre

Les ellipses font 100px de large, et il n'y a que 72px d'une copie à la suivante. La violette chevauche la lune à sa gauche et l'œuf à sa droite, de 28px à chaque fois. Pourtant, la cible n'a qu'une seule bouchée.

C'est une question d'ordre :

- dans une liste d'ombres, la première est peinte au-dessus des autres. La violette est écrite en premier, elle couvre donc l'ombre jaune ;
- le texte est peint par-dessus toutes ses ombres. Le point couvre donc la violette.

Pour vérifier, j'ai mis l'ombre violette en rouge. Elle coupe la lune, et s'arrête au bord de l'œuf. Avec les deux ombres écrites dans l'autre sens, la bouchée disparaît.

### 5. Un body de 1,28px

`scale` étire body autour de son propre centre. Tout dépend de la distance entre le point et ce centre.

La page fait 400px de large, et `211q` fait 199,37px de chaque côté. Il ne reste que 1,28px pour body, centré sur x = 200. La ligne de texte commence à son bord gauche, et le point dépasse à droite.

Sur la cible, le centre de l'œuf est à x = 272, donc 72px à droite du centre de body. Avant l'étirement, cela fait 72 / 53 = 1,36px.

Les marges des côtés doivent donc être précises. Elles déplacent le début de la ligne, mais pas le centre de body, et l'écart entre les deux est multiplié par 53. Avec `210q`, les marges perdent 0,94px, et les formes bougent de 49,8px.

La marge du haut est plus calme. `49%` se compte sur la largeur de la page, même en haut : 196px. body fait une ligne de haut, 18px, son centre est donc à y = 205. Quand cette marge change, le point et le centre de body bougent ensemble. Avec `48%`, soit 4px de moins, les formes ne montent que de 4px.

### 6. Deux violets

`bgcolor` et `text` sont de vieux attributs. Ils se passent de `#`, et ils ajoutent un 0 quand le dernier chiffre manque : `62307` devient `#623070`, et `F7EC8` devient `#F7EC80`. Les couleurs de la cible sont `#62306d` et `#f7ec7d` : à trois niveaux de bleu.

Dans une ombre, cette astuce n'existe pas. Une couleur avec un `#` a besoin de 3, 4, 6 ou 8 chiffres, `#62306D` est donc écrit en entier. C'est le violet exact de la cible, mais pas celui du canevas. Dans mon rendu, 5 119 pixels de l'ombre violette sont à trois niveaux de bleu du fond qui les entoure. Je ne le vois pas à l'œil.

## Notes de golf

J'ai fait ces rendus avec Liberation Serif. « La même image » veut dire qu'aucun pixel ne change, par rapport au code officiel. Sinon, un pixel compte comme changé quand un de ses canaux bouge de plus de 8.

- Sans l'ombre violette (87 caractères), la lune est une ellipse entière, et 1 217 pixels changent. C'est la taille de la bouchée. Avec les deux ombres inversées (103 caractères aussi), j'obtiens les mêmes 1 217 pixels.
- Sans l'ombre jaune (95 caractères), la lune disparaît, et 5 323 pixels changent.
- L'ombre jaune n'a pas de couleur. Avec `#F7EC80` écrit là aussi, la même image prend 110 caractères.
- La violette a besoin de la sienne. Sans `#62306D` (96 caractères), elle est jaune, les trois ellipses se fondent en une seule forme, et 5 385 pixels changent.
- Les `+` évitent les guillemets autour de `style`. Un `+` commence un nouveau nombre, là où un espace terminerait l'attribut. Avec des espaces et des guillemets, la même image prend 105 caractères. Avec des espaces et sans guillemets (103 caractères), le style s'arrête à `scale:53` : il n'y a plus d'ombres, l'œuf fait 100px de haut, et 7 197 pixels changent.
- Le `+0` est nécessaire. Une ombre a deux décalages, et s'il en manque un (101 caractères), toute la liste est ignorée : 5 322 pixels changent.
- Pas d'espace après un `%` : `49%211q` tient en un morceau. Avec `196+211q`, la même image prend 104 caractères.
- `211q` est difficile à remplacer. Avec `199` (102 caractères), les formes sont 18,8px trop à gauche, et 6 487 pixels changent. Avec `199.37px`, la même image prend 107 caractères.
- `-.9vh` prend un caractère de moins que `-2.7px`, qui donne la même image. `-1.44q` en prend un de moins que `-1.36px` : avec celui-ci, 27 pixels changent.
- `scale` prend directement les deux nombres. Avec `transform:scale(53,42.4)`, la même image prend 114 caractères. Avec un seul nombre, `scale:53` (98 caractères), les ellipses deviennent des disques, et 3 687 pixels changent.
- La couleur du texte est plus courte en attribut. Avec `color:F7EC80;` dans `style`, la même image prend 105 caractères.
- Les attributs se passent de leur dernier 0 et de leur `#`. Avec les deux zéros, la même image prend 105 caractères. Avec un `#` devant les deux couleurs, elle en prend 105 aussi.
- Les attributs remplacent une feuille de style. Avec `<style>&>*{`, des espaces, les mêmes couleurs en CSS et rien de fermé à la fin, la même image prend 108 caractères.
- Le point tient en un caractère. Écrit `&middot;`, la même image en prend 110. Avec un point final (103 caractères aussi), il ne reste rien sur le canevas : ce point est plus bas dans la ligne, et l'étirement l'envoie sous le canevas.
- body n'est jamais fermé. Avec `</body>`, la même image prend 110 caractères. Mais le dernier `>` est nécessaire : sans lui (102 caractères), la balise n'est jamais finie, et tout le canevas est blanc.

## Si vous l'essayez chez vous

Je compte un pixel comme différent de la cible quand un canal s'écarte de plus de 20.

Dans mon Chrome (version 159 au moment d'écrire, sur un Mac), le code officiel utilise Times, et 15 247 pixels diffèrent. L'image a les bonnes formes, mais le point donne des ellipses de 98 × 78px. L'œuf va de x = 210 à 308 et de y = 153 à 231. Sur la cible, il va de x = 222 à 322 et de y = 110 à 190.

Avec Liberation Serif, les ellipses font 100 × 80px, comme sur la cible. Mais elles sont environ 35px trop à droite et 42px trop bas, et 18 081 pixels diffèrent. À cette échelle, c'est très peu : avant l'étirement, le point n'est que 0,66px trop à droite et 1px trop bas.

Pour vérifier, j'ai déplacé le point de ces deux longueurs, à l'intérieur de l'étirement. Voici ce que j'obtiens :

| | mon rendu, déplacé | cible |
| --- | --- | --- |
| lune, bord gauche | x = 78,6 | x = 78 |
| bouchée, à y = 150 | x = 149,5 | x = 150 |
| œuf | x = 221,7 à 321,9 | x = 222 à 322 |
| haut et bas | y = 110 et 190 | y = 110 et 190 |

469 pixels diffèrent encore, tous à moins de 2px d'un bord. Le point de la police n'est pas un disque parfait, mais il en est très proche.

Un doctype ne change rien ici : toutes les longueurs ont leur unité, et j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
