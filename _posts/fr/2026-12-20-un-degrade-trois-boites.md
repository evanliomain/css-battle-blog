---
title: "Un dégradé, trois boîtes : une serrure en 178 caractères"
lang: fr
ref: 2026-12-20
permalink: /fr/2026/12/20/un-degrade-trois-boites/
description: "Comment un dégradé radial, partagé par html, le body et un paragraphe, et un clip-path dessinent la cible CSS Battle du 20 décembre 2026 : une serrure dans une plaque orange sur fond beige."
target: /assets/targets/2026-12-20.png
target_url: https://cssbattle.dev/play/EkqK5O8ib8XFhXJg5KSH
colors: ["#001219", "#ca6702", "#e9d8a6"]
player: koda_pig
chars: 178
score: 673.33
match: 100
code: |2
   <p> <style>*{background:radial-gradient(1q,#001219 5vh,#CA6702 0 2cm,#E9D8A6)0-5vh;*{border-radius:11q;margin:25 60;zoom:2;*{margin:37%0 0;clip-path:polygon(50%-28q,69%20q,0 99q
---

La cible du 20 décembre est une serrure : une plaque orange de 160 × 200 aux coins arrondis sur fond beige, avec dedans un trou rond sombre et, dessous, un cou aux bords droits. koda_pig la dessine avec un seul dégradé radial que chaque élément lit à sa taille, et un `clip-path` pour le cou.

Les **couleurs pédagogiques** distinguent `html`, le `body` et le `p`.

{% include animations/2026-12-20.html lang=page.lang %}

## Le code, aéré

```css
<p>                                   /* un paragraphe vide : la troisième boîte */
<style>
* {                                   /* html, le body et le p */
  background: radial-gradient(
    1Q,                               /* un cercle : seules les longueurs des arrêts comptent */
    #001219 5vh,                      /* sombre jusqu'à 5vh */
    #ca6702 0 2cm,                    /* orange jusqu'à 2cm */
    #e9d8a6                           /* beige au-delà */
  ) 0 -5vh;                           /* centre remonté de 5vh */
  * {                                 /* le body et le p */
    border-radius: 11Q;
    margin: 25 60;
    zoom: 2;                          /* double chaque longueur du body, ×4 sur le p */
    * {                               /* le p seul */
      margin: 37% 0 0;
      clip-path: polygon(50% -28Q, 69% 20Q, 0 99Q);
    }
  }
}
```

## Comment ça marche

### 1. Un dégradé, trois tailles

`*` donne le même `radial-gradient` à chaque élément. Sa première valeur, `1Q`, est la taille d'un cercle : seules les longueurs des arrêts comptent. Sombre jusqu'à `5vh`, orange de là jusqu'à `2cm`, beige après. `#CA6702 0 2cm` commence à 0, avant l'arrêt précédent : le bord du disque sombre est net. `html` a aussi le dégradé, et un fond sur `html` part au canevas : le canevas est beige. Ses propres disques sombre et orange sont cachés par la plaque.

### 2. Le body est la plaque

La règle imbriquée `* *` vise le `body`. `zoom:2` double chaque longueur : `margin:25 60` devient 50 et 120px, et `border-radius:11Q` (10,39px, mesuré dans Chrome) devient 20,8px. La page n'a pas de doctype, donc le `body` remplit la hauteur qui reste. Dans la cible, la plaque fait 160 × 200, de x 120 à 280 et de y 50 à 250. Le dégradé du `body` est orange de son centre jusqu'à `2cm` × 2 = 151px, plus loin que ses coins (128px) : la plaque est orange partout.

### 3. Le trou rond est le premier arrêt

Le même dégradé, sur le `body`, est lu avec le zoom : `5vh` fait 30px, et le décalage `0 -5vh` remonte de 30px. Le centre de la plaque est (200, 150) : le disque sombre est centré en (200, 120), de rayon 30. Je l'ai mesuré sur la cible : de y 90 à 150, et de x 170 à 229 sur sa rangée la plus large.

### 4. Le paragraphe dessine le cou

`<p>` est la troisième boîte, et `* * *` ne vise que lui. Il a aussi le dégradé, et un zoom de 2 × 2 = 4. `clip-path:polygon(50% -28Q,69% 20Q,0 99Q)` est calculé en −26,46px, 18,90px et 93,54px : avec le zoom, ils sont 4 fois plus grands à l'écran. Le clip découpe le disque sombre du `p` en cou. Dans la cible, je lui mesure 35 de large à y 148 (x de 182 à 217) et 60 à son pied, y 219 (x de 170 à 229).

## Notes de golf

- Un seul `background` pour trois boîtes : le fond, la plaque et le trou sont les trois arrêts du même dégradé.
- La taille du cercle, `1Q`, peut être n'importe quelle longueur courte : les arrêts sont en longueurs absolues, elle ne change pas l'image.
- `#CA6702 0 2cm` est un arrêt à deux positions : l'orange suit le sombre sans trou à écrire.
- `zoom:2` est sur le `body` et le `p` à la fois : une règle donne leur taille aux marges, au rayon et au dégradé.
- Ni `</style>` ni accolades fermantes : le code finit dans le polygone.

## Si vous l'essayez chez vous

Je n'ai pas pu reproduire l'image du site dans mon Chrome local (159). Le code officiel donne le même disque et la même plaque orange, mais la plaque est 9px trop basse (son haut est à y 59,19, et sa hauteur 190,8), et le cou n'est pas dessiné. Dans ce Chrome, le `p` fait 0 de haut, et sa marge haute, 37 % × 4 = 59,19px, est plus grande que les 50px du `body` : les deux marges fusionnent et poussent la plaque vers le bas. Le score de 100 % est celui qu'affiche le site.
