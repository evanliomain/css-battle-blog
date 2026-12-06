---
title: "Une tuile à deux échelles : une croix et quatre coins en 110 caractères"
lang: fr
ref: 2026-12-05
permalink: /fr/2026/12/05/une-tuile-deux-echelles/
description: "Comment un seul fond partagé par html et body, une tuile de 3 × 2 en space, zoom:50 et une border-image dessinent la cible CSS Battle du 5 décembre 2026 : une croix lavande et quatre carrés de coin sur fond violet foncé."
target: /assets/targets/2026-12-05.png
target_url: https://cssbattle.dev/play/VG32AITqWJtICV10YUPG
colors: ["#3a2568", "#9d92c8"]
player: evanliomain
chars: 110
score: 740.2
match: 100
code: |
  <style>*{background:image(#3a2568)0/3px 2px space#9d92c8;*{zoom:50;margin:.2;border-image:image(#9d92c8)4/.8px
---

La cible du 5 décembre est violet foncé, avec une grande croix lavande qui s'arrête à 10px des bords, et un petit carré lavande dans chaque coin. Je la vois à l'envers : un bloc lavande percé de quatre fenêtres sombres. Je la dessine avec un seul fond pour `html` et le `body`. Sur `html`, une minuscule tuile de 3 × 2 couvre tout le canevas. Sur le `body`, `zoom:50` fait de la même tuile un rectangle de 150 × 100, et il n'en tient que deux par axe : l'espace entre elles, c'est la croix. Une `border-image` ajoute les quatre coins.

Les **couleurs pédagogiques** séparent les deux couches de tuiles : en vraies couleurs, elles ont le même violet.

{% include animations/2026-12-05.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                         /* html et body */
  background: image(#3a2568) 0 / 3px 2px space #9d92c8;
                                            /* une tuile sombre de 3 × 2, répartie en space, sur du lavande */
  * {                                       /* le body */
    zoom: 50;                               /* toutes les longueurs × 50 */
    margin: 0.2;                            /* 0,2 × 50 = 10px */
    border-image: image(#9d92c8) 4 / 0.8px; /* seulement les 4 coins, 0,8 × 50 = 40px */
  }
}
```

## Comment ça marche

### 1. Une règle, deux boîtes

La page n'a pas de doctype, elle est donc en mode quirks, où une longueur peut être un simple nombre : `.2` vaut 0,2px. Le premier `*` touche tous les éléments : `html` et le `body` reçoivent tous les deux le fond. Le `*` imbriqué touche les éléments placés dans un autre : le `body` (et le `head`, caché). Seul le `body` reçoit le zoom, la marge et l'image de bordure.

### 2. html : une tuile de 3 × 2, partout

`image(#3a2568)` est une image unie violet foncé, sans taille propre. `0/3px 2px` lui en donne une, 3 × 2 (la taille ne peut venir qu'après une position et une barre oblique). `#9d92c8`, à la fin, est la couleur de fond, sous les tuiles.

`space` pose autant de tuiles entières que possible et répartit le reste entre elles. En largeur, 133 tuiles prennent 399px : le dernier pixel se partage en 132 trous de 0,0076px. En hauteur, 150 tuiles prennent pile 300px. Rien ne se voit entre les tuiles : tout le canevas est sombre. Avec cette première règle seule, j'ai mis du rouge comme couleur, et le canevas est resté entièrement sombre.

Le fond de `html` sert pour tout le canevas.

### 3. body : zoom 50

`zoom:50` multiplie toutes les longueurs du `body` par 50. La marge de 0,2 devient 10. Le mode quirks étire le `body` sur la hauteur de `html`, moins ses marges. J'ai mesuré le `body` en (10, 10), 380 × 280. Dans ses propres px, avant le zoom, il ne fait que 7,6 × 5,6.

Le `body` reçoit aussi le fond de la première règle : sa tuile fait elle aussi 3 × 2, zoomée, donc 150 × 100.

### 4. Deux tuiles par axe : la croix

Dans 380px, il ne tient que 2 tuiles de 150, et dans 280px, que 2 tuiles de 100. `space` les colle aux bords de la boîte, et le reste va au milieu : 380 − 300 = 80 en largeur, 280 − 200 = 80 en hauteur.

J'ai coloré les tuiles du `body` en rouge pour vérifier : elles vont de 10 à 160 et de 240 à 390 en largeur, de 10 à 110 et de 190 à 290 en hauteur. Dans les 80px du milieu, on voit la couleur de fond du `body` lui-même : le lavande `#9d92c8`. C'est la croix, de 160 à 240 et de 110 à 190. Autour du `body`, le cadre de 10px, ce sont les tuiles sombres de `html`.

### 5. Les coins : border-image

`border-image:image(#9d92c8)4/.8px` prend une image unie lavande comme image de bordure. Le `body` n'a pas de `border` : la largeur après la barre oblique, `.8px`, fixe à elle seule la zone de l'image de bordure. Zoomée, elle fait 0,8 × 50 = 40px.

`image()` prend la taille de la boîte, 7,6 × 5,6 dans les px du `body`. La tranche `4` coupe 4px de chaque côté de cette image. 4 + 4 = 8, c'est plus que 7,6 et plus que 5,6 : les morceaux des bords et le milieu sont vides. Seuls les quatre morceaux de coin sont dessinés, chacun dans un coin de 40 × 40 du `body`, par-dessus les tuiles sombres. Avec une tranche de `3`, j'ai obtenu en plus des barres en haut et en bas, parce que 3 + 3 = 6 est plus petit que 7,6.

Les quatre carrés vont de 10 à 50 et de 350 à 390 en largeur, de 10 à 50 et de 250 à 290 en hauteur : les coins de la cible.

## Notes de golf

- Un seul fond pour deux couches. Sur `html`, la tuile couvre le canevas ; sur le `body`, 50 fois plus grande, elle fait les fenêtres. `space` les colle aux bords, sans position à calculer.
- `zoom:50` donne la tuile de 150 × 100 à partir de `3px 2px`, et la marge de 10px à partir de `.2`. La tuile de 3 × 2 doit aussi couvrir `html` sans trou visible : des trous de 0,0076px passent.
- `image(#3a2568)` est une image d'une seule couleur, plus courte que `linear-gradient(#3a2568,#3a2568)`.
- `border-image` n'a pas besoin de `border`. Une tranche plus grande que la moitié de la boîte ne garde que les coins.
- `0/3px 2px`, `space#9d92c8` et `image(#9d92c8)4/.8px` n'ont pas besoin d'espace, et les règles ne sont pas fermées.
