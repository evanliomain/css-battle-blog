---
title: "Un dl qui ne fait que tourner : un disque à quatre bras en 139 caractères"
ref: 2025-04-05
permalink: /fr/2025/04/05/un-dl-qui-ne-fait-que-tourner/
description: "Comment un seul dégradé radial sur html, body et p, et un dl qui ajoute juste 45 degrés, dessinent le disque à quatre bras de la cible CSS Battle du 5 avril 2025."
target: /assets/targets/2025-04-05.png
target_url: https://cssbattle.dev/play/lz3R1gWCg1tOxUG6rQ82
colors: ["#de6b67", "#e8ad6d"]
player: selenit
chars: 139
score: 706.34
match: 100
code: |
  <dl><p><style>&,&>*,p{background:radial-gradient(1q,#DE6B67 4.17lh,#E8AD6D)0/25em;+*{margin:35%90;font:27.5%/182%a}*{rotate:45deg;height:20
---

La cible du 5 avril montre un grand disque corail sur un fond orange pâle. Quatre bras courts en dépassent en diagonale, et un petit losange de la couleur du fond est posé au centre. Ilya Streltsyn écrit un seul fond pour html, body et p. Sur html, c'est le grand disque. Sur body et p, c'est une bande fine avec deux disques plus petits. Entre body et p, un dl ne peint rien : il est là pour ajouter 45° à la rotation.

Les **Couleurs pédagogiques** montrent quelle boîte peint quoi.

{% include animations/2025-04-05.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>                         /* body > dl > p, tous vides */
<style>
&, & > *, p {                   /* html, body et p, pas dl */
  background:
    radial-gradient(
      1q,                       /* une seule longueur : un cercle */
      #DE6B67 4.17lh,           /* corail, jusqu'à 4,17 lignes */
      #E8AD6D                   /* puis orange, bord net */
    )
    0 / 25em;                   /* depuis la gauche, tuile de 25em */
  + * {                         /* body, la boîte qui suit head */
    margin: 35% 90;             /* il reste 220 × 20px */
    font: 27.5% / 182% a        /* petit em, petites lignes */
  }
  * {                           /* body, dl et p */
    rotate: 45deg;              /* 45°, puis 90°, puis 135° */
    height: 20
```

## Comment ça marche

### 1. Qui reçoit quoi

Le navigateur ajoute html, head et body. dl est dans body, p est dans dl, et la balise `<style>` se retrouve dans p. head et style ne sont pas affichés. Il reste quatre boîtes, l'une dans l'autre : html, body, dl et p.

- `&,&>*,p` vise html, ses enfants, et p. dl n'est pas dans la liste.
- Le `+*` imbriqué vise un élément placé juste après l'un d'eux. Il n'y a que body : il suit head.
- Le `*` imbriqué vise tout ce qui est à l'intérieur : body, dl et p, mais pas html.

| | fond | rotation | taille |
| --- | --- | --- | --- |
| html | oui | aucune | 400 × 300px |
| body | oui | 45° | 220 × 20px |
| dl | non | 90° | 220 × 20px |
| p | oui | 135° | 220 × 20px |

Aucune propriété n'est donnée par deux de ces règles : leur ordre et leur spécificité ne comptent donc pas ici.

### 2. Un disque mesuré en lignes

`radial-gradient(1q,…)` a une seule longueur : c'est un cercle, avec un rayon de 1q, moins d'un pixel. La dernière couleur n'a pas de position, elle serait donc au bout de ce rayon. C'est avant `4.17lh`, elle est donc repoussée à `4.17lh`, et le bord est net.

`lh` est la hauteur de ligne de la boîte. Sur html, elle fait 18px dans mon Chrome. Le rayon est de 4,17 × 18 = 75,06px.

`25em` est la largeur de la tuile. Sa hauteur n'est pas donnée, c'est donc celle de la boîte. Sur html, 25 × 16 = 400px : il y a une seule tuile, aussi grande que le canevas, avec le disque au centre.

### 3. Une bande au centre

Une marge en % se calcule sur la largeur du parent, même en haut et en bas. 35 % de 400px font 140px. Avec 90px sur les côtés, body fait 400 − 2 × 90 = 220px de large. `height:20` lui donne 20px de haut, et 140 + 20 + 140 = 300px : body est au centre du canevas.

dl et p ont par défaut des marges de 1em, soit 4,4px ici. Elles fusionnent avec celles de body, plus grandes, et les deux boîtes tombent exactement sur body.

### 4. Deux échelles dans une police

La police de body fait 27,5 % de 16px, soit 4,4px. C'est cette valeur que `em` utilise : la tuile fait 25 × 4,4 = 110px de large. La bande en contient exactement deux.

Pour la hauteur de ligne, c'est différent. Dans Chrome, une taille de police en unités relatives ne descend pas sous 6px, et ici `getComputedStyle` donne 6px. Les 182 % sont pris sur ces 6px : une ligne fait 10,92px. Le rayon est de 4,17 × 10,92 = 45,54px.

Je l'ai vérifié avec `4.4px` à la place de `27.5%`. La tuile ne change pas, mais la ligne ne fait plus que 8,008px, et les disques sont plus petits.

| | 25em | 1lh | rayon |
| --- | --- | --- | --- |
| html | 400px | 18px | 75,06px |
| body, p | 110px | 10,92px | 45,54px |

### 5. Trois rotations, quatre bras

La bande montre une tranche de 20px de deux disques. Leurs centres sont à 55px du centre du canevas. Le corail s'arrête à 55 + 45,54 = 100,54px, et les derniers pixels de la bande sont orange, comme le canevas. Le bout d'un bras est un morceau de cercle : sur les deux longs côtés de la bande, le corail s'arrête à 99,42px.

Le grand disque ne cache rien, mais il a le même corail. Ce qu'on voit de la bande, c'est la partie de 75 à 100px : un bras à chaque bout.

`rotate` s'ajoute d'une boîte à la suivante. body est à 45°, dl à 90° et p à 135°. p est donc à 90° de body, et fait les deux autres bras. dl n'a pas de fond : son seul rôle, ce sont les 45° du milieu.

### 6. Le losange

Les deux disques d'une bande ne se touchent pas. Entre eux, 110 − 2 × 45,536 = 18,93px sont orange sur la ligne du milieu. p est peint en dernier, cet espace reste donc visible par-dessus tout le reste. Il fait 20px dans l'autre sens, et la rotation en fait un losange. Sans le fond de p, body montre un losange au même endroit.

Sur la cible, je mesure un disque de 75px de rayon, des bras de 20px de large qui s'arrêtent à 100px du centre, et un losange de 20px de côté.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La liste `&,&>*,p` laisse dl de côté. Avec `*`, le code prend 133 caractères, mais dl peint une bande verticale, et 1 062 pixels changent. Avec `dl{background:0}` en plus pour la retirer, la même image prend 149 caractères.
- dl évite un deuxième angle. Sans dl (135 caractères), p est à la verticale, et 2 347 pixels changent. Avec `p{rotate:90deg` en plus dans ce cas, la même image prend 150 caractères.
- Le nom de la balise compte. `<dt>` donne la même image en 139 caractères aussi, et `<div>` en 140. `<ol>` a aussi 4 caractères, mais son padding de 40px déplace p, et 2 261 pixels changent.
- `1q` fixe à la fois la forme et le bord net. Avec `circle` à la place, la dernière couleur a besoin d'un `0`, et la même image prend 145 caractères. Avec le `0` et sans forme (138 caractères), les disques deviennent des ellipses aux proportions de leur tuile, et 6 742 pixels changent.
- `4.17lh` marche aux deux échelles. Avec `4.69em` (139 caractères aussi), le disque de html est bon, mais ceux des bandes sont trop petits, et 4 366 pixels changent. Avec `4.2lh` (138 caractères), 340 pixels changent.
- `27.5%` ne peut pas s'écrire `4.4px`, qui a autant de caractères : 2 210 pixels changent. Sans la hauteur de ligne (134 caractères), les mêmes 2 210 pixels changent.
- `25em` prend un caractère de moins que `400px`, et suit la police. Avec `400px` (140 caractères), 5 695 pixels changent.
- Le `0` avant la barre oblique fait partir les tuiles du bord gauche. Avec `50%` (141 caractères), un disque est au centre de chaque bande, le losange disparaît, et 3 036 pixels changent.
- `35%90` n'a pas besoin d'espace. Avec `140 90`, la même image prend 140 caractères.
- `height:20` est là pour p. Sans cette hauteur (129 caractères), body garde ses 20px, car en mode quirks il remplit html. p est vide, il n'a donc plus de hauteur, et 1 134 pixels changent : il manque deux bras.
- Le nom de police est obligatoire, et `a` touche le `%`. Sans lui (138 caractères), tout le `font` est ignoré, et 4 479 pixels changent.
- Les règles sont imbriquées. Avec `*+*{` et `* *{` écrits après la première règle, la même image prend 142 caractères.
- Le `90` et le `20` n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 143 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 149 caractères.

## Si vous l'essayez chez vous

L'image de la cible est un JPEG, et ses couleurs sont un peu décalées : son fond est `#e8ac6d`, là où le code peint `#e8ad6d`. Dans mon Chrome (version 159 au moment d'écrire), aucun pixel n'est strictement identique. Si je donne à chaque pixel la plus proche des deux couleurs du code, 173 diffèrent. Ils sont tous à moins de 1px d'un bord.

La page ne doit pas avoir de doctype. Avec un doctype, `90` et `20` sans unité sont ignorés, html ne fait que 8px de haut, et son fond se répète en une bande corail de haut en bas : 25 884 pixels changent. Avec `px` sur les deux, l'image est la même avec ou sans doctype. Le juge de CSS Battle donne 100 % au code officiel.
