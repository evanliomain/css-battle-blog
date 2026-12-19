---
title: "Trois boîtes, une règle : une croix arrondie en 128 caractères"
lang: fr
ref: 2026-12-18
permalink: /fr/2026/12/18/trois-boites-une-regle/
description: "Comment une bordure, un arrondi et une rotation, partagés par html, le body et un paragraphe, dessinent la cible CSS Battle du 18 décembre 2026 : une croix crème aux bras arrondis sur fond rouge, avec un petit cran de chaque côté du cou."
target: /assets/targets/2026-12-18.png
target_url: https://cssbattle.dev/play/2GK2p0JXjUkAQrbgcPMv
colors: ["#d62828", "#fdf0d5"]
player: emohdaziz
chars: 128
score: 718.1
match: 100
code: |
  <p>.<style>&,&>*{border:12em solid#d62828;margin:-77}*{background:#fdf0d5;border-radius:3in;rotate:90deg;*{margin:0;font:.9Q/59"
---

La cible du 18 décembre est une croix crème sur fond rouge : une pilule verticale de 70 × 170, une pilule horizontale de 150 × 50, et un cran de 10px de chaque côté de la barre verticale, juste au-dessus et au-dessous de l'horizontale. Mohamed Ali la dessine avec trois boîtes qui partagent une seule règle : le trou à l'intérieur de la bordure de `html`, le `body`, et un paragraphe d'une ligne.

**Vue large** montre l'anneau rouge autour du canevas, et les **couleurs pédagogiques** distinguent les trois boîtes.

{% include animations/2026-12-18.html lang=page.lang %}

## Le code, aéré

```css
<p>.                              /* un paragraphe d'une ligne de texte */
<style>
&, & > * {                        /* html et le body */
  border: 12em solid #d62828;     /* 192px sur html (police de 16px), 10px sur le body (police de 0,85px) */
  margin: -77;                    /* html : il reste un trou de 170 × 70 */
}
* {                               /* html, le body et le p */
  background: #fdf0d5;            /* celui de html part au canevas */
  border-radius: 3in;             /* des pilules */
  rotate: 90deg;                  /* 90° sur html, 180° sur le body, 270° sur le p */
  * {                             /* le body et le p */
    margin: 0;                    /* annule le -77 du body */
    font: .9Q / 59 "";            /* police de 0,85px, hauteur de ligne 50,2px */
  }
}
```

## Comment ça marche

### 1. Le trou dans html

La page n'a pas de doctype : elle est en mode quirks, où `html` remplit la hauteur du canevas. `&` est `html`. Sa police fait 16px, donc `12em` donne une bordure de 192px, et `margin:-77` repousse la boîte hors du canevas : elle mesure 554 × 454 en (−77, −77) et le couvre entièrement de rouge. À l'intérieur de la bordure, il reste une boîte de contenu de 400 + 154 − 384 = 170 de large et 300 + 154 − 384 = 70 de haut, en (115, 115), centrée sur (200, 150).

`html` a un fond, mais le fond de `html` n'est pas peint sur sa boîte : il part au canevas. Le trou est donc crème. `border-radius:3in` est bien plus grand que la boîte : le bord intérieur de la bordure est une pilule.

### 2. Une rotation, trois boîtes

`rotate:90deg` est sur `*` : elle atteint `html`, le `body` et le `p`. `html` tourne autour de son centre, (200, 150), qui est aussi le centre du trou : il passe à 70 × 170, x de 165 à 235 et y de 65 à 235. C'est la barre verticale de la croix.

### 3. Le body : la même bordure, de 10px

`&>*` vise aussi le `body` (et la tête, invisible) : il reçoit la même bordure et la même marge. Mais la règle imbriquée `* *{margin:0;font:.9Q/59""}` règle sa police à `.9Q`, soit 0,85px : `12em` ne fait plus que 10px. La même règle pose `margin:0`, qui l'emporte sur `-77` : j'ai vérifié que sans elle, le `body` fait 324 × 224.

En quirks, le `body` remplit la boîte de contenu de `html` : 170 × 70 en (115, 115), avec un contenu de 150 × 50. Il est crème et arrondi par `3in` : une pilule de 150 × 50 dans un anneau rouge de 10px.

### 4. Le body tourne aussi

Le `body` tourne aussi de 90° dans `html` : 180° en tout, sa boîte est à plat. La pilule de 150 × 50, x de 125 à 275 et y de 125 à 175, est la barre horizontale. Son anneau rouge traverse la barre verticale en y de 115 à 125 et de 175 à 185, et la coupe en trois morceaux.

### 5. Le paragraphe rend le cou

`<p>.` est un paragraphe d'une ligne de texte. La hauteur de ligne `59` est un nombre : 59 × 0,85 = 50,2px. Le `p` est large comme le contenu du `body`, 150, et haut de 49,8. Il est crème et arrondi lui aussi, et il tourne de 270° en tout : une pilule verticale de 49,8 × 150, x de 175 à 225 et y de 75 à 225. Il est peint après l'anneau, donc il recouvre les bandes rouges, mais sur 50 pixels seulement. De chaque côté, 10 pixels de rouge restent : les crans de la cible. Sans `<p>.`, le cou reste rouge et environ 950 pixels sont faux.

## Notes de golf

- Une seule règle, `&,&>*`, donne la bordure à `html` et au `body`.
- `12em` fait deux largeurs en une valeur : 192px sur `html`, 10px sur le `body`, parce que `font:.9Q` rend l'`em` du `body` minuscule.
- `font:.9Q/59"` fait deux choses : la petite police pour la bordure du `body`, et la hauteur de ligne qui donne sa hauteur au `p`. Le guillemet laissé ouvert est la famille de police, une chaîne vide, et la déclaration reste valide.
- Un seul `rotate:90deg` et un seul `border-radius:3in` sur `*` servent les trois boîtes. Les trois angles viennent de l'imbrication : 90°, 180°, 270°.
- Le rouge et la crème ne sont écrits qu'une fois : la crème de `html` part au canevas, et le `body` et le `p` la reçoivent de la même déclaration.
- Le code s'arrête dans la dernière déclaration : aucune accolade fermante.

Le code officiel donne la même image dans mon Chrome local, avec quelques pixels de bord à moins de 0,2 px de ceux de la cible.
