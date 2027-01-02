---
title: "Taille de police zéro, autre disque : deux cercles en tranches en 115 caractères"
lang: fr
ref: 2027-01-01
permalink: /fr/2027/01/01/taille-zero-autre-disque/
description: "Comment un seul dégradé, lu à 16px puis avec une police de taille 0, dessine les deux disques en tranches de la cible CSS Battle du 1er janvier 2027."
target: /assets/targets/2027-01-01.png
target_url: https://cssbattle.dev/play/MskL3ZGjGP6iItRH5qUB
colors: ["#e8463c", "#14304d", "#ade"]
player: evanliomain
chars: 115
score: 733.67
match: 100
code: |
  <p>x<p>x<style>*{background:radial-gradient(1q,#e8463c,6.25em,#14304d 2lh,#ade)5ch/90%fixed;p{margin:50;font:0/53q'
---

La cible du 1er janvier, ce sont deux disques, un bleu nuit et un rouge 40px plus à droite, coupés en quatre bandes horizontales qui alternent. Je dessine les deux avec un seul dégradé. La page le lit avec la taille de police normale et montre le disque rouge en entier. Deux paragraphes sont posés dessus comme des fenêtres. Leur taille de police est 0, et cela suffit pour déplacer le disque à gauche et le passer en bleu nuit.

Avec les **couleurs pédagogiques**, deux bandes montrent le dégradé du centre vers le bord, une pour la page et une pour les paragraphes.

{% include animations/2027-01-01.html lang=page.lang %}

## Le code, aéré

```css
<p>x
<p>x
<style>
* {                     /* html, body et les deux p */
  background:
    radial-gradient(
      1q,
      #e8463c,          /* rouge */
      6.25em,           /* là où le mélange est à moitié fait */
      #14304d 2lh,      /* bleu nuit */
      #ade              /* bleu ciel */
    )
    5ch / 90%           /* position / taille de la tuile */
    fixed;
  p {
    margin: 50;
    font: 0 / 53q '     /* police de taille 0, lignes de 50px */
```

## Comment ça marche

### 1. Une longueur seule entre deux couleurs

Dans un dégradé, une longueur sans couleur est un indice : elle dit où le mélange entre ses deux voisines est à moitié fait. Ici, `6.25em` règle le milieu du mélange entre le rouge et le bleu nuit.

Sur la page, la police fait 16px, donc `6.25em` vaut 100px. Et `2lh`, deux hauteurs de ligne, ne vaut que 36px dans mon Chrome. Le bleu nuit devrait s'arrêter avant le milieu du mélange, ce qui n'a pas de sens. Dans ce cas, le navigateur pousse la position en retard jusqu'à la plus grande de celles d'avant : le bleu nuit passe aussi à 100px. Le bleu ciel n'a pas de position à lui, et le dégradé ne fait que `1q` de long, environ 1px : il est donc poussé à 100px lui aussi.

Résultat : du rouge jusqu'à 100px, puis du bleu ciel. Il ne reste aucune place pour le bleu nuit.

### 2. 40px vers la droite

`90%` fait une tuile de 360px de large, avec le centre du disque à 180px. `5ch`, c'est la largeur de cinq zéros, 40px avec la police par défaut. La tuile se décale, et le centre passe à 220px. C'est le disque rouge de la cible.

### 3. Deux fenêtres

Le `*` donne aussi ce fond aux paragraphes. `fixed` l'accroche à l'écran et pas à la boîte de chacun. Avec la même police, un paragraphe repeint donc ce qu'il y a derrière lui.

J'ai vérifié sans `fixed` : chaque paragraphe dessine son propre disque, centré sur lui-même, et les bandes ne se raccordent plus.

La hauteur de ligne est de `53q`, soit 50,08px. La lettre `x` est là pour créer une ligne : sans elle, les paragraphes font 0px de haut et le disque rouge revient en entier. Avec les marges de 50px, qui fusionnent entre les deux paragraphes, les bandes commencent à 50px et à 150,08px.

### 4. Une police de taille 0

Voici la même liste, lue par la page et par un paragraphe :

| | Page, police à 16px | Paragraphe, police à 0 |
| --- | --- | --- |
| `5ch` | 40px | 0 |
| `6.25em` | 100px | 0 |
| `2lh` | 36px | 100,16px |
| Disque | rouge, centre à 220px | bleu nuit, centre à 180px |

`5ch` vaut 0 : le disque revient au centre de la tuile, à 180px. `6.25em` vaut 0 : le milieu du mélange est au centre du disque, donc tout ce qui suit est bleu nuit.

`lh` ne suit pas la taille de police ici, parce que la hauteur de ligne est écrite en `q`. `2lh` vaut 100,16px, et c'est lui qui donne son rayon au disque bleu nuit.

En prime, les deux lettres disparaissent.

### 5. Il faut exactement 0

J'ai essayé `font:1q/53q`, une police de moins de 1px. L'indice est alors à 6px, et une lueur rouge s'étale au centre du disque bleu nuit. À 0, le changement est net.

## Notes de golf

- Deux couleurs, deux positions, une seule propriété : pas besoin de variable pour distinguer les deux disques.
- Le rayon est écrit une fois pour chaque disque, mais jamais comme un rayon : `6.25em` pour le rouge, `2lh` pour le bleu nuit.
- `53q` fait un caractère de moins que `50px`, pour 0,08px de plus.
- `#ade` remplace `#a9dcef`. Il est à un niveau près sur chaque canal, et le site donne 100 %.
- `font` veut un nom de police après la taille. Un guillemet jamais fermé donne un nom vide, et la fin du fichier ferme tout.
- Pas d'espace après `%` : `90%fixed`.
- `<p>` n'a pas besoin de balise fermante, et `margin:50` n'a pas besoin d'unité dans ce vieux mode de rendu.
