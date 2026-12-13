---
title: "Une tuile, trois ombres : trois carrés cadrés en 121 caractères"
lang: fr
ref: 2026-12-12
permalink: /fr/2026/12/12/une-tuile-trois-ombres/
description: "Comment un html de 50 × 50, une seule tuile de fond posée en space et trois ombres dessinent la cible CSS Battle du 12 décembre 2026 : trois carrés cadrés sur fond violet, celui du milieu inversé."
target: /assets/targets/2026-12-12.png
target_url: https://cssbattle.dev/play/v1xh6eDh2X5hTo1t4rGM
colors: ["#de817e", "#7e6293", "#ebe77e"]
player: evanliomain
chars: 121
score: 726.24
match: 100
code: |
  <style>&{margin:125 175;background:image(#de817e)50%/15lh 5lh space#7e6293;color:ebe77e;box-shadow:0 0 0 5vw,5lh 0,-5lh 0
---

La cible du 12 décembre est violette, avec au milieu une rangée de trois carrés de 90 × 90 : rose, jaune, rose. Chacun porte en son centre un carré de 50 × 50 de l'autre couleur. Je dessine tout avec `html` seul, réduit à la boîte de 50 × 50 du milieu. Son fond peint le canevas violet et une seule tuile rose de 270 × 90. Trois ombres jaunes font le reste : une ombre étendue pour le cadre du milieu, deux copies décalées pour les centres des côtés. Le carré du milieu sort inversé sans rien de plus, parce qu'une ombre n'est jamais peinte sous sa propre boîte.

Activez les **Couleurs pédagogiques** pour distinguer la tuile des ombres.

{% include animations/2026-12-12.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                          /* la racine : html */
  margin: 125 175;           /* html réduit à 50 × 50, en (175, 125) */
  background:
    image(#de817e)           /* une image rose unie */
    50% / 15lh 5lh           /* centrée sur la boîte, 270 × 90 */
    space                    /* la tuile ne tient pas : une seule est posée */
    #7e6293;                 /* violet : tout le canevas */
  color: ebe77e;             /* jaune, pour les ombres */
  box-shadow:
    0 0 0 5vw,               /* extension de 20px : le cadre de 90 × 90 */
    5lh 0,                   /* une copie 90px à droite */
    -5lh 0;                  /* une copie 90px à gauche */
```

## Comment ça marche

### 1. Une boîte au milieu

La page n'a pas de doctype : elle est en mode quirks, où un nombre seul est une longueur en px. Au premier niveau d'une feuille de style, `&` désigne la racine : `html`.

En mode quirks, `html` prend la taille de la fenêtre moins ses marges. En largeur : 400 − 2 × 175 = 50. En hauteur : 300 − 2 × 125 = 50. Je l'ai mesuré dans mon Chrome : `html` est une boîte de 50 × 50 en (175, 125). Le `body` est dedans, en 34 × 34, mais il n'a ni fond ni ombre : il ne dessine rien.

### 2. Le fond part au canevas

Le fond de l'élément racine n'est pas peint dans sa boîte : il couvre tout le canevas. La dernière couleur du `background`, `#7e6293`, peint donc les 400 × 300 en violet, alors que `html` ne fait que 50 × 50.

Mais les calques d'image gardent la boîte de `html` comme zone de placement. C'est l'astuce des deux étapes suivantes.

### 3. Une tuile rose

`image(#de817e)` est une image d'une seule couleur, sans taille propre. Seule, elle prendrait la taille de la zone de placement, 50 × 50.

`/15lh 5lh` lui donne une taille. La taille ne s'écrit qu'après une position et une barre : d'où le `50%` devant. `1lh` est la hauteur de ligne de l'élément : 18px ici (Times en 16px, hauteur de ligne normale, mesuré). La tuile fait 15 × 18 = 270 de large et 5 × 18 = 90 de haut.

`50%` met le centre de la tuile au centre de la boîte de `html`, en (200, 150). La tuile va de (65, 105) à (335, 195) : tout le bloc rose.

J'ai vérifié la zone de placement avec une variante : avec `0` à la place de `50%`, la tuile part de x = 175, le bord gauche de `html`, et déborde quand même à droite, sur le canevas.

### 4. space ne pose qu'une tuile

Par défaut, un fond se répète. Ici, avec `repeat` (ou `round`), tout le canevas devient rose.

`space` ne pose que des tuiles entières dans la zone de placement. Elle fait 50 de large, et la tuile 270 : aucune ne tient. Dans ce cas, une seule tuile est dessinée, à la position donnée. La tuile reste donc seule au milieu, et le violet se voit tout autour.

`no-repeat` donne les mêmes pixels (je les ai comparés : 0 différence), mais avec 4 caractères de plus.

### 5. Le cadre et son trou gratuit

`color:ebe77e` fixe la couleur du texte. En mode quirks, une couleur hexadécimale marche sans son `#`. Une ombre sans couleur prend celle du texte : les trois ombres sont jaunes. Sans le `color`, elles sont noires.

`0 0 0 5vw` n'a ni décalage ni flou, mais une extension de 5vw. 1vw vaut 1 % des 400px de large, soit 4px : l'extension fait 20px. L'ombre déborde de 20 tout autour de la boîte : un carré de 90 × 90, de (155, 105) à (245, 195).

Une ombre externe n'est jamais peinte sous sa propre boîte. Et la boîte de `html` n'a pas de fond à elle : il est parti au canevas. Son centre de 50 × 50 laisse donc voir ce qu'il y a derrière, la tuile rose. C'est le carré du milieu inversé, sans code de plus.

### 6. Deux copies

`5lh 0` et `-5lh 0` sont deux ombres sans extension : des copies de la boîte de 50 × 50, décalées de 5 × 18 = 90px à droite et à gauche. Elles tombent en (265, 125) et (85, 125), sur la tuile rose : les centres jaunes des carrés des côtés. Le rose autour, c'est la tuile.

Les quatre morceaux ne se chevauchent jamais : l'ordre des ombres ne compte pas ici. `test.sh` trouve 0 pixel faux, et mon rendu est identique à la cible, pixel pour pixel.

## Notes de golf

- Un seul élément : le fond, le bloc rose, le cadre et les trois centres viennent tous de `html`. `&` le vise en un caractère.
- La couleur du canevas vient avec le fond : ni élément ni règle de plus.
- `space` (5 caractères) réduit à une seule copie une tuile qui ne tient pas, comme `no-repeat` (9).
- `15lh 5lh` fait 270 × 90 avec 2 caractères de moins que `270px 90px`, et `5lh` sert encore pour les deux décalages. `5vw` vaut 20px.
- La couleur est écrite une fois, sans `#` : les trois ombres la prennent dans `color`.
- Le trou du cadre est gratuit : une ombre externe ne peint jamais sous sa boîte.
- Pas d'espace autour de `/` ni avant `#` : `50%/15lh`, `space#7e6293`. La règle n'est pas fermée.
