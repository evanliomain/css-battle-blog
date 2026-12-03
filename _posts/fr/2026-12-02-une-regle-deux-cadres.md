---
title: "Une règle, deux cadres : un T blanc en 109 caractères"
lang: fr
ref: 2026-12-02
permalink: /fr/2026/12/02/une-regle-deux-cadres/
description: "Comment une seule règle CSS, appliquée à html et au body, dessine la cible CSS Battle du 2 décembre 2026 : un T blanc entre deux bandes bordeaux, encadré de beige."
target: /assets/targets/2026-12-02.png
target_url: https://cssbattle.dev/play/Qtlk0LoQocik610IUXKR
colors: ["#fcfcfc", "#823d3d", "#c9b37b"]
player: krhek
chars: 109
score: 741.54
match: 100
code: |
  <style>*{background:image(#FCFCFC)0%36%/1%50vw space#823D3D;border-inline:solid 75pt#C9B37B;*{margin:90-40 50
---

La cible du 2 décembre est une colonne de 200 px de large au milieu d'un canevas beige. Elle a une bande bordeaux en haut, une en bas, et un T blanc entre les deux. La solution de Wojciech Russek tient en une règle CSS qui s'applique à tous les éléments. Sur `html`, elle dessine les côtés beiges, le bordeaux et une bande blanche. Le body reçoit la même règle, plus des marges : ses bordures beiges tombent sur la bande blanche et la découpent en T.

Utilisez **Vue large** pour voir que `html` dépasse sous le canevas, et **Couleurs pédagogiques** pour distinguer les deux cadres.

{% include animations/2026-12-02.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                   /* tous les éléments : html, head, style, body */
  background:
    image(#FCFCFC)                    /* une image blanche unie */
    0% 36% / 1% 50vw                  /* tuiles de 2 × 200px sur html, placées à 36 % */
    space                             /* les tuiles ne sont jamais coupées */
    #823D3D;                          /* bordeaux : la couleur du canevas */
  border-inline: solid 75pt #C9B37B;  /* bordures beiges de 100px, à gauche et à droite */
  * {                                 /* tous les descendants : body (et head, style) */
    margin: 90 -40 50;                /* 90 en haut, -40 sur les côtés, 50 en bas */
  }
}
```

## Comment ça marche

### 1. Une règle pour html et body

`*` vise tous les éléments. Sur le canevas, deux se voient : `html` et `body`. Les deux reçoivent le même fond et les mêmes bordures. Le `*` imbriqué ne vise que les éléments placés dans un autre : la marge va au `body`, jamais à `html`.

Il n'y a pas de doctype : la page est en mode quirks. C'est pour ça que `margin:90-40 50` marche sans unité : les nombres sont lus en px. Le `-` commence une nouvelle valeur : les trois valeurs sont 90, −40 et 50.

### 2. html : des côtés beiges sur un canevas bordeaux

`border-inline:solid 75pt#C9B37B` met une bordure à gauche et une à droite. 1pt vaut 4/3 de px, donc 75pt = 100px. Sur `html`, qui fait 400px de large, les bordures vont de x = 0 à 100 et de 300 à 400.

Le fond de `html` est peint sur tout le canevas. Sa couleur, #823d3d, est le bordeaux.

Dans Chrome, `html` fait ici 340px de haut, 40px de plus que le canevas. Je l'ai mesuré avec getBoundingClientRect. Les 40px de trop sont hors du canevas, mais ils comptent pour la position de la bande.

### 3. Une bande blanche, placée à 36 %

`image(#FCFCFC)` est une image blanche unie, sans taille propre. `/1%50vw` donne une taille à chaque tuile : 1 % des 200px entre les bordures font 2px, et 50vw font 200px. Les tuiles font donc 2 × 200.

`space` ne répète les tuiles qu'autant de fois qu'elles tiennent entières. En largeur, 100 tuiles tiennent pile dans 200px : elles se touchent et font une seule bande pleine, de x = 100 à 300. En hauteur, une seule tuile de 200px tient dans 340px. Quand une seule tuile tient, `background-position` la place : 36 % de 340 − 200 = 140 font 50,4. La bande va de y = 50,4 à 250,4.

J'ai vérifié le bord sur un rendu 4 fois plus grand : le blanc commence à y = 50,5, le quart de pixel le plus proche.

### 4. body : 280 × 160

`margin:90-40 50` fait 90px en haut, −40px à gauche et à droite, et 50px en bas. Le contenu de `html` fait 200px de large, de x = 100 à 300. Avec −40px de chaque côté, le body fait 280px de large, de x = 60 à 340.

En mode quirks, le body vide est étiré sur la hauteur de la fenêtre, moins ses marges : 300 − 90 − 50 = 160. Il va de y = 90 à 250. J'ai mesuré une boîte de 280 × 160 en (60 ; 90).

### 5. Le body découpe la bande

Le body a les mêmes bordures beiges de 100px que `html`. Elles vont de x = 60 à 160 et de 240 à 340, de y = 90 à 250. Elles cachent la bande blanche des deux côtés. Ce qui reste du blanc est un T :

- la barre, de (100 ; 50,4) à (300 ; 90), au-dessus du body ;
- la jambe, les 80px entre les deux bordures, de (160 ; 90) à (240 ; 250).

Le bordeaux se voit au-dessus de la bande, de y = 0 à 50,4, et sous le body, de y = 250 à 300. La bande finit à 250,4 : cette bande de 0,4px ne se voit pas au rendu.

Le body reçoit aussi le fond blanc de la règle. Sous ses bordures, il est caché. Dans son contenu de 80 × 160, sa propre tuile blanche couvre le blanc de la bande. J'ai retiré le fond du body dans un essai : le dessin ne change pas.

## Notes de golf

- Une règle dessine deux cadres : `html` donne la barre du T et les côtés beiges, et `body` reprend les mêmes bordures pour découper la jambe.
- `space` sur une tuile de 1 % fait ici comme `repeat-x` : les tuiles remplissent la largeur et restent seules en hauteur. `repeat-x` donne le même rendu, avec 3 caractères de plus. Avec le `repeat` par défaut, le blanc remplit toute la colonne, de haut en bas.
- `36%` est le pourcentage entier le plus proche. 35 % met la bande à y = 49, et 37 % à y = 51,8 : les deux laissent des pixels faux.
- `75pt` fait 100px en 4 caractères, un de moins que `100px`.
- `0%36%` n'a pas besoin d'espace au milieu : le `%` termine la première valeur.
- La balise style et les deux règles ne sont jamais fermées. Le navigateur les ferme à la fin de la page.
