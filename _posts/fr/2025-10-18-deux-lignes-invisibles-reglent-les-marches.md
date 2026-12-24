---
title: "Deux lignes invisibles règlent les marches : un Y aux ailes en escalier en 138 caractères"
ref: 2025-10-18
permalink: /fr/2025/10/18/deux-lignes-invisibles-reglent-les-marches/
description: "Comment quatre boîtes imbriquées, dessinées par leurs seules bordures, et deux espaces insécables font le Y vert de la cible CSS Battle du 18 octobre 2025."
target: /assets/targets/2025-10-18.png
target_url: https://cssbattle.dev/play/BNqeBbXB31LayJyfmGNA
colors: ["#ffeb99", "#4a9a86"]
player: levito
chars: 138
score: 707.36
match: 100
code: |
   <dl> <p><style>&{background:#FD59}*{margin:90 185 30;border:5vh solid#4A9A86;*{height:30;margin:-75-170;border-width:0 100;*{margin:12-70
---

La cible du 18 octobre montre un Y vert sur un fond jaune pâle : une tige verticale au centre et, de chaque côté, une aile qui monte vers l'extérieur en trois marches. Veit Lehmann utilise quatre boîtes, l'une dans l'autre, et dessine tout avec leurs bordures. html est la tige. body, dl et p sont les trois rangées des ailes : de larges bordures autour d'un milieu vide.

Le code contient deux caractères invisibles : des espaces insécables (U+00A0), un tout au début et un après `<dl>`. Chacun compte dans les 138 caractères, et l'étape 5 montre à quoi ils servent. Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes.

{% include animations/2025-10-18.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;<dl>                     /* un vrai espace insécable, puis une liste */
&nbsp;<p>                      /* un autre, puis p dans dl */
<style>
& { background: #FD59 }        /* html : va à tout le canevas */
* {                            /* toutes les boîtes */
  margin: 90 185 30;           /* html : 30 × 180px */
  border: 5vh solid#4A9A86;    /* 15px : html est tout en bordure */
  * {                          /* body, dl et p */
    height: 30;                /* une rangée */
    margin: -75 -170;          /* body : plus haut, et 340px de large */
    border-width: 0 100;       /* seulement les côtés, 100px chacun */
    * {                        /* dl et p */
      margin: 12 -70           /* 30px vers l'intérieur, 30px plus bas */
```

## Comment ça marche

### 1. Quatre boîtes, l'une dans l'autre

Le premier espace insécable est du texte, le navigateur ouvre donc body tout de suite. Ensuite dl va dans body, p dans dl, et la balise style dans p. head et style ne sont pas affichés. Il reste quatre boîtes : html, body, dl et p.

Les règles sont imbriquées de la même façon :

- `*` vise les quatre boîtes ;
- le deuxième `*` vise ce qui est dans un autre élément : body, dl et p ;
- le troisième vise ce qui est deux niveaux plus bas : dl et p.

`*` ne pèse rien : quand deux règles fixent la même propriété, c'est la dernière qui gagne. La couleur et le style de la bordure sont écrits une seule fois, pour tout le monde.

Dans mon Chrome, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 185 à 215 | 90 à 270 | 30 × 180px |
| body | 30 à 370 | 30 à 60 | 340 × 30px |
| dl | 60 à 340 | 60 à 90 | 280 × 30px |
| p | 90 à 310 | 90 à 120 | 220 × 30px |

### 2. html est tout en bordure

Les marges laissent 400 − 2 × 185 = 30px de large. La page n'a pas de doctype, elle est donc en mode quirks : les marges sans unité sont lues en px, et html remplit la hauteur de la fenêtre, moins ses marges. Cela fait 300 − 90 − 30 = 180px.

`5vh` fait 5 % des 300px du canevas : 15px. La bordure gauche et la bordure droite prennent 2 × 15 = 30px, toute la largeur. Il ne reste pas d'intérieur, seulement une barre verte.

### 3. body s'étale à partir de rien

L'intérieur de html fait 0px de large. Une marge négative rend une boîte plus large que son parent : body fait 0 + 2 × 170 = 340px, centré sur la tige.

`border-width:0 100` retire les bordures du haut et du bas, et donne 100px à celles des côtés. Les 140px du milieu restent vides. Avec `height:30`, les deux bordures latérales sont des blocs de 100 × 30px.

L'intérieur de html commence à y = 105, sous sa bordure du haut. La marge de -75px fait monter body à y = 30.

### 4. 30px vers l'intérieur à chaque marche

dl est dans body, entre les deux bordures. Il y a 140px à cet endroit, et la marge de -70px donne 140 + 2 × 70 = 280px. De chaque côté, dl revient sur 70px d'une bordure large de 100px. Il commence donc 100 − 70 = 30px plus à l'intérieur.

p suit la même règle dans dl. Entre les bordures de dl, il reste 280 − 2 × 100 = 80px, et p fait 80 + 2 × 70 = 220px : encore 30px de moins de chaque côté. Ses bordures font aussi 100px, il reste donc 220 − 200 = 20px vides au milieu.

### 5. À quoi servent les deux espaces insécables

Un espace normal entre deux blocs ne produit rien. Un espace insécable est un vrai caractère : il crée une ligne de texte, de 18px de haut dans mon Chrome, sur laquelle il n'y a rien à voir.

- Le premier est dans body, avant dl. dl vient après la ligne, puis après sa marge : 18 + 12 = 30px sous le haut de body.
- Le second est dans dl, avant p. Il fait descendre p de 30px de la même façon.

La ligne a un deuxième effet : elle sépare les marges. Sans elle, la marge du haut d'une boîte fusionne avec celle de son parent. J'ai mesuré le haut de chaque boîte :

| | body | dl | p |
| --- | --- | --- | --- |
| code officiel | 30 | 60 | 90 |
| sans le premier espace | 42 | 42 | 72 |
| sans le second | 30 | 60 | 60 |
| sans les deux | 42 | 42 | 42 |

Avec un espace normal à la place d'un espace insécable, j'obtiens les mêmes positions que sans lui.

### 6. La tige comble le trou

La rangée de p a un trou de 20px au milieu, de x = 190 à x = 210. Sur la cible, il n'y en a pas : cette rangée est verte de x = 90 à x = 310.

C'est html qui le remplit. Il commence à y = 90, comme p, et va de x = 185 à x = 215. p n'a pas de fond, html se voit donc au travers.

### 7. Un jaune à quatre chiffres

`#FD59`, c'est `#FD5` avec une opacité de 9/15, soit 60 %. Le fond de html va à tout le canevas, par-dessus la page blanche. Le résultat est `#ffeb99`, un jaune bien plus pâle.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Sans le premier espace insécable (137 caractères), 9 780 pixels changent. Sans le second (137 caractères), 7 500 pixels changent. Sans les deux (136 caractères), 15 300 pixels changent.
- Un espace normal ne les remplace pas. À la place du premier, 9 780 pixels changent, et à la place du second, 7 500, toujours avec 138 caractères. Avec deux points de ponctuation `.` (138 caractères), les boîtes sont à la bonne place, mais les points se voient : 16 pixels changent.
- `#FD59` donne un jaune pâle en cinq caractères. Avec `#FFEB99`, la même image prend 140 caractères.
- Le fond est seulement sur html. Sur `*` (136 caractères), le jaune transparent est peint une deuxième fois au milieu des trois rangées, et 7 200 pixels changent.
- Le troisième `*` sert à deux boîtes. Avec `dl,p` à sa place, la même image prend 141 caractères.
- `dl` peut contenir p, et son nom n'a que deux lettres. Avec `<p>` à sa place (137 caractères), le second p ferme le premier, les deux boîtes ne sont plus imbriquées, et 6 660 pixels changent.
- Sans la dernière règle (123 caractères), dl et p reçoivent aussi les marges de body, ils dépassent en haut du canevas, et 12 060 pixels changent.
- Les règles sont imbriquées. Écrites côte à côte, avec `*{`, `* *{` et `* * *{`, la même image prend 144 caractères.
- `5vh` prend un caractère de moins que `15px`. Avec `15` (137 caractères), `border` est refusé, et il ne reste rien de vert : 23 100 pixels changent.
- Les marges, la hauteur et l'épaisseur des bordures n'ont pas d'unité. Cela économise aussi des espaces : `-75-170` est lu comme deux nombres, mais `-75px-170px` ne donne pas deux longueurs, il faut un espace. Avec `px`, la même image prend 158 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 139 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 149 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), toutes les formes sont identiques à la cible. Seul le jaune est un peu différent : `#ffeb99` dans mon rendu, `#ffea9b` sur la cible, donc un niveau d'écart sur le vert et deux sur le bleu.

La page ne doit pas avoir de doctype. Avec un doctype, les nombres sans unité sont ignorés, et 63 236 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, la tige s'arrête à y = 120, et 4 500 pixels changent. Avec en plus `height:150px` sur html, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
