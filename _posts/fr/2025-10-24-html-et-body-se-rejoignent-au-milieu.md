---
title: "html et body se rejoignent au milieu : cinq blocs pâles en 125 caractères"
ref: 2025-10-24
permalink: /fr/2025/10/24/html-et-body-se-rejoignent-au-milieu/
description: "Comment deux boîtes vides aux trois mêmes ombres, dont une retournée par scale:-1, dessinent la cible CSS Battle du 24 octobre 2025."
target: /assets/targets/2025-10-24.png
target_url: https://cssbattle.dev/play/yjOl71XF3Zo8MpJlkpN4
colors: ["#5076ff", "#ffeff2"]
player: gunnar
chars: 125
score: 721.52
match: 100
code: |
   <style>*{color:FFEFF2;margin:50 75%50%50;box-shadow:-5ch 0,0-5ch,132q 79q;*{background:#14fb;scale:-1;margin:150-250-150 250
---

La cible du 24 octobre montre cinq blocs rose très pâle en diagonale, sur un fond bleu vif : deux en haut à gauche, un au centre, deux en bas à droite. Seul celui du centre est un carré. Gunnar Bittersmann utilise html et body comme deux boîtes vides aux trois mêmes ombres, et `scale:-1` retourne body. Cela fait six ombres pour cinq blocs : deux d'entre elles arrivent l'une sur l'autre, au centre.

Le code commence par un caractère qu'on ne voit pas : un espace insécable (U+00A0). Il compte dans les 125 caractères, et l'étape 7 montre à quoi il sert. Activez **Couleurs pédagogiques** pour voir quelles ombres viennent de html et lesquelles viennent de body, et **Vue large** pour voir où va la troisième ombre de body avant le retournement.

{% include animations/2025-10-24.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;<style>                  /* un vrai espace insécable : 1 caractère */
* {                            /* html, et body aussi */
  color: FFEFF2;               /* la couleur des ombres */
  margin: 50 75% 50% 50;       /* html : 50 × 50px */
  box-shadow:
    -5ch 0,                    /* 40px à gauche */
    0 -5ch,                    /* 40px en haut */
    132q 79q;                  /* le centre */
  * {                          /* body */
    background: #14fb;         /* va sur tout le canevas */
    scale: -1;                 /* retourne body et ses ombres */
    margin: 150 -250 -150 250  /* 50 × 50px aussi, en bas à droite */
```

## Comment ça marche

### 1. Une boîte de 50px

Il n'y a pas de doctype, la page est donc en mode quirks : une marge sans unité est lue en px, et html remplit la hauteur de la fenêtre, moins ses marges.

Les pourcentages d'une marge se calculent sur la largeur, même en bas. `75%` fait 300px et `50%` fait 200px, sur 400px. html fait donc 400 − 50 − 300 = 50px de large et 300 − 50 − 200 = 50px de haut. Il n'a pas de fond : la boîte elle-même ne se voit pas.

### 2. Trois ombres

Les ombres n'ont pas de couleur, elles prennent donc celle du texte, `FFEFF2`. En mode quirks, `color` accepte une couleur hexadécimale sans son `#`. Il n'y a pas de flou, chaque ombre est donc une copie nette de la boîte :

- `-5ch 0` : `5ch` est cinq fois la largeur d'un 0, soit 40px dans mon Chrome. Cette copie est 40px plus à gauche.
- `0-5ch` : la même distance, vers le haut.
- `132q 79q` : `q` est un quart de millimètre. Cette copie est 124,72px plus à droite et 74,65px plus bas.

Une ombre n'est jamais peinte sous sa propre boîte, même quand la boîte est vide. Les deux premières copies n'avancent que de 40px : 10px de chacune restent sous la boîte et ne sont pas peints. C'est pour cela que ces blocs ne sont pas des carrés : l'un fait 40 × 50px, l'autre 50 × 40px. Ils se touchent en un seul point, le coin en haut à gauche de html.

### 3. La même taille pour body

Le second `*` est dans le premier : il vise ce qui est à l'intérieur de html, donc body. Il vise aussi head et style, mais ils ne sont pas affichés.

body garde la couleur et les ombres, et reçoit de nouvelles marges. Elles vont par paires : 250 et -250 sur les côtés, 150 et -150 en haut et en bas. La somme de chaque paire est 0, body garde donc la taille de html. Il se déplace seulement, de 250px vers la droite et de 150px vers le bas :

| | x | y |
| --- | --- | --- |
| html | 50 à 100 | 50 à 100 |
| body | 300 à 350 | 200 à 250 |

### 4. Le retournement

`scale:-1` retourne body de gauche à droite et de haut en bas, autour de son centre. La boîte reste au même endroit, mais ses ombres changent de côté : la gauche devient la droite, le haut devient le bas. La troisième part vers le haut et vers la gauche, et revient au centre.

Sur la cible, je mesure :

| | x | y | taille | dessiné par |
| --- | --- | --- | --- | --- |
| en haut à gauche | 10 à 50 | 50 à 100 | 40 × 50px | html |
| en haut à gauche | 50 à 100 | 10 à 50 | 50 × 40px | html |
| au centre | 175 à 225 | 125 à 175 | 50 × 50px | html et body |
| en bas à droite | 350 à 390 | 200 à 250 | 40 × 50px | body |
| en bas à droite | 300 à 350 | 250 à 290 | 50 × 40px | body |

### 5. Deux ombres au centre

La troisième ombre de html commence à x = 50 + 124,72 = 174,72 et y = 50 + 74,65 = 124,65. Celle de body commence à x = 300 − 124,72 = 175,28 et y = 200 − 74,65 = 125,35. Elles ont la même taille et la même couleur, et moins de 1px les sépare. Je vois un seul carré.

Sur la cible, ses bords sont à 175 et 225 en largeur, et à 125 et 175 en hauteur. Chaque ombre est donc décalée de 0,28px sur les côtés et de 0,35px en hauteur, dans des sens opposés.

### 6. Un bleu qui laisse passer le blanc

`#14fb` a quatre chiffres. C'est la forme courte de `#1144ffbb` : la dernière paire est l'opacité, 187 sur 255, soit 73,3 %.

html n'a pas de fond, celui de body va donc sur tout le canevas, et le carré de body n'a pas le sien. En dessous, le canevas est blanc. Le mélange est un bleu plus clair : dans mon Chrome, le fond est `#5076ff`.

### 7. Le caractère invisible

Pour l'analyseur HTML, un espace insécable n'est pas un blanc. Il ouvre body, et la balise style se retrouve elle aussi dans body. L'espace crée une ligne de texte, de 18px de haut dans mon Chrome, où il n'y a rien à voir.

Sans lui, la balise style va dans head et body est vide. body garde sa place et sa taille, mais html passe à 200px de haut dans mon Chrome. C'est 150px de trop, la marge du haut de body. Les ombres de html s'étirent avec lui : celle de gauche descend jusqu'à y = 250, et celle du centre dépasse en bas du canevas.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'espace insécable coûte un caractère. Sans lui (124 caractères), 12 379 pixels changent. Un espace simple (125 caractères) est ignoré par l'analyseur, et les mêmes 12 379 pixels changent. Un point (125 caractères) crée aussi une ligne, mais il se voit : 9 pixels changent.
- `scale:-1` évite une deuxième liste d'ombres. Avec `box-shadow:5ch 0,0 5ch,-132q -79q` à sa place, le code prend 150 caractères, et 148 pixels changent d'un seul niveau sur 255.
- `scale:-1` est plus court que `rotate:180deg`, qui donne la même image en 130 caractères.
- Il doit être dans la règle intérieure. Dans l'autre (125 caractères aussi), html est retourné et body l'est deux fois : 14 702 pixels changent.
- `#14fb` prend deux caractères de moins qu'une couleur à six chiffres. Avec `#5076ff`, la même image prend 127 caractères.
- Le fond doit lui aussi être dans la règle intérieure. Dans l'autre (125 caractères aussi), le canevas prend celui de html, et body peint son propre carré par-dessus, dans un bleu plus foncé : 2 500 pixels changent.
- `50 75%50%50` n'a pas besoin d'espace après un `%`. Avec `50 300 200 50`, la même image prend 127 caractères.
- Un signe moins peut suivre directement un nombre, comme dans `0-5ch` et `150-250-150`. Avec les espaces à ces endroits et après chaque `%`, la même image prend 130 caractères.
- Les ombres partagent la couleur du texte. Avec `#FFEFF2` écrit dans chacune, et sans `color`, la même image prend 133 caractères.
- `FFEFF2` économise le `#`. Avec lui, la même image prend 126 caractères. Le fond garde le sien : avec `14fb` (124 caractères), cette ligne n'est pas valide et le canevas est blanc.
- `5ch` prend un caractère de moins que `40px`. Avec `40px` les deux fois, la même image prend 127 caractères.
- `132q 79q` est plus court que `125px 75px`. Avec les px, le code prend 127 caractères. Les bords tombent alors sur des pixels entiers, et 300 pixels changent.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 127 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 135 caractères.

## Si vous l'essayez chez vous

Copiez aussi le premier caractère. S'il se perd, ou si un espace simple le remplace, html fait 200px de haut.

Dans mon Chrome (version 159 au moment d'écrire), le fond est `#5076ff`, et `#4f77ff` sur la cible : un niveau d'écart sur 255. À part cela, 204 pixels diffèrent, de 63 niveaux au plus. Ils sont tous à un pixel au plus des bords du carré du centre, car `132q` et `79q` ne tombent pas sur des pixels entiers. Avec `125px 75px` et `#4f77ff`, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sont ignorées, et 26 678 pixels changent. Avec les `px` et le `#` en plus, 7 477 pixels changent encore : html et body ne remplissent plus la hauteur, et ils ne font que 18px de haut. Avec `height:50px` en plus, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
