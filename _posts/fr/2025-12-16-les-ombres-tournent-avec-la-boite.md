---
title: "Les ombres tournent avec la boîte : six fenêtres en 182 caractères"
ref: 2025-12-16
permalink: /fr/2025/12/16/les-ombres-tournent-avec-la-boite/
description: "Comment deux paragraphes vides de trois ombres chacun, dont un tourné d'un quart de tour, dessinent la cible CSS Battle du 16 décembre 2025."
target: /assets/targets/2025-12-16.png
target_url: https://cssbattle.dev/play/ujoQ19gIDKfouA2jBWyh
colors: ["#c06c88", "#411c56", "#b7d7cd"]
player: eguiluz
chars: 182
score: 670.59
match: 100
code: |
   <p><p><style>&{background:#C06C88;>*{margin:70 80;background:#411C56;*{height:40;margin:1.5 90 40;color:B7D7CD;box-shadow:var(--b,74q 0),-74q 0,11q 5pc;+*{rotate:90deg;--b:-11q -5pc
---

La cible du 16 décembre montre un rectangle violet foncé sur un fond mauve, avec six rectangles vert pâle à l'intérieur, comme les fenêtres d'un immeuble. Trois sont couchés et trois sont debout. David Eguiluz les dessine avec deux paragraphes vides. Chacun a trois ombres, et le second est tourné d'un quart de tour : ses ombres tournent avec lui.

Activez **Couleurs pédagogiques** pour voir de quel paragraphe vient chaque fenêtre.

{% include animations/2025-12-16.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;<p><p><style>           /* un vrai espace insécable : 1 caractère */
& {                           /* html */
  background: #C06C88;        /* le canevas */
  > * {                       /* head (pas affiché) et body */
    margin: 70 80;            /* body : 240 × 160px */
    background: #411C56;
    * {                       /* les deux p */
      height: 40;
      margin: 1.5 90 40;      /* chaque p : 60 × 40px */
      color: B7D7CD;          /* la couleur des ombres */
      box-shadow:
        var(--b, 74q 0),      /* à droite, ou --b */
        -74q 0,               /* à gauche */
        11q 5pc;              /* en bas */
      + * {                   /* le second p */
        rotate: 90deg;        /* tourne la boîte et ses ombres */
        --b: -11q -5pc        /* remplace sa première ombre */
```

## Comment ça marche

### 1. Deux boîtes pour les fonds

Il n'y a pas de doctype, la page est donc en mode quirks : une marge ou une hauteur sans unité est lue en px.

`&` est html, avec le fond mauve. `>*` vise ses enfants, head et body, mais head n'est pas affiché. Les marges de body laissent 400 − 160 = 240px de large. En mode quirks, body remplit aussi la hauteur : 300 − 140 = 160px. C'est le rectangle violet, de (80 ; 70) à (320 ; 230).

### 2. Deux paragraphes vides

Le `*` imbriqué vise les deux p, et la balise style, qui se trouve dans le second p et n'est pas affichée. Les marges de 90px sur les côtés laissent 240 − 180 = 60px, et la hauteur est de 40px. Les p n'ont pas de fond, leurs propres boîtes ne se voient donc pas.

Pour l'analyseur HTML, un espace insécable n'est pas un blanc. Il ouvre body et y reste comme du texte, sur une ligne de 18px de haut dans mon Chrome. Le premier p vient après : 70 + 18 + 1,5 = 89,5px depuis le haut. Chrome le peint à partir de y = 90.

Sans ce texte, la marge du haut du premier p fusionne avec celle de body. Le p commence à y = 70, tout en haut du rectangle violet.

Entre les deux p, les marges de 40px et de 1,5px fusionnent aussi, et la plus grande gagne : 40px. Le second p est donc 40 + 40 = 80px plus bas que le premier.

### 3. Trois ombres pour le premier p

Les ombres n'ont pas de couleur, elles prennent donc celle du texte, `B7D7CD`. En mode quirks, `color` accepte une couleur hexadécimale sans son `#`.

Il n'y a ni flou ni étalement : chaque ombre est un rectangle de 60 × 40px, une copie de la boîte. `q` est un quart de millimètre, soit 0,945px, et `5pc` vaut 80px.

- `--b` n'est pas définie ici, `var(--b,74q 0)` donne donc sa valeur de repli : 69,92px vers la droite.
- `-74q 0` va 69,92px vers la gauche.
- `11q 5pc` va 80px vers le bas et 10,39px vers la droite.

Ce sont les trois fenêtres couchées.

### 4. Un quart de tour pour le second p

`+*` vise un élément placé juste après un autre : le second p. `rotate:90deg` le tourne autour de son centre, (200 ; 190). Sa boîte et ses ombres font maintenant 40 × 60px. Les décalages tournent aussi : un décalage de (x ; y) devient (−y ; x).

| | décalage écrit | décalage à l'écran |
| --- | --- | --- |
| `--b` | (−10,39 ; −80) | (80 ; −10,39) |
| deuxième ombre | (−69,92 ; 0) | (0 ; −69,92) |
| troisième ombre | (10,39 ; 80) | (−80 ; 10,39) |

Ce sont les fenêtres debout : à droite, en haut et à gauche.

### 5. Une variable pour une seule ombre

La deuxième et la troisième ombre sont les mêmes pour les deux p. Seule la première doit changer. Si le second p gardait `74q 0`, cette ombre tournerait aussi, et finirait sous body, de y = 230 à 290.

Le second p définit donc `--b`, et `var()` met cette valeur à la place de la valeur de repli. Le reste de la liste n'est pas à réécrire.

Sur la cible, je mesure :

| | x | y | taille | dessinée par |
| --- | --- | --- | --- | --- |
| en haut à gauche | 100 à 160 | 90 à 130 | 60 × 40px | premier p |
| en haut au milieu | 180 à 220 | 90 à 150 | 40 × 60px | second p |
| en haut à droite | 240 à 300 | 90 à 130 | 60 × 40px | premier p |
| en bas à gauche | 100 à 140 | 170 à 230 | 40 × 60px | second p |
| en bas au milieu | 180 à 240 | 170 à 210 | 60 × 40px | premier p |
| en bas à droite | 260 à 300 | 150 à 210 | 40 × 60px | second p |

Aucune fenêtre n'en couvre une autre. Deux d'entre elles passent dans la boîte vide de l'autre p : elle n'a pas de fond, elle ne cache donc rien.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change par rapport à mon rendu du code officiel.

- La variable évite une seconde liste. Avec `74q 0` dans la première liste, et `box-shadow:-11q -5pc,-74q 0,11q 5pc` à la place de `--b:-11q -5pc`, la même image prend 195 caractères.
- Les trois ombres partagent la couleur du texte. Avec `#B7D7CD` écrit dans chacune et dans `--b`, et sans `color`, la même image prend 197 caractères.
- `B7D7CD` économise le `#`. Avec lui, la même image prend 183 caractères. Les deux fonds gardent le leur : le raccourci `background` n'accepte pas une couleur sans lui. Avec `C06C88` sur html (181 caractères), 81 600 pixels changent.
- L'espace insécable coûte un caractère. Sans lui (181 caractères), 12 280 pixels changent. Un espace simple (182 caractères) est ignoré par l'analyseur, et les mêmes 12 280 pixels changent. Une lettre `a` (182 caractères) crée aussi une ligne, mais elle se voit, en noir : 50 pixels changent.
- `q` économise un caractère à chaque fois. Avec `70px` et `10px` à la place de `74q` et `11q`, le code prend 186 caractères. Les bords tombent alors sur des pixels entiers, et 480 pixels changent.
- `5pc` fait un caractère de moins que `80px`, et il est là deux fois. Avec `80px`, la même image prend 184 caractères.
- L'espace dans `-11q -5pc` est nécessaire. Sans lui (181 caractères), `q-5pc` se lit comme une seule unité, le second p perd ses trois ombres, et 7 320 pixels changent.
- `rotate:90deg` est court. Avec `transform:rotate(90deg)`, la même image prend 193 caractères.
- Les règles sont imbriquées. Avec `}&>*{` à la place de `;>*{`, la même image prend 183 caractères.
- Rien n'est refermé à la fin, pas même les p. Avec `}}}}</style>` en plus, la même image prend 194 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 480 pixels diffèrent de la cible. Ils sont tous sur les bords des fenêtres, car les ombres ne tombent pas sur des pixels entiers. Le plus grand écart est de 73 niveaux sur 255. Avec `70px` et `10px` à la place de `74q` et `11q`, plus aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les tailles sans unité et la couleur du texte sont ignorées, et 45 352 pixels changent. Avec les `px` et le `#` en plus, 4 000 pixels changent encore : body ne fait plus que 139,5px de haut. Avec aussi `height:160px` sur body, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
