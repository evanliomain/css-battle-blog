---
title: "La même boîte, étirée puis réduite : trois rectangles penchés en 160 caractères"
ref: 2025-09-05
permalink: /fr/2025/09/05/la-meme-boite-etiree-puis-reduite/
description: "Comment trois paragraphes vides empilés au même endroit, deux rotations et deux scale dessinent les trois rectangles penchés de la cible CSS Battle du 5 septembre 2025."
target: /assets/targets/2025-09-05.png
target_url: https://cssbattle.dev/play/bfj4QN1ZXrfVFgbEKgW2
colors: ["#ca8e75", "#feff58", "#414b81"]
player: cbolson
chars: 160
score: 687.05
match: 100
code: |
  <p><p b><p><style>*{background:var(--b,#ca8e75)}p{--b:#feff58;height:200;margin:50 82-250;rotate:15deg}[b]{--b:#414b81;scale:1.55.6;rotate:-15deg;+p{scale:.36.3
---

La cible du 5 septembre montre un rectangle jaune sur un fond brun clair, penché vers la droite. Une large bande bleu foncé le traverse, penchée dans l'autre sens. Au milieu, un petit rectangle jaune penche comme le grand. cbolson empile trois paragraphes vides de la même taille au même endroit. Le premier reste tel quel, le deuxième est étiré, et le troisième est réduit.

Les **Couleurs pédagogiques** permettent de distinguer les trois paragraphes, et la **Vue large** montre où serait le deuxième sans sa marge négative.

{% include animations/2025-09-05.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* le grand rectangle jaune */
<p b>                           /* la bande bleue */
<p>                             /* le petit rectangle jaune */
<style>
* {
  background: var(--b,#ca8e75)  /* la couleur de --b, sinon du brun */
}
p {
  --b: #feff58;                 /* jaune */
  height: 200;
  margin: 50 82-250;            /* 50px, 82px et -250px */
  rotate: 15deg
}
[b] {                           /* le deuxième p */
  --b: #414b81;                 /* bleu */
  scale: 1.55.6;                /* 1.55 et .6 : 341 × 120px */
  rotate: -15deg;
  + p {                         /* le troisième p */
    scale: .36.3                /* .36 et .3 : 79,2 × 60px */
```

## Comment ça marche

### 1. Trois boîtes égales

Les trois p sont vides. La balise `<style>` se retrouve dans le troisième, mais elle n'est pas affichée.

body a une marge de 8px par défaut, et chaque p a 82px à gauche et à droite. Il reste 400 − 2 × (8 + 82) = 220px. La hauteur est écrite : 200px.

En haut, les 8px de body et les 50px du premier p fusionnent, et seule la plus grande marge compte. Le premier p va de y = 50 à y = 250. Son centre est (200 ; 150), le centre du canevas.

### 2. Une seule pile

Un p commence sous celui qui le précède. Entre les deux, la marge du bas du premier et la marge du haut du second fusionnent. Quand l'une est négative, elles s'ajoutent : -250 + 50 = -200px. C'est exactement la hauteur d'un p, le suivant remonte donc à y = 50.

Je mesure les trois boîtes au même endroit : 220 × 200px, à x = 90 et y = 50. Sans les -250, elles commencent à y = 50, 300 et 550. Chaque p est peint par-dessus les précédents, dans l'ordre de la page.

### 3. Deux inclinaisons

La règle p tourne les trois boîtes de 15°, chacune autour de son centre. Les trois centres sont au même point, la pile reste donc centrée.

`[b]` vise le deuxième p. Un sélecteur d'attribut pèse plus lourd qu'un nom de balise : son `rotate:-15deg` remplace donc les 15° de la règle p, quel que soit l'ordre des deux règles. Le troisième p n'a pas de `rotate` à lui. Il garde les 15°, et ses côtés sont parallèles à ceux du premier.

### 4. Deux changements d'échelle

`scale` prend un nombre pour la largeur et un pour la hauteur. `1.55.6` n'a pas d'espace : un nombre ne peut contenir qu'un seul point, le deuxième point commence donc un nouveau nombre.

| | scale | taille | inclinaison |
| --- | --- | --- | --- |
| premier p | aucun | 220 × 200px | 15° |
| deuxième p | 1,55 et 0,6 | 341 × 120px | −15° |
| troisième p | 0,36 et 0,3 | 79,2 × 60px | 15° |

Le navigateur applique d'abord `scale` à la boîte, puis `rotate`, quel que soit l'ordre dans le code. La boîte s'étire donc le long de ses propres côtés et reste un rectangle. J'ai aussi rendu l'ordre inverse, avec `transform:scale(1.55,.6)rotate(-15deg)` : la bande bleue n'est plus un rectangle, ses angles ne sont plus de 90°.

Sur la cible, je mesure trois rectangles de 220 × 200px, 340 × 120px et 80 × 60px, avec les mêmes inclinaisons. Les tailles du code s'en écartent de 1px au plus.

### 5. Un fond, trois couleurs

`background:var(--b,#ca8e75)` est sur tous les éléments. Il peint la couleur de `--b`, et le brun quand `--b` n'existe pas.

- html et body n'ont pas de `--b`, ils sont donc bruns. Le fond de html couvre tout le canevas.
- La règle p met du jaune dans `--b`.
- `[b]` le remplace par du bleu, pour le deuxième p seulement. Le troisième p est à côté de lui, pas à l'intérieur, il reste donc jaune.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite d'écrire `background` trois fois. Avec `background:#ca8e75`, `background:#feff58` et `background:#414b81`, la même image prend 165 caractères.
- Le brun est une valeur de repli. Avec `--b:#ca8e75;background:var(--b)` dans la règle `*`, la même image prend 164 caractères.
- `scale` redimensionne la boîte autour de son centre, il n'y a donc rien à déplacer. Avec une hauteur et des marges pour les deux autres p, `height:120;margin:90 21.5-210` et `height:60;margin:120 152.4`, le code prend 192 caractères, et 1 611 pixels changent le long des bords.
- `scale` est aussi plus court que `transform`. Avec `transform:scale(1.55,.6)` et `transform:scale(.36,.3)`, la même image prend 184 caractères.
- `b` marque le deuxième p. Sans lui, `p+p` vise aussi le troisième p, à qui il faut alors redonner son jaune et ses 15°. La même image prend 183 caractères.
- `+p` est imbriqué dans `[b]`. Avec `}[b]+p{` à la place, la même image prend 163 caractères.
- 1,55 suffit. Avec 1,545, plus proche des 340px de la cible, le code prend 161 caractères, et 1 171 pixels changent. Avec 1,5 (159 caractères), la bande ne fait que 330px de large, et 2 344 pixels changent.
- `1.55.6` et `.36.3` n'ont pas d'espace entre les deux nombres. Avec les deux espaces, la même image prend 162 caractères.
- Pas d'espace non plus dans `82-250` : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 161 caractères.
- La hauteur et les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, il faut remettre l'espace devant `-250px`, et la même image prend 169 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 170 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 047 pixels diffèrent de la cible. Ils sont tous à moins de 1px du bord d'un rectangle.

body fait 492px de haut et commence à y = 50, la page peut donc défiler. Mon rendu cache la barre de défilement. Avec une barre de 15px, la fenêtre ne fait que 385px de large, et les p font 205px de large au lieu de 220px. Sur ces 385 colonnes, 9 021 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, la hauteur et les marges sans unité sont ignorées, et 56 869 pixels changent. Avec des `px` en plus, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
