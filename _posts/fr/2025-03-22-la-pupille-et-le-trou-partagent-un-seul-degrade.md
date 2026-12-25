---
title: "La pupille et le trou partagent un seul dégradé : un œil en 171 caractères"
ref: 2025-03-22
permalink: /fr/2025/03/22/la-pupille-et-le-trou-partagent-un-seul-degrade/
description: "Comment un seul dégradé radial lu avec deux tailles de police, deux p à la police géante et un losange dessinent l'œil de la cible CSS Battle du 22 mars 2025."
target: /assets/targets/2025-03-22.png
target_url: https://cssbattle.dev/play/bAHs8Emp9eq3GqgvvkzC
colors: ["#fade8b", "#e3516e"]
player: selenit
chars: 171
score: 678.39
match: 100
code: |
  <p>.<p>.<style>*{background:radial-gradient(1q,#0000.07ch,#E3516E 0 2.5ch,#FADE8B)fixed}p{font:89em/53q a;margin:80 0-40}&>*{clip-path:polygon(50%-19%,89%73q,50%76%,11%73q
---

La cible du 22 mars ressemble à un œil. Sur un fond jaune pâle, un hexagone rose aplati est coupé en deux par une bande horizontale jaune. Au milieu, un trou rond et jaune entoure un petit disque rose. Ilya Streltsyn écrit un seul dégradé pour toutes les boîtes. Avec la police de html, il dessine le petit disque. Avec une police 89 fois plus grande, sur deux p, les mêmes valeurs dessinent des bandes roses avec un trou rond. Un losange coupe ensuite les bouts des bandes.

Les **Couleurs pédagogiques** permettent de distinguer les boîtes, et la **Vue large** montre le texte de la page : deux points géants, sous le canevas.

{% include animations/2025-03-22.html lang=page.lang %}

## Le code, aéré

```css
<p>.                            /* un point, pour donner une ligne à p */
<p>.
<style>
* {                             /* html, body et les deux p */
  background:
    radial-gradient(
      1q,                       /* minuscule : tous les arrêts sont plus loin */
      #0000.07ch,               /* transparent : 0,56px, ou 49,84px sur p */
      #E3516E 0 2.5ch,          /* rose : jusqu'à 20px, ou 1780px sur p */
      #FADE8B                   /* puis jaune */
    )
    fixed                       /* un seul centre pour tous : (200 ; 150) */
}
p {
  font: 89em/53q a;             /* 1424px, sur une ligne de 50,08px */
  margin: 80 0-40               /* 40px entre les deux p */
}
& > * {                         /* body (et head, pas affiché) */
  clip-path: polygon(           /* un losange */
    50%-19%,                    /* haut : au-dessus de body */
    89%73q,                     /* droite */
    50%76%,                     /* bas */
    11%73q                      /* gauche */
```

## Comment ça marche

### 1. Quatre boîtes, un seul fond

Le navigateur ajoute html, head et body. Le second `<p>` ferme le premier, et la balise `<style>` se retrouve dans le second p. head et style ne sont pas affichés, il reste donc quatre boîtes : html, body, et deux p, l'un sous l'autre.

`*` leur donne à tous le même fond. Celui de html va à tout le canevas. body est peint par-dessus, puis les deux p.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 8 à 392 | 80 à 332 | 384 × 252px |
| premier p | 8 à 392 | 80 à 130,08 | 384 × 50,08px |
| second p | 8 à 392 | 170,08 à 220,16 | 384 × 50,08px |

### 2. Les mêmes valeurs, deux tailles

`ch` est la largeur d'un 0 dans la police de la boîte. `89em` multiplie par 89 les 16px de body, et `ch` grandit avec. Voici ce que je mesure :

| | html et body | p |
| --- | --- | --- |
| `1em` | 16px | 1424px |
| `1ch` | 8px | 712px |
| `.07ch`, la fin du transparent | 0,56px | 49,84px |
| `2.5ch`, la fin du rose | 20px | 1780px |

Sur html, cela donne un disque rose de 20px de rayon, sur du jaune : la pupille. La partie transparente est là aussi, mais elle est plus petite qu'un pixel. Au centre du canevas, les quatre pixels sont tout roses.

Sur p, la partie transparente devient un trou de 49,84px de rayon. Le reste est rose, car le jaune ne commence qu'à 1780px. À travers le trou, on voit le jaune de la page.

body a la même police que html, donc la même image aussi. Sa copie tombe pile sur celle de html. Si je la retire, aucun pixel ne change.

### 3. Un seul centre pour tous

Sans `fixed`, chaque p mettrait son dégradé au milieu de sa propre boîte, et chaque bande aurait son propre trou. Avec `fixed`, le dégradé se place par rapport à la fenêtre de la page. Tous les centres sont en (200 ; 150).

Les deux bandes portent donc le haut et le bas du même trou, et la pupille est juste au milieu.

### 4. Un point pour tenir la bande

Un p vide n'a pas de ligne, donc pas de hauteur. Le point lui en donne une. Dans `font:89em/53q a`, `53q` est la hauteur de cette ligne : 50,08px, quelle que soit la taille du texte.

Le point lui-même est géant. Dans mon Chrome, il fait 158px de large. Mais avec une police aussi grande, il est peint bien plus bas que sa ligne. Le premier va de y = 427 à y = 585, le second est 90px plus bas. Les deux sont sous le canevas, et en dehors du losange aussi.

### 5. Les marges

Chaque p a une marge de 80px en haut et de -40px en bas. Entre les deux p, une marge positive et une marge négative s'additionnent : 80 − 40 = 40px. C'est la bande jaune.

Les marges des p fusionnent aussi avec la marge de 8px de body. En haut, la plus grande gagne : body commence à y = 80, avec le premier p. En bas, 8 − 40 = -32px.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de la fenêtre, moins ses marges : 300 − 80 + 32 = 252px. Il finit 32px sous le canevas. Les 8px à gauche et à droite sont toujours là, body fait donc 384px de large.

### 6. Un losange fait un hexagone

`&>*` vise les enfants de html : head et body. Le polygone se mesure sur la boîte de body, et il coupe les deux p avec elle.

| | x | y |
| --- | --- | --- |
| haut | 200 | 32,12 |
| droite | 349,76 | 148,98 |
| bas | 200 | 271,52 |
| gauche | 50,24 | 148,98 |

C'est un losange, avec quatre points seulement. Mais les bandes commencent à y = 80 et finissent à y = 220,16. Elles n'atteignent jamais ses pointes du haut et du bas. Les deux pointes sont coupées à plat, et le losange a l'air d'un hexagone.

Autour du losange, le jaune de html prend le relais. Le bord de body ne se voit pas, jaune sur jaune.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bande du haut | 137 à 263 en haut, 74 à 325 en bas | 80 à 130 |
| bande du bas | 75 à 324 en haut, 138 à 262 en bas | 170 à 220 |
| trou | 150 à 250 | 100 à 200 |
| pupille | 180 à 220 | 130 à 170 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le dégradé est écrit une seule fois, pour la pupille et pour le trou. Avec un dégradé pour html et un autre pour p, la version la plus courte que j'ai écrite prend 198 caractères, et 52 pixels changent au bord du trou.
- `font:89em/53q a` fait deux choses : la taille du trou et la hauteur des bandes. Sans les points, avec `font:89em a;height:53q`, la même image prend 176 caractères.
- Sans les points (169 caractères), les p n'ont pas de hauteur : les deux bandes disparaissent, et 14 974 pixels changent.
- Sans la police (155 caractères), les p ont le même dégradé que html, au même endroit. Les deux bandes se fondent dans la page, et 14 974 pixels changent.
- Sans `/53q` (167 caractères), chaque p fait 1638px de haut dans mon Chrome, et 41 343 pixels changent.
- `ch` vaut ici la moitié d'un `em`, les nombres sont donc plus courts. Avec `.035em` et `1.25em`, la même image prend 173 caractères.
- `#0000.07ch` n'a pas besoin d'espace : un point ne peut pas faire partie d'une couleur. Avec un espace, la même image prend 172 caractères.
- Le `0` avant `2.5ch` fait commencer le rose juste après le transparent. Sans lui (169 caractères), le transparent passe lentement au rose, et 16 177 pixels changent.
- `1q` est le rayon du dégradé, mais le dernier arrêt est plus loin. Le jaune, sans position, commence donc juste après le rose. Avec `circle` (175 caractères), il est repoussé à l'angle le plus éloigné, tout devient flou, et 104 168 pixels changent. Il faut `circle` et un `0` après la dernière couleur, soit 177 caractères, pour avoir la même image.
- Sans `fixed` (166 caractères), chaque dégradé a son propre centre, et 6 916 pixels changent.
- Sans le -40, avec `margin:80 0` (168 caractères), la seconde bande est 40px trop bas et body est moins haut. 8 368 pixels changent.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 175 caractères.
- `&>*` prend un caractère de moins que `body`, qui donne la même image.
- `clip-path` doit être sur body. Dans la règle de p (167 caractères), chaque bande est coupée par son propre petit losange, et 8 036 pixels changent. Sur html, avec `&{` (169 caractères), la page jaune est coupée aussi, et 83 082 pixels changent.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 181 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159, sur macOS, au moment d'écrire), 639 pixels diffèrent de la cible. Ils sont tous sur les bords des deux disques et sur les bords en pente, qui sont à moins de 2px de la cible, mesurés le long d'une ligne. Les bords horizontaux sont identiques. Un Chrome 134 sans interface, de mars 2025, me donne exactement la même image.

Sur un écran à haute densité, la minuscule partie transparente de html se voit. En taille double, quatre des petits pixels au centre de la pupille sont blancs.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, les deux bandes sortent du canevas, et 14 974 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il ne fait que 140px de haut. Le losange est plus petit, et 8 862 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
