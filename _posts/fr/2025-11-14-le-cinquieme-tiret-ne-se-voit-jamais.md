---
title: "Le cinquième tiret ne se voit jamais : deux montants et quatre barreaux en 98 caractères"
ref: 2025-11-14
permalink: /fr/2025/11/14/le-cinquieme-tiret-ne-se-voit-jamais/
description: "Comment cinq tirets géants et l'ombre de body dessinent l'échelle de la cible CSS Battle du 14 novembre 2025."
target: /assets/targets/2025-11-14.png
target_url: https://cssbattle.dev/play/YakXbvaG93yjoBB6KxN4
colors: ["#4f77ff", "#f0cd48"]
player: emohdaziz
chars: 98
score: 757.19
match: 100
code: |
  -----<stYle>&{background:#25fc;color:f0cd48;margin:7 102;*{box-shadow:0 111Q 0 63Q}font:571Q/60px"
---

La cible du 14 novembre ressemble à une échelle : deux montants jaunes et quatre barreaux jaunes sur un fond bleu vif. Les barreaux ne touchent pas les montants, et le tout descend jusqu'en bas du canevas. Mohamed Ali tape cinq tirets et les rend géants. Quatre d'entre eux sont les barreaux. Le cinquième est sous le canevas, mais il allonge body. L'ombre de body, percée d'un trou à la taille de body, fait les deux montants.

Les **Couleurs pédagogiques** permettent de distinguer les tirets de l'ombre, et la **Vue large** montre le cinquième tiret et le reste de l'ombre.

{% include animations/2025-11-14.html lang=page.lang %}

## Le code, aéré

```css
-----                             /* cinq tirets, le texte de body */
<stYle>
& {                               /* html */
  background: #25fc;              /* le canevas : un bleu translucide */
  color: f0cd48;                  /* les tirets et l'ombre */
  margin: 7 102;                  /* html : 196px de large, body : 180px */
  * {                             /* body */
    box-shadow: 0 111Q 0 63Q      /* 104,9px plus bas, 59,5px de plus de chaque côté */
  }
  font: 571Q/60px"                /* 539,5px, lignes de 60px */
```

## Comment ça marche

### 1. Deux boîtes

Le code n'a pas d'autre balise que style. Le navigateur ajoute html et body, et les tirets sont le texte de body. Ici, `&` vise html.

La page n'a pas de doctype, elle est donc en mode quirks : dans les marges, les nombres sans unité sont lus en pixels. `margin:7 102` met 7px au-dessus et en dessous de html, et 102px de chaque côté. body garde la marge par défaut du navigateur, 8px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 102 à 298 | 7 à 323 | 196 × 316px |
| body | 110 à 290 | 15 à 315 | 180 × 300px |

Les 180px entre x = 110 et x = 290 sont exactement l'espace entre les deux montants.

### 2. Un tiret par ligne

1Q est un quart de millimètre, environ 0,945px. `571Q` fait 539,5px. À cette taille, mon Chrome utilise Times, et chaque tiret prend 179,7px sur la ligne.

Le navigateur peut passer à la ligne après un tiret. Deux tirets prendraient 359,3px, et body en a 180. Il y a donc un tiret par ligne. `60px` est la hauteur d'une ligne : les tirets sont espacés de 60px, comme les barreaux de la cible.

### 3. Le trait tombe une ligne plus bas

La police est environ neuf fois plus haute que la ligne. Le trait d'un tiret ne reste pas dans sa ligne. Dans mon Chrome, la première ligne va de y = 15 à y = 75, et le trait de son tiret va de y = 81,7 à y = 115,4, dans la deuxième ligne.

C'est pareil pour les quatre autres. Le trait du cinquième tiret commence à y = 321,7. Le canevas s'arrête à 300, on ne le voit donc jamais.

### 4. Une ombre fait les montants

À l'intérieur de `&{…}`, `*` vise tout ce qui est dans html. Seul body y a une boîte : head et style ne sont pas affichés. body est donc le seul à recevoir l'ombre.

- `63Q`, l'étalement, fait 59,5px. L'ombre va de x = 110 − 59,5 = 50,5 à x = 290 + 59,5 = 349,5.
- `111Q`, le décalage vertical, fait 104,9px. Le haut de l'ombre est à y = 15 − 59,5 + 104,9 = 60,4.

Il n'y a pas de flou : les bords sont nets. Une ombre n'est jamais peinte sous sa propre boîte, même quand la boîte est transparente. body y fait un trou de 180px, et il reste une barre de chaque côté.

Les bords extérieurs et le haut des montants viennent donc de l'ombre. Leurs bords intérieurs sont les bords de body. Les tirets ne font que les barreaux.

### 5. À quoi sert le cinquième tiret

En mode quirks, body remplit la hauteur de la fenêtre, moins les marges : 300 − 2 × 7 − 2 × 8 = 270px. Il s'arrêterait à y = 285. Quatre lignes de 60px y tiennent et ne changent rien.

L'ombre descend bien plus bas que le canevas. Sous y = 285, body ne la cacherait plus, et elle remplirait les 15 derniers pixels de hauteur entre les montants.

Cinq lignes font 300px. body s'allonge, et son bas descend à y = 315. Le trou va maintenant au-delà du bas du canevas.

### 6. Un jaune, et un bleu translucide

L'ombre n'a pas de couleur à elle, elle prend donc celle du texte. `f0cd48` n'a pas de `#` : le mode quirks l'accepte pour `color`.

`#25fc` est le raccourci de `#2255ffcc`, un bleu opaque à 80 %. Derrière, la page est blanche. Dans mon Chrome, cela donne `#4e77ff`.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| montant gauche | 50 à 110 | 60 à 300 | 60 × 240px |
| montant droit | 290 à 350 | 60 à 300 | 60 × 240px |
| barreaux | 130 à 270 | 80, 140, 200 et 260 | 140 × 40px chacun |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Avec quatre tirets (97 caractères), body s'arrête à y = 285. Une bande jaune apparaît en bas, entre les montants, et 1 390 pixels changent.
- Les tirets n'ont pas besoin de balise. Ils sont tapés juste avant `<stYle>`, et le navigateur les met dans body.
- `font` vient en dernier, après la règle imbriquée. Son `"` ouvre un nom de police et ne le ferme jamais : la fin du code s'en charge. Avec `font` avant la règle imbriquée, il faut fermer ce nom, et la même image prend 99 caractères.
- Ce `"` est le nom de police le plus court. Sans lui (97 caractères), toute la déclaration est ignorée, et 18 597 pixels changent.
- Le `px` de la hauteur de ligne doit rester. Avec `60` seul (96 caractères), une ligne fait 60 fois la taille de la police. Les barreaux disparaissent, et 18 979 pixels changent.
- La règle de body est imbriquée. Avec `}&>*{` après la règle de html, la même image prend 101 caractères. Avec `body` à la place de `*`, elle prend 101 caractères aussi.
- L'ombre doit être sur body. Directement sur html, sans règle imbriquée (96 caractères), les montants sont 8px trop à l'extérieur et 8px trop hauts, et 9 222 pixels changent.
- `63Q` prend un caractère de moins que `60px`, et `111Q` un de moins que `105px`. Avec les deux en px, le code prend 100 caractères, et 598 pixels changent, tous sur les bords extérieurs et le haut des montants.
- `571Q` prend un caractère de moins que `540px`. Avec `540px`, le code prend 99 caractères, et 1 328 pixels changent légèrement, sur les bords des barreaux.
- Le bleu translucide est plus court. Avec `#4f77ff`, la couleur de la cible, le code prend 100 caractères.
- `color` se passe du `#`. Avec lui, la même image prend 99 caractères. `background` en a besoin : avec `25fc` (97 caractères), le canevas est blanc.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 102 caractères.
- Rien n'est fermé à la fin. Avec `"}</style>` en plus, la même image prend 108 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 74 506 pixels diffèrent de la cible. Pour 68 800 d'entre eux, il ne s'agit que du bleu, d'un seul niveau : `#4e77ff` dans mon rendu, `#4f77ff` dans la cible. C'est trop peu pour se voir. Pour les 5 706 autres :

- 598 sont sur les bords extérieurs et le haut des montants, qui tombent entre deux pixels. Avec `105px` et `60px` dans l'ombre, les montants sont ceux de la cible.
- 5 108 sont autour des barreaux. Dans mon rendu, le trait d'un tiret fait 132,5 × 33,7px, et le premier commence en (131,1 ; 81,7). Dans la cible, il fait 140 × 40px et commence en (130 ; 80). C'est la police qui en décide. Avec ` Arial` ajouté après le `"`, les tirets sont plus grands, et 10 740 pixels changent.

L'animation se termine avec les barreaux là où la cible les place.

La page ne doit pas avoir de doctype. Avec un doctype, mon Chrome ignore les marges sans unité et la couleur sans `#`, et 77 608 pixels changent. Avec `px` et `#` en plus, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
