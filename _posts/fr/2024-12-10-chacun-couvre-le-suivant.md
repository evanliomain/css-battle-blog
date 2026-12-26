---
title: "Chacun couvre le suivant : un moulinet de quatre rectangles en 126 caractères"
ref: 2024-12-10
permalink: /fr/2024/12/10/chacun-couvre-le-suivant/
description: "Comment html et body, deux boîtes invisibles avec les trois mêmes ombres, dessinent les quatre rectangles entrecroisés de la cible CSS Battle du 10 décembre 2024."
target: /assets/targets/2024-12-10.png
target_url: https://cssbattle.dev/play/ACOO0hSevPu2dldGsRpe
colors: ["#fade8b", "#5dbcf9", "#c3463d"]
player: selenit
chars: 126
score: 720.37
match: 100
code: |
  .<style>*{margin:8%130 168;color:5DBCF9;box-shadow:1in 6lh,0 9em#C3463D,-1in 6lh;*{margin:97%0-136;scale:-1;background:#FADE8B
---

La cible du 10 décembre montre quatre rectangles sur un fond jaune pâle, disposés en moulinet autour d'un petit carré vide : deux bleu ciel à gauche et à droite, deux rouge brique en haut et en bas. Chacun couvre le suivant, et la boucle est bouclée. Quatre rectangles empilés ne peuvent pas faire ça. Ilya Streltsyn fait chaque bleu en deux morceaux : le bas est une ombre de html, le haut une ombre de body, retournée par `scale:-1`.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de html de celles de body, et la **Vue large** montre où sont les ombres de body avant le demi-tour.

{% include animations/2024-12-10.html lang=page.lang %}

## Le code, aéré

```css
.                               /* une ligne de texte dans body */
<style>
* {                             /* html, et body aussi */
  margin: 8% 130 168;           /* html : 140 × 100px */
  color: 5DBCF9;                /* le bleu des ombres */
  box-shadow:
    1in 6lh,                    /* bleue, en bas à droite, devant */
    0 9em #C3463D,              /* rouge, tout droit vers le bas */
    -1in 6lh;                   /* bleue, en bas à gauche, derrière */
  * {                           /* body */
    margin: 97% 0 -136;         /* la même taille, 135,8px plus bas */
    scale: -1;                  /* un demi-tour, avec ses ombres */
    background: #FADE8B         /* part sur tout le canevas */
```

## Comment ça marche

### 1. Quatre rectangles en boucle

Sur la cible, je mesure :

| | x | y | taille | passe devant |
| --- | --- | --- | --- | --- |
| bleu de gauche | 34 à 174 | 60 à 240 | 140 × 180px | le rouge du haut |
| rouge du haut | 130 à 270 | 24 à 124 | 140 × 100px | le bleu de droite |
| bleu de droite | 226 à 366 | 60 à 240 | 140 × 180px | le rouge du bas |
| rouge du bas | 130 à 270 | 176 à 276 | 140 × 100px | le bleu de gauche |

Au centre, un carré de 52 × 52px reste vide. Après un demi-tour, l'image est la même.

La dernière colonne est une boucle. Quel que soit le rectangle que je peins en dernier, il devrait passer sous un autre. Il faut donc en couper au moins un en deux.

### 2. Une boîte de 140 × 100px

130px de chaque côté laissent 400 − 2 × 130 = 140px. Une marge en % se calcule sur la largeur, même en haut : `8%` font 32px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 32 − 168 = 100px.

C'est la taille d'un rectangle rouge. html lui-même ne peint rien : il n'a pas de fond.

### 3. Trois ombres, dans l'ordre

Une ombre est une copie de la boîte. Dans mon Chrome :

- `1in 6lh` la déplace de 96px vers la droite et de 108px vers le bas. Un `lh` est la hauteur d'une ligne de texte, 18px ici ;
- `0 9em` la descend de 144px, avec une police de 16px ;
- `-1in 6lh` la déplace de 96px vers la gauche et de 108px vers le bas.

Les bleues n'ont pas de couleur à elles. Elles prennent celle du texte, `5DBCF9`.

Dans une liste d'ombres, la première est au-dessus. Le bleu de droite passe devant le rouge, et le bleu de gauche derrière. C'est le bas de la cible : le rouge de y = 176 à y = 276, et deux morceaux bleus de y = 140 à y = 240.

### 4. La même boîte, plus bas

Le second `*` est à l'intérieur du premier : il vise body, mais pas html. body garde la couleur et les ombres de la première règle, et reçoit ses propres marges.

`97%` se calcule sur la largeur de html : 97 % de 140px font 135,8px. Les -136px du bas rendent à body la place perdue en haut. Je mesure, avant le demi-tour :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 130 à 270 | 32 à 132 | 140 × 100px |
| body | 130 à 270 | 167,8 à 268 | 140 × 100,2px |

Les ombres de body commencent à y = 276. Sans la ligne suivante, elles seraient presque entièrement sous le canevas.

### 5. Un demi-tour pour le haut

`scale:-1` envoie chaque point de l'autre côté du centre de body, en (200 ; 217,9). C'est un demi-tour, et les ombres suivent. La rouge monte à y = 24. Les deux bleues montent aussi, de y = 60 à y = 160, et elles échangent leurs places : celle de devant est maintenant à gauche.

C'est le haut de la cible. Les morceaux bleus de html commencent à y = 140 : ils recouvrent ceux de body sur 20px, dans la même couleur. Le raccord ne se voit pas, et chaque bleu fait 180px de haut. Celui de gauche passe devant le rouge en haut, et derrière en bas.

Les deux groupes d'ombres ne se touchent que là. Peu importe donc quelle boîte est peinte par-dessus l'autre : j'ai mis body derrière html, et aucun pixel n'a changé.

### 6. body doit rester transparent

Après le demi-tour, body est toujours au même endroit, par-dessus le rouge du bas. Son fond pourrait le cacher. Mais html n'a pas de fond : le navigateur prend donc celui de body pour tout le canevas, et ne le peint plus dans la boîte de body.

### 7. À quoi sert le point

Le point ouvre body, et la balise `<style>` se retrouve dedans, juste après. body contient alors une ligne de texte. Dans mon Chrome, c'est ce qui garde html à 100px de haut. Sans le point, body reste à sa place, mais html fait 235,8px de haut. Ses ombres sont aussi hautes que lui, et elles descendent plus bas que le canevas.

Le point est peint lui aussi, en bleu. Avec le demi-tour, il se retrouve en bas à droite de body, vers (267 ; 254), sur le rouge.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une liste de trois ombres en donne six. Sans `scale:-1;` (117 caractères), il manque le haut, et 37 557 pixels changent.
- `scale:-1` fait un demi-tour, pas un simple miroir. Avec `scale:1-1` (127 caractères), les ombres vont aussi en haut, mais le bleu de droite passe devant les deux rouges, et 5 738 pixels changent.
- `rotate:180deg` donne la même image que `scale:-1`, en 131 caractères.
- Le rouge doit être au milieu de la liste. Avec le rouge en premier (126 caractères aussi), il passe devant les deux bleus, et 5 676 pixels changent. Avec les deux bleus échangés (126 caractères), le moulinet tourne dans l'autre sens, et 11 352 pixels changent.
- Le fond est sur body seulement. Avec `background` dans la première règle (126 caractères aussi), html en a un également. Celui de body est alors peint dans sa boîte, il cache le rouge du bas, et 13 775 pixels changent. Sur html seulement, avec `&{background:#FADE8B}`, la même image prend 128 caractères.
- Le point coûte un caractère. Sans lui (125 caractères), 29 520 pixels changent.
- `color` donne sa couleur aux deux ombres bleues. Avec `#5DBCF9` sur chacune, le code prend 127 caractères, et seul le point change : 9 pixels, parce qu'il devient noir.
- `color` se passe de son `#` : le mode quirks l'accepte. Avec le `#`, la même image prend 127 caractères. Cela ne marche pas pour `background` : sans son `#` (125 caractères), le canevas est blanc, et 53 196 pixels changent.
- `97%0` prend un caractère de moins que `136 0` : le `%` n'a pas besoin d'espace après lui. Avec `136 0-136` (127 caractères), body bouge de 0,2px, et 472 pixels changent.
- `8%130` prend aussi un caractère de moins que `32 130`, qui donne la même image en 127 caractères.
- `1in` prend un caractère de moins que `96px`, et il est là deux fois. `6lh` en prend deux de moins que `108px`, deux fois aussi, et `9em` deux de moins que `144px`. Avec les px, la même image prend 128, 130 et 128 caractères.
- Pas d'espace avant le `#` du rouge. Avec un espace, la même image prend 127 caractères.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 128 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 132 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 136 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 481 pixels diffèrent de la cible. 472 sont sur trois bords des ombres de body, à y = 24, 60 et 124 : elles sont 0,2px trop bas, parce que `97%` font 135,8px et non 136px. Les 9 autres sont le point. Avec `136 0-136`, il ne reste que le point.

La police par défaut compte, à cause du `lh` et du `em`. Avec la police par défaut en 18px, les ombres vont plus loin, et 28 135 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la couleur sans `#` sont ignorées, et 74 177 pixels changent. Ajouter `px` et le `#` ne suffit pas : html ne remplit plus la hauteur de la fenêtre, il ne fait que 17,8px de haut, et 54 027 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
