---
title: "Une marge remonte un anneau et allonge body : un 7 et deux anneaux en 205 caractères"
ref: 2025-05-27
permalink: /fr/2025/05/27/une-marge-remonte-un-anneau-et-allonge-body/
description: "Comment une bordure épaisse sur html, taillée par deux ombres de body, et deux p avec la même bordure dessinent le 7 et les deux anneaux de la cible CSS Battle du 27 mai 2025."
target: /assets/targets/2025-05-27.png
target_url: https://cssbattle.dev/play/A3F5ZhYUXzPmVOm4pKkq
colors: ["#5aa4b7", "#ebf6f0"]
player: jrojko
chars: 205
score: 656.69
match: 100
code: |
   <p> <p> <style>&,p{margin:45 40%45 60;background:#5AA4B7;border:solid 7.5ch#EBF6F0;*{margin:-30-310-0-30;border-radius:1.7lh}>*{color:5AA4B7;box-shadow:inset 5lh 0,-63q 32q;*{margin:62 150-272;font:50%/5'
---

La cible du 27 mai montre un grand 7 blanc verdâtre sur un fond bleu-vert, suivi de deux anneaux de la même couleur, l'un au-dessus de l'autre. Le 7 n'a que des bords droits, sauf deux arrondis sous sa barre du haut. Juraj Rojko dessine le 7 avec une bordure épaisse sur html, puis en cache une partie avec deux ombres de body. Les deux anneaux sont deux p. Une seule marge, de -272px, sert deux fois : elle remonte le second anneau au-dessus du premier, et elle rend body assez haut pour effacer le bas du cadre.

Les **Couleurs pédagogiques** montrent les deux ombres, qui ont la couleur du fond, et la **Vue large** montre jusqu'où va body.

{% include animations/2025-05-27.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                         /* une ligne de texte dans body, haute de 18px */
<p>&nbsp;                      /* l'anneau du bas, avec une ligne dedans */
<p>&nbsp;                      /* l'anneau du haut, avec une ligne dedans */
<style>
&, p {                         /* html et les deux p */
  margin: 45 40%45 60;         /* html : 180 × 210px */
  background: #5AA4B7;
  border: solid 7.5ch#EBF6F0;  /* 60px sur html, 30px sur p */
  * {                          /* body et les deux p */
    margin: -30-310-0-30;      /* pour body : 400px de large */
    border-radius: 1.7lh       /* 30,6px sur body, 68px sur p */
  }
  > * {                        /* body */
    color: 5AA4B7;             /* la couleur de ses ombres */
    box-shadow:
      inset 5lh 0,             /* 90px, à l'intérieur de body */
      -63q 32q;                /* une copie à gauche et plus bas */
    * {                        /* les deux p */
      margin: 62 150-272;      /* 100px de large, tirés vers le haut */
      font: 50%/5'             /* 8px, lignes de 40px */
```

## Comment ça marche

### 1. Quelle règle pour quelle boîte

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans le second p. head et style ne sont pas affichés, il reste donc quatre boîtes : html, body, et les deux p dans body.

- `&,p` vise html et les deux p.
- Le premier `*`, imbriqué dedans, vise tout ce qui est dans html : body et les deux p.
- `>*` vise les enfants : ici, body.
- Le dernier `*` vise ce qui est dans body : les deux p.

Un p reçoit trois marges, une de chaque règle qui le vise. Elles ont le même poids, c'est donc la dernière qui gagne : `62 150-272`.

### 2. html est un cadre épais

La troisième valeur de `margin:45 40%45 60` est la marge du bas. À droite, 40 % de 400px font 160px. html fait 400 − 60 − 160 = 180px de large. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 45 = 210px.

`ch` est la largeur d'un 0. Dans mon Chrome, il fait 8px pour html, et `7.5ch` fait donc 60px. Au milieu, il reste un trou de 60 × 90px, de (120 ; 105) à (180 ; 195). Le côté droit du cadre est déjà la jambe du 7.

### 3. body sort du trou

body part de ce trou. Ses marges sont négatives, elles le poussent donc dehors : 30px en haut, 30px à gauche, 310px à droite. Il fait 60 + 30 + 310 = 400px de large, de x = 90 à x = 490. Son haut est à y = 75.

Il n'a ni bordure ni fond. Seules ses ombres sont peintes, par-dessus la bordure de html. Les deux prennent la couleur de texte de body, `5AA4B7`, qui est celle du canevas.

### 4. Deux ombres taillent le cadre

`inset 5lh 0` est une ombre à l'intérieur de body. `lh` est la hauteur d'une ligne, 18px dans mon Chrome, et `5lh` fait donc 90px. L'ombre couvre body de x = 90 à x = 180. La jambe commence juste là.

Les coins de body ont un rayon de 1,7 × 18 = 30,6px. L'ombre est coupée par le coin de body en (90 ; 75), et son autre bord a le même arrondi en (180 ; 75). Ce sont les deux arrondis sous la barre du 7.

`-63q 32q` est une copie de body, 59,5px plus à gauche et 30,2px plus bas. Une ombre de ce type n'est peinte qu'en dehors de sa boîte. Elle couvre le côté gauche du cadre, de x = 60 à x = 90, et elle commence à y = 105,2. Ce qui reste au-dessus est le petit bout gauche de la barre.

### 5. Un anneau avec la même bordure

`font:50%/5'` donne à p une police de 8px, avec des lignes de 5 × 8 = 40px. Le nom de la police est une chaîne vide, jamais refermée. À cette taille, `ch` fait 4px, et le même `7.5ch` ne fait plus que 30px.

p fait 400 − 2 × 150 = 100px de large. Entre ses bordures, il reste 40px. Pour la hauteur, il lui faut du texte : c'est le rôle de l'espace insécable (U+00A0) placé après `<p>`. Le navigateur ne le supprime pas, contrairement à un espace ordinaire, et il ouvre une ligne de 40px. p fait donc aussi 30 + 40 + 30 = 100px de haut.

`lh` suit aussi la police : ici, `1.7lh` fait 68px. C'est plus que la moitié de la boîte, p est donc un cercle.

### 6. Trois espaces insécables

Chacun des trois ouvre une ligne que personne ne voit. Je les ai retirés un par un :

| retiré | ce qui se passe | pixels qui changent |
| --- | --- | --- |
| avant le premier `<p>` | body commence à y = 137, les anneaux montent de 18px | 16 664 |
| après le premier `<p>` | l'anneau du bas fait 60px de haut, celui du haut monte de 40px | 14 646 |
| après le second `<p>` | l'anneau du haut fait 60px de haut | 5 046 |

Le premier fait une ligne de 18px en haut de body. Le premier p vient 62px plus bas : 75 + 18 + 62 = 155. Sans cette ligne, rien ne sépare le haut de body du premier p. Leurs marges se fondent, et body descend. Avec un espace ordinaire à la place du premier ou du deuxième, l'image est la même que s'il n'y avait rien.

### 7. Une marge de -272px, utilisée deux fois

Entre les deux p, la marge du bas du premier et la marge du haut du second se fondent. Avec une marge négative et une positive, on les additionne : 62 − 272 = -210px. Le premier p finit à y = 255, le second commence donc à 255 − 210 = 45, au-dessus du premier.

Le second p a aussi une marge du bas de -272px. Rien ne le suit dans body, cette marge traverse donc le bas de body et devient la sienne. En mode quirks, body remplit html, moins ses marges. Il ferait 90 + 30 = 120px de haut. Avec les -272px, il fait 120 + 272 = 392px de haut, jusqu'à y = 467.

Les deux ombres s'allongent avec body, et elles cachent le bas du cadre. Pour le vérifier, j'ai fermé les balises et mis une ligne de texte après les deux p, pour garder la marge à l'intérieur. body ne fait alors que 120px de haut, et une barre blanche reste en bas du 7 : 5 959 pixels changent.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barre du 7 | 60 à 240 | 45 à 75 | 180 × 30px |
| bout gauche de la barre | 60 à 90 | 45 à 105 | 30 × 60px |
| jambe du 7 | 180 à 240 | 45 à 255 | 60 × 210px |
| anneaux | 240 à 340 | 45 à 145, 155 à 255 | 100 × 100px |
| trous des anneaux | 270 à 310 | 75 à 115, 185 à 225 | 40 × 40px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure en `ch` donne deux épaisseurs. Avec `60px` et un `border-width:30` pour les p, la même image prend 220 caractères. Avec `60px` seul (204 caractères), les p n'ont plus de trou, et 17 778 pixels changent.
- La police de p règle d'un coup la bordure, le rayon et la ligne. Sans elle (193 caractères), 17 302 pixels changent.
- `1.7lh` dépend aussi de la police. Avec `30px` (204 caractères), les p sont des carrés aux coins arrondis, avec un trou carré, et 4 289 pixels changent.
- `color` est écrit une seule fois pour les deux ombres. Avec `#5AA4B7` dans chaque ombre et sans `color`, la même image prend 206 caractères.
- `color:5AA4B7` n'a pas de `#` : le mode quirks l'accepte. Avec le `#`, la même image prend 206 caractères. La bordure et le fond gardent le leur, car cela ne marche que pour certaines propriétés, pas pour les raccourcis.
- `5lh` prend un caractère de moins que `90px`, pour la même image.
- `-63q 32q` prend deux caractères de moins que `-60px 30px`. Les deux ne donnent pas tout à fait la même image : 258 pixels changent.
- Les règles sont imbriquées. Écrites côte à côte, avec `* *{`, `&,p{`, `&>*{` et `p{`, la même image prend 208 caractères.
- Les marges n'ont pas d'unité. Cela permet aussi à chaque signe moins de servir de séparateur. Avec `px`, il faut remettre les espaces, et la même image prend 226 caractères.
- Pas d'espace là où on peut l'éviter : avant un signe moins, après `%`, avant `#`. Avec ces six espaces, la même image prend 211 caractères.
- Rien n'est fermé à la fin, pas même le guillemet. Avec `'}}}</style>` en plus, la même image prend 217 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 355 pixels diffèrent de la cible. 988 sont sur les bords des anneaux et 125 sur les deux arrondis du 7, tous à moins de 1px de la courbe. 30 sont dans la rangée sous le bout gauche de la barre, car l'ombre extérieure commence à 105,2 et non à 105. Les 212 derniers suivent le bord de cette ombre, sur le fond : ils ne diffèrent que d'un seul niveau de couleur sur 255.

Si vous copiez le code, vérifiez que les trois espaces insécables sont toujours là. La page ne doit pas non plus avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 92 135 pixels changent. Ajouter les `px` et le `#` ne suffit pas : html et body ne remplissent plus la hauteur, body ne fait que 70px de haut, et 7 279 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
