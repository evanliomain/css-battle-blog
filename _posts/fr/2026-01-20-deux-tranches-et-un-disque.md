---
title: "Deux tranches et un disque dans un seul dégradé : un soleil à douze rayons en 156 caractères"
ref: 2026-01-20
permalink: /fr/2026/01/20/deux-tranches-et-un-disque/
description: "Comment un dégradé radial, découpé deux fois sur html et entier sur body, dessine le soleil rouge de la cible CSS Battle du 20 janvier 2026."
target: /assets/targets/2026-01-20.png
target_url: https://cssbattle.dev/play/sE7r0bPnmHOiAZqsWFIs
colors: ["#ac342e", "#fef6e2", "#fdf6e2"]
player: gunnar
chars: 156
score: 690.43
match: 100
code: |
  <style>*{*{--a:;font:2lh/1.5''}--g:radial-gradient(1q,#AC342E.56lh,#FEF6E2 0 5ch,#AC342E 0 60px,#0000);background:var(--g)var(--a,0/1q,var(--g)0/100%1q#eb22
---

La cible du 20 janvier montre un disque rouge au centre d'un grand disque crème. Trois bandes rouges en partent vers chaque bord du canevas, douze en tout, comme les rayons d'un soleil. Gunnar Bittersmann écrit un seul dégradé, une série d'anneaux, et l'utilise trois fois. Sur html, deux tranches fines de ce dégradé se répètent et deviennent les bandes. Sur body, le dégradé entier dessine les deux disques.

Activez les **Couleurs pédagogiques** pour distinguer les deux images de html et le dégradé de body.

{% include animations/2026-01-20.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  * {                            /* body seulement */
    --a: ;                       /* vide, mais définie */
    font: 2lh/1.5 '';            /* police de 36px, ligne de 54px */
  }
  --g: radial-gradient(1q,
    #AC342E .56lh,               /* un disque rouge */
    #FEF6E2 0 5ch,               /* puis du crème */
    #AC342E 0 60px,              /* puis du rouge */
    #0000);                      /* puis rien */
  background:
    var(--g)                     /* le dégradé, sur html et body */
    var(--a,
      0/1q,                      /* html seulement : tranches de 1q de large */
      var(--g) 0/100% 1q #eb22   /* html seulement : tranches de 1q de haut */
    );
}
```

## Comment ça marche

### 1. Une règle pour html, une pour body

Le sélecteur `*` touche html et body. Le `*` imbriqué veut dire `* *`, un élément dans un autre. body est dans html, il est donc concerné. html n'est dans rien, il ne l'est pas.

Les règles touchent aussi head et style, mais ils ne sont pas affichés.

### 2. Un dégradé gardé en texte

`--g` est une propriété personnalisée. Elle garde le texte du dégradé, et `.56lh` et `5ch` ne deviennent des pixels que là où `var(--g)` est utilisé. Le même texte donne donc deux tailles.

`lh` est la hauteur de ligne, et `ch` la largeur d'un 0. Dans mon Chrome :

| | html | body |
| --- | --- | --- |
| Taille de police | 16px | 36px |
| `1lh` | 18px | 54px |
| `1ch` | 8px | 18px |
| `.56lh` | 10,08px | 30,24px |
| `5ch` | 40px | 90px |

### 3. La police de body

`font:2lh/1.5''` règle trois choses : la taille, la hauteur de ligne et la famille. Dans une taille de police, `lh` est la hauteur de ligne du parent. Le parent est html, avec une ligne de 18px, la taille est donc de 36px. La hauteur de ligne est de 1,5 × 36 = 54px.

`font` a besoin d'un nom de famille pour être valide. Un nom vide, `''`, suffit.

### 4. Des bords nets

Un arrêt à la position 0 ne peut pas revenir avant l'arrêt précédent : il avance donc jusqu'à lui. Les deux couleurs se touchent au même endroit, et le bord est net. `#FEF6E2 0 5ch` commence où le rouge finit, et va jusqu'à `5ch`.

La dernière couleur, `#0000`, est transparente. Elle n'a pas de position, elle est donc à 100 %, le rayon du dégradé. Ce rayon ne fait que `1q`, un quart de millimètre, soit 0,94px. C'est aussi avant 60px, le dernier bord est donc net lui aussi. Avec un rayon de 90px, les bords extérieurs des bandes sont flous.

Sur html, cela donne un disque rouge jusqu'à 10,08px, un anneau crème jusqu'à 40px, un anneau rouge jusqu'à 60px, puis rien.

### 5. Une variable vide ou pas définie

`var(--a,…)` n'utilise ce qui suit la première virgule que si `--a` n'est pas définie.

- Sur html, `--a` n'est pas définie. La suite est utilisée, virgules comprises : une position et une taille pour la première image, puis une deuxième image et une couleur.
- Sur body, `--a:;` lui donne une valeur vide. `var(--a,…)` ne donne rien, et il ne reste que `var(--g)`.

### 6. Deux tranches deviennent des bandes

Sur html, la première image a pour taille `1q`. Elle fait 0,94px de large, et toute la hauteur du canevas. Le centre des anneaux est au milieu de l'image : il n'y a de place que pour une fine colonne qui passe par le centre. De haut en bas, elle traverse du rouge, du crème, du rouge, du crème et du rouge. L'image se répète de gauche à droite, et chaque couleur devient une bande horizontale.

La deuxième image a pour taille `100%1q` : toute la largeur, et 0,94px de haut. Elle se répète de haut en bas, et donne les bandes verticales.

Le centre du canevas est (200 ; 150). Les bandes horizontales vont de y = 90 à 110, de 140 à 160 et de 190 à 210. Les bandes verticales vont de x = 140 à 160, de 190 à 210 et de 240 à 260.

### 7. Un crème presque pareil

`#eb22` est la forme courte de `#eebb2222` : un jaune avec une opacité de 13 %. Sur le blanc de la page, je mesure `#fdf6e2`. Le crème du dégradé est `#fef6e2` : un seul niveau de rouge en plus.

### 8. body couvre le centre

Il n'y a pas de doctype, la page est donc en mode quirks, et body remplit la hauteur du canevas. Avec ses marges de 8px, il fait 384 × 284px. Son centre est aussi (200 ; 150).

Son dégradé n'est pas découpé. Le disque rouge a un rayon de 30,24px, et le crème va jusqu'à 90px. L'arrêt suivant, 60px, est avant 90px, il avance donc à 90px : l'anneau rouge n'a plus d'épaisseur. Après, le dégradé est transparent, et on voit les bandes de html.

La première image de html est peinte sur la deuxième, mais cela ne se voit pas. Les bandes se croisent en neuf carrés, et leur coin le plus éloigné est à 84,9px du centre. Le disque crème de body est peint devant, et les couvre tous.

| Forme | Sur la cible |
| --- | --- |
| Bandes horizontales | y = 90 à 110, 140 à 160, 190 à 210, coupées par les bords gauche et droit |
| Bandes verticales | x = 140 à 160, 190 à 210, 240 à 260, coupées par les bords haut et bas |
| Disque crème | rayon de 90px, de x = 110 à 290 et de y = 60 à 240 |
| Disque rouge | rayon de 30px, de x = 170 à 230 et de y = 120 à 180 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `--g` évite de réécrire le dégradé. Avec le dégradé écrit deux fois, la même image prend 202 caractères.
- `--a` évite un deuxième `background`. Sans elle, et avec `background:var(--g)` dans la règle imbriquée, la même image prend 163 caractères.
- `2lh` a un caractère de moins que `36px`. Avec `36px`, la même image prend 157 caractères.
- Sans les `''`, la police est ignorée. Le dégradé de body garde les tailles de html, et 15 992 pixels changent.
- Un arrêt peut avoir deux positions. Avec `#FEF6E2 0,#FEF6E2 5ch` et `#AC342E 0,#AC342E 60px`, la même image prend 172 caractères.
- Un rayon de `1q` est plus court que `circle`, et la dernière couleur se passe de position. Avec `circle` et `#0000 0`, la même image prend 162 caractères.
- `1q` a un caractère de moins que `1px`. Avec `1px` aux trois endroits, la même image prend 159 caractères.
- `.56lh` commence par un point, il n'a donc pas besoin d'espace après `#AC342E`. Avec un espace, la même image prend 157 caractères.
- `#eb22` a deux caractères de moins que `#FEF6E2`. Avec `#FEF6E2` (158 caractères), 50 288 pixels changent, d'un seul niveau de rouge.
- Rien n'est fermé à la fin. Avec `)}</style>`, la même image prend 166 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les bandes sont au même endroit que sur la cible. 254 pixels diffèrent de plus de 8 sur un canal. Ils sont tous sur les bords des deux disques : 109 sur le rouge, et 145 sur le crème. Le fond a aussi un niveau de rouge de moins que la cible, sur 50 288 pixels.

Avec un doctype, tout le canevas est rouge. Le juge de CSS Battle donne 100 % au code officiel.
