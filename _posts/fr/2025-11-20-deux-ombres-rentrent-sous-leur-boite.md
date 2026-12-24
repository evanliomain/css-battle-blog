---
title: "Deux ombres rentrent sous leur boîte : quatre demi-pilules en 144 caractères"
ref: 2025-11-20
permalink: /fr/2025/11/20/deux-ombres-rentrent-sous-leur-boite/
description: "Comment une seule liste de trois ombres, partagée par html et par un body à la police de taille 0, dessine les quatre demi-pilules de la cible CSS Battle du 20 novembre 2025."
target: /assets/targets/2025-11-20.png
target_url: https://cssbattle.dev/play/zAPJfsC39UBhiIoQpKDR
colors: ["#eedada", "#c67455", "#668884"]
player: ludvig
chars: 144
score: 701.39
match: 100
code: |
  <STYLE>*{color:668884;margin:7.8em 21.9ch;border-radius:1in 0 0 1in;box-shadow:-53q 0#C67455,0-6.3ch,0 6.3ch;*{background:#A443;scale:-1;font:0'
---

La cible du 20 novembre montre quatre demi-pilules sur un fond rose pâle, autour d'un carré vide. Deux sont orange, à gauche et à droite. Deux sont vert-gris, en haut et en bas. Ludvig donne les trois mêmes ombres à html et à body. html dessine trois des formes. Sur body, une taille de police de 0 fait rentrer les deux ombres vert-gris sous la boîte, et un demi-tour envoie l'orange à droite.

Les **Couleurs pédagogiques** montrent ce qui vient de html et ce qui vient de body.

{% include animations/2025-11-20.html lang=page.lang %}

## Le code, aéré

```css
<STYLE>
* {                             /* html, et body aussi */
  color: 668884;                /* le vert-gris, sans son # */
  margin: 7.8em 21.9ch;         /* html : 124,8px et 175,2px, body : 0 */
  border-radius: 1in 0 0 1in;   /* rond à gauche, plat à droite */
  box-shadow:
    -53q 0#C67455,              /* orange, 50,1px vers la gauche */
    0-6.3ch,                    /* vert-gris, en haut : 50,4px, ou 0 sur body */
    0 6.3ch;                    /* vert-gris, en bas : pareil */
  * {                           /* body */
    background: #A443;          /* rouge à 20 %, pour le canevas */
    scale: -1;                  /* un demi-tour, ombres comprises */
    font: 0'                    /* police de taille 0, donc em et ch à 0 */
```

## Comment ça marche

### 1. Deux boîtes, une règle

Le navigateur ajoute html, head et body, et range la balise style dans head. Ni head ni `<STYLE>` ne sont affichés. Il reste deux boîtes : html et body.

`*` vise les deux. Le `*` placé dans la règle ne vise que ce qui est dans html, donc body. body reçoit tout ce que html reçoit, plus un fond, un demi-tour et une taille de police.

### 2. Une petite boîte au milieu

Les marges de html sont en `em` et en `ch`, deux unités qui dépendent de la police. Dans mon Chrome, la taille de police est de 16px et un 0 fait 8px de large :

- `7.8em` fait 7,8 × 16 = 124,8px, en haut et en bas ;
- `21.9ch` fait 21,9 × 8 = 175,2px, à gauche et à droite.

Il reste 400 − 2 × 175,2 = 49,6px de large. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit la hauteur de la fenêtre : 300 − 2 × 124,8 = 50,4px. html est une petite boîte au centre du canevas.

`border-radius:1in 0 0 1in` arrondit les deux coins de gauche. `1in` fait 96px, et deux fois 96px ne tiennent pas dans une hauteur de 50,4px. Le navigateur réduit les deux rayons à 25,2px, la moitié de la hauteur. Le côté gauche devient un demi-cercle, et le côté droit reste plat.

### 3. html dessine trois formes

La boîte n'a pas de couleur à elle. Ce qu'on voit, ce sont ses ombres. Elles n'ont ni flou ni étalement, ce sont donc des copies exactes de la boîte :

- `-53q 0` décale l'orange de 50,1px vers la gauche ;
- `0-6.3ch` décale une vert-gris de 50,4px vers le haut ;
- `0 6.3ch` en décale une autre de 50,4px vers le bas.

50,4px, c'est aussi la hauteur de la boîte : les copies vert-gris commencent juste là où la boîte s'arrête. Les deux dernières ombres n'ont pas de couleur. Elles prennent celle du texte, `color:668884`. Les trois copies sont rondes à gauche.

### 4. Une police de taille 0 change la règle pour body

`font:0'` donne à body une taille de police de 0. La propriété `font` demande aussi un nom de police, et l'apostrophe en ouvre un qui n'est jamais fermé.

Avec cette police, `1em` et `1ch` valent tous les deux 0. Les mêmes déclarations donnent alors autre chose :

| | sur html | sur body |
| --- | --- | --- |
| `margin:7.8em 21.9ch` | 124,8px et 175,2px | 0 et 0 |
| `-53q 0` | 50,1px vers la gauche | 50,1px vers la gauche |
| `0-6.3ch` | 50,4px vers le haut | 0 |
| `0 6.3ch` | 50,4px vers le bas | 0 |

Sans marges, body remplit exactement html. Ses deux ombres vert-gris ne bougent plus. Une ombre n'est jamais peinte sous sa propre boîte, il n'en reste donc rien. J'ai vérifié : avec seulement l'ombre orange sur body, aucun pixel ne change.

`q` est un quart de millimètre. Cette unité ne dépend pas de la police, l'ombre orange est donc toujours décalée.

### 5. Le demi-tour fait la quatrième forme

À ce stade, la copie orange de body est juste par-dessus celle de html. `scale:-1` retourne body dans les deux sens, ce qui revient à un demi-tour. La boîte est au centre du canevas et y reste. Son ombre tourne avec elle : elle passe à droite, avec son côté rond à droite.

### 6. Le rose est un rouge transparent

`#A443` est la forme courte de `#AA444433`. Les deux derniers chiffres donnent l'opacité : 20 %. html n'a pas de fond, le navigateur prend donc celui de body pour tout le canevas. Sur le blanc de la page, ce rouge donne `#eedada`.

Il n'est peint qu'une fois. Dans mon rendu, le carré vide du milieu a la même couleur que le reste du canevas.

### 7. Sur la cible

Les quatre formes font 50 × 50px. Le carré vide entre elles fait aussi 50 × 50px. La forme de droite touche chaque forme vert-gris en un seul point. Celle de gauche ne touche rien : les formes vert-gris sont arrondies de son côté.

| Forme | x | y | Côté plat | Faite avec |
| --- | --- | --- | --- | --- |
| gauche, orange | 125 à 175 | 125 à 175 | à droite | la première ombre de html |
| haut, vert-gris | 175 à 225 | 75 à 125 | à droite | la deuxième ombre de html |
| bas, vert-gris | 175 à 225 | 175 à 225 | à droite | la troisième ombre de html |
| droite, orange | 225 à 275 | 125 à 175 | à gauche | la première ombre de body |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `font:0'` fait deux choses : il retire les marges de body et ses deux ombres vert-gris. Avec `margin:0` à la place (145 caractères), les deux ombres reviennent, retournées. Les deux formes vert-gris deviennent des carrés, et 864 pixels changent.
- Sans `font:0'` et son point-virgule (136 caractères), body garde ses marges. Il fait 0px de large, son ombre disparaît donc, et il étire html jusqu'à 124,8px de haut. 12 355 pixels changent.
- L'apostrophe est nécessaire. Avec `font:0` (143 caractères), la déclaration est ignorée, et les mêmes 12 355 pixels changent. `font:0 a` donne la même image en 145 caractères, et `font-size:0` en 148.
- `7.8em 21.9ch` prend 5 caractères de plus que `125 175`. Mais les pixels ne suivent pas la police. Avec `margin:125 175` (139 caractères), body garde ses marges, et 12 355 pixels changent.
- C'est pareil pour `6.3ch`. Avec `0-53q,0 53q` (140 caractères), body montre ses ombres vert-gris, les deux formes redeviennent des carrés, et 972 pixels changent.
- `21.9ch` et `6.3ch` sont en `ch`, mais la première marge est en `em` : `7.8em` prend un caractère de moins que `15.6ch`, qui donne la même image en 145 caractères.
- `color:668884` sert à deux ombres. Avec `#668884` écrit dans chacune à la place, la même image prend 145 caractères. Dans `color`, le mode quirks accepte aussi la valeur sans son `#`. Avec le `#`, la même image prend aussi 145 caractères.
- Dans `box-shadow`, le `#` est obligatoire. Avec un espace à sa place (144 caractères aussi), toute la déclaration est ignorée, et les quatre formes disparaissent.
- `#A443` prend 2 caractères de moins que `#EEDADA`. Avec la couleur opaque, la même image prend 146 caractères.
- Le fond doit être dans la seconde règle. Dans la première (144 caractères aussi), html donne le sien au canevas, et body peint une deuxième couche au milieu : 2 327 pixels changent.
- `scale:-1` coûte 9 caractères avec son point-virgule. Sans lui (135 caractères), la forme de droite manque, et 2 477 pixels changent. `rotate:180deg` donne la même image en 149 caractères.
- `1in` est une façon courte d'écrire un rayon assez grand. Avec `25px`, la même image prend 146 caractères. Un rayon a besoin de son unité, même en mode quirks : `25` (142 caractères) est ignoré, et 1 659 pixels changent. Avec un seul `1in` (136 caractères), tous les coins sont ronds et les formes deviennent des disques : 1 389 pixels changent.
- `-53q` prend un caractère de moins que `-50px`. Avec `-50px` (145 caractères), les formes orange bougent de moins de 0,1px, et 286 pixels changent un peu.
- Les règles sont imbriquées. Avec la seconde écrite après la première, `}*>*{`, la même image prend 146 caractères.
- Pas d'espace avant le `#` de l'ombre, ni avant le signe moins. Avec ces deux espaces, la même image prend 146 caractères.
- Rien n'est fermé à la fin. Avec `'}}</STYLE>` en plus, la même image prend 155 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées partout. Pour comparer, je range chaque pixel avec la plus proche des trois couleurs. Dans mon Chrome (version 159 au moment d'écrire), 173 pixels diffèrent alors de la cible. Ils sont tous le long des bords des formes, à moins de 1px. Dans mon rendu, les formes vert-gris dépassent de 0,6px en haut et en bas. L'animation montre les formes là où elles sont dans la cible.

La page ne doit pas avoir de doctype. Avec un doctype, html et body font 0px de haut, et la couleur sans `#` est ignorée. Les quatre formes disparaissent, et 9 202 pixels changent. Avec un `#` et une hauteur de 50,4px en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
