---
title: "Un demi-tour, moins un pour cent : deux crochets verts en 178 caractères"
ref: 2025-02-05
permalink: /fr/2025/02/05/un-demi-tour-moins-un-pour-cent/
description: "Comment deux paragraphes vides à bordure ronde, un clip-path à quatre points et scale:-1-.99 dessinent les deux crochets de la cible CSS Battle du 5 février 2025."
target: /assets/targets/2025-02-05.png
target_url: https://cssbattle.dev/play/V8TJve015kex8RQnFslK
colors: ["#bfe33a", "#59a048"]
player: selenit
chars: 178
score: 673.33
match: 100
code: |
  <p><p><style>*{background:#BFE33A;p{border:solid 5ch#0658;border-radius:2in;padding:47%80;margin:30 95%-812-28;+*{scale:-1-.99;margin:172}clip-path:polygon(0 0,1e4%0,45%23%,0 95%
---

La cible du 5 février montre deux crochets verts sur un fond vert citron. Celui de gauche monte depuis le bord du bas, tourne en arche et s'arrête net près du milieu. Celui de droite est le même, après un demi-tour. Ilya Streltsyn dessine un grand cadre arrondi avec un paragraphe vide, et le découpe en crochet avec quatre points. Un second paragraphe fait pareil, puis `scale:-1-.99` le retourne et le raccourcit de 1 %.

Utilisez **Couleurs pédagogiques** pour distinguer les deux paragraphes, et **Vue large** pour voir ce qui dépasse du canevas.

{% include animations/2025-02-05.html lang=page.lang %}

## Le code, aéré

```css
<p><p>
<style>
* {                            /* html, body, et les p aussi */
  background: #BFE33A;         /* vert citron */
  p {                          /* les deux p */
    border: solid 5ch#0658;    /* 40px, vert transparent */
    border-radius: 2in;        /* 192px demandés, 120px obtenus */
    padding: 47%80;            /* 180,5px, 80px */
    margin: 30 95%-812-28;     /* haut, droite, bas, gauche */
    + * {                      /* le second p seulement */
      scale: -1-.99;           /* un demi-tour, 1 % plus court */
      margin: 172
    }
    clip-path: polygon(        /* de nouveau les deux p */
      0 0,                     /* (0 ; 0) */
      1e4%0,                   /* (24 000 ; 0) */
      45%23%,                  /* (108 ; 101,4) */
      0 95%                    /* (0 ; 418,9) */
```

## Comment ça marche

### 1. Deux paragraphes qui se suivent

Un `<p>` ne peut pas en contenir un autre, le second `<p>` ferme donc le premier. body reçoit deux p vides. Le `<style>` se retrouve dans le second, et il n'est pas affiché.

- `*` vise tout : html, body, les deux p.
- `p{` est imbriqué dedans, il vise donc les deux p.
- `+*` est imbriqué encore une fois. Il veut dire « l'élément juste après un p ». Ici, c'est le second p seulement.

Les deux règles des p ont la même spécificité. `margin:172` vient après, il gagne donc sur le second p. Le `clip-path` est écrit après la règle imbriquée, mais il appartient toujours à `p{` : je lis le même polygone sur les deux.

### 2. Une boîte sans contenu

La page n'a pas de doctype, elle est donc en mode quirks, et les longueurs de `padding` et de `margin` se passent d'unité. body garde sa marge par défaut de 8px : il fait 400 − 16 = 384px de large. C'est sur cette largeur que se comptent les pourcentages, même pour le haut et le bas.

- `5ch` vaut cinq fois la largeur d'un `0`. Dans mon Chrome, en Times 16px, cela fait 5 × 8 = 40px.
- `47%80` donne 47 % de 384 = 180,5px en haut et en bas, et 80px sur les côtés.
- `95%` à droite fait 364,8px de marge. À gauche, `-28` rend 28px. Il reste 384 + 28 − 364,8 = 47,2px, moins que les 240px de padding et de bordure. Le contenu fait donc 0px de large.

La boîte fait 2 × 80 + 2 × 40 = 240px de large et 2 × 180,5 + 2 × 40 = 441px de haut. Voici où arrivent les deux p, avant le demi-tour :

| | x | y |
| --- | --- | --- |
| premier p | -20 à 220 | 30 à 470,9 |
| second p | 180 à 420 | -169,1 à 271,9 |

Pour le premier, 8 − 28 = -20. Sa marge du haut fusionne avec celle de body, et la plus grande gagne : 30px.

Pour le second, 8 + 172 = 180. La marge du bas du premier p et celle du haut du second fusionnent aussi. L'une est négative, elles s'additionnent donc : 172 − 812 = -640px. Et 470,9 − 640 = -169,1.

### 3. Une arche à chaque bout

`2in` fait 192px. Deux rayons de 192px ne tiennent pas dans 240px, le navigateur les réduit donc tous à 120px, la moitié de la largeur. Le haut de la boîte est un demi-cercle, de 120px à l'extérieur et 80px à l'intérieur. Le bas est pareil. Entre les deux, il y a deux jambes droites de 40px.

### 4. Un vert fait de deux couleurs

`#0658` a quatre chiffres. Le dernier est l'opacité : `88` en hexadécimal sur `ff`, soit 53 %. Le fond d'un p passe sous sa bordure par défaut, et il est vert citron comme le reste. Le vert foncé sur le vert citron donne `#59a048`. La cible a `#5a9f48`, à un niveau près sur le rouge et sur le vert.

L'intérieur des p est vert citron aussi, mais il ne cache rien : une fois découpés, les deux p ne se chevauchent pas.

### 5. Quatre points, dont un très loin

Les pourcentages du `polygon` se comptent sur la boîte, 240 × 441px. Pour le premier p, sur le canevas :

| point | dans la boîte | sur le canevas |
| --- | --- | --- |
| `0 0` | (0 ; 0) | (-20 ; 30) |
| `1e4%0` | (24 000 ; 0) | (23 980 ; 30) |
| `45%23%` | (108 ; 101,4) | (88 ; 131,4) |
| `0 95%` | (0 ; 418,9) | (-20 ; 448,9) |

- Le côté du haut suit le haut de la boîte. Il ne coupe rien.
- Le deuxième côté revient de très loin jusqu'à (88 ; 131,4). Il est presque plat, et il coupe la jambe de droite : c'est le bout du crochet. Il descend de 101,4px sur presque 24 000, donc de 0,17px sur les 40px de la bande. Au niveau de la bande, il est à y = 131,0, et la cible s'arrête à 131.
- Le troisième côté descend vers la gauche. Il part du creux de l'arche et reste à l'écart de la jambe de gauche dans le canevas : à y = 300, il est encore à x = 31, et la jambe s'arrête à x = 20.

Le reste de la jambe de droite a disparu.

### 6. Le demi-tour

`-1-.99`, ce sont deux nombres, `-1` et `-.99` : le signe moins suffit à commencer le second. Le premier retourne le p de gauche à droite, le second le retourne de haut en bas. Ensemble, ils font un demi-tour autour du centre de la boîte, (300 ; 51,4).

Le clip-path s'applique avant le retournement, il tourne donc avec le p. L'arche passe en bas, le bout plat à gauche, et la longue jambe monte à droite, au-delà du haut du canevas.

### 7. Le pour cent qui manque

Avec `-1` seul, le second crochet est un peu trop bas. `-.99` rapproche chaque point de y = 51,4, de 1 % :

| second crochet | avec `-1` | avec `-.99` | cible |
| --- | --- | --- | --- |
| bas | 271,9 | 269,7 | 270 |
| bout plat | 170,8 | 169,7 | 170 |

Le bas est plus loin du centre, il remonte donc de 2,2px, et le bout plat de 1,2px. Les deux arrivent à moins de 0,4px de la cible.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule forme sert deux fois. Sans `scale:-1-.99;` (165 caractères), le second crochet n'est pas retourné, et 18 566 pixels changent.
- `-1-.99` se passe d'espace et de `0`. Avec `-1 -.99` ou `-1-0.99`, la même image prend 179 caractères.
- Il faut le `clip-path` : sans lui (138 caractères), les deux cadres sont entiers, et 8 774 pixels changent. Avec trois points, sans `45%23%,` (171 caractères), la jambe de droite reste, et 8 764 pixels changent.
- `1e4%` est la façon courte d'écrire 10 000 %. Avec `100%` (178 caractères aussi), le bout du crochet est en biais, et 5 723 pixels changent. Avec `999%` (178 caractères), 459 pixels changent encore.
- Quatre points en remplacent cinq. Avec une marche au bord de la boîte, `polygon(0 0,99%0,99%23%,45%23%,0 95%`, le code prend 184 caractères, et 104 pixels changent.
- Le `clip-path` vient en dernier, sa parenthèse reste donc ouverte. Avant `+*{`, il lui faut un `)` et un `;`, et on n'économise qu'un `}` : la même image prend 179 caractères.
- `95%` évite une largeur. Avec `margin:30 0-812-28;width:0`, la même image prend 184 caractères. Avec `0` et sans largeur (176 caractères), le premier p fait 412px de large, et 18 101 pixels changent.
- `-812` est sur le premier p, le second se contente donc d'une seule valeur. Avec `margin:30 95%0-28` et `margin:-640 172`, les boîtes sont au même endroit, mais le code prend 180 caractères. 239 pixels changent, de 15 niveaux sur 255 au plus.
- `47%80` se passe d'espace. Avec `181 80`, le code prend 179 caractères, la boîte fait 442px de haut, et 1 546 pixels changent.
- `2in` évite d'écrire `120px`, qui donne la même image en 180 caractères. Avec `50%` (178 caractères), les arches deviennent de longues ellipses, et 13 257 pixels changent. Avec `1in` (178 caractères), les coins sont trop petits, et 7 624 pixels changent.
- `5ch` a un caractère de moins que `40px` ou `10vw`. Les deux donnent la même image en 179 caractères.
- `#0658` a deux caractères de moins qu'une couleur opaque comme `#5A9F48`. Avec `#5A9F48` (180 caractères), 28 538 pixels changent, mais 27 675 d'un seul niveau.
- `5ch#0658`, `95%-812-28`, `1e4%0` et `45%23%` se passent d'espace. Chaque espace ajouterait un caractère pour la même image.
- Les marges et le padding n'ont pas d'unité. Avec `px`, la même image prend 189 caractères : `px-28px` serait lu comme une seule longue unité, il faut donc un espace devant `-28px`.
- `+p` à la place de `+*` donne la même image en 178 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 189 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 28 396 pixels diffèrent de la cible. 27 152 sont décalés d'un seul niveau : c'est le vert. Les 1 244 autres sont le long des bords.

Il n'y a pas de texte, mais `5ch` suit la police. Dans mon Chrome, la police par défaut est Times, et Times New Roman donne la même image. Avec Arial, la bordure fait 44px, et 10 197 pixels changent.

La page fait 420px de large et 471px de haut, elle défile donc. Si la barre de défilement prend de la place, 15px dans mon test, body est plus étroit, `47%` vaut moins, et le bas du second crochet remonte de 269,7 à 241,6.

La page ne doit pas avoir de doctype. Avec un doctype, le padding et les marges sans unité sont ignorés, et 40 845 pixels changent. Avec la version en `px` des notes de golf, le doctype ne change rien. Le juge de CSS Battle donne 100 % au code officiel.
