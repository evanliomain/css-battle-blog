---
title: "Un dégradé pour le soleil et ses reflets : un coucher de soleil en 134 caractères"
lang: fr
ref: 2026-12-21
permalink: /fr/2026/12/21/un-degrade-pour-le-soleil-et-ses-reflets/
description: "Comment un dégradé radial partagé par tous les éléments, une marge de 177px et une ombre dessinent la cible CSS Battle du 21 décembre 2026 : un coucher de soleil sur la mer."
target: /assets/targets/2026-12-21.png
target_url: https://cssbattle.dev/play/qZiq7Rb7W0KAGQbZ2llA
colors: ["#eaac8b", "#355070", "#6d597a"]
player: dawitt
chars: 134
score: 711.53
match: 100
code: |
  <p><style>*{margin:-24;padding:4;background:radial-gradient(#eaac8b 5pc,#355070 0);+*{margin:58%41%177;box-shadow:0 55vh 0 50vw#6d597a
---

La cible du 21 décembre est un coucher de soleil : un ciel bleu, une mer mauve sur le tiers du bas, un demi-disque saumon sur l'horizon et deux petits traits saumon dessous. Dawit Tefera dessine le soleil et les deux traits avec le même dégradé radial, donné à tous les éléments, et la mer avec une seule ombre.

Les **couleurs pédagogiques** distinguent `html`, le `body` et le `p`.

{% include animations/2026-12-21.html lang=page.lang %}

## Le code, aéré

```css
<p>                                   /* un paragraphe vide : le trait du haut */
<style>
* {                                   /* html, le body et le p */
  margin: -24;
  padding: 4;                         /* 8px de haut pour les boîtes vides */
  background: radial-gradient(
    #eaac8b 5pc,                      /* saumon jusqu'à 80px */
    #355070 0                         /* bleu au-delà */
  );
  + * {                               /* le body seul */
    margin: 58% 41% 177;
    box-shadow: 0 55vh 0 50vw #6d597a; /* la mer */
  }
}
```

## Comment ça marche

### 1. Un dégradé pour tout

`*` donne le même `radial-gradient` à chaque élément : saumon jusqu'à `5pc` (80px), puis bleu, car `#355070 0` commence avant l'arrêt précédent et fait un bord net. Chaque boîte centre son propre dégradé. Sur `html`, le fond part au canevas : il peint le ciel bleu et le soleil.

### 2. Les deux traits sont de petites boîtes

`padding:4` donne 8px de haut à une boîte vide. Le `body` fait 79 × 8 et le `p` 119 × 8. Les deux tiennent dans un rayon de 80px autour de leur centre : ils ne montrent que la première couleur, deux barres saumon unies.

### 3. `+*` place le body, et 177 façonne html

`+*` veut dire « un élément qui suit un frère » : ici le `body`, qui suit le `head`. Sa marge est `58% 41% 177`. Les pourcentages se calculent sur les 440px du contenu de `html` : 255px en haut, 180px de chaque côté. Le `body` fait 79px de large à y 235.

La marge basse, `177`, fait deux choses. La page n'a pas de doctype : avec une marge basse de 0, le mode quirks étire le `body` jusqu'à 85px de haut. Avec 177, il reste à 8px. Et `html` passe de 348 à 448px de haut : il devient carré, donc le cercle de son dégradé est rond et centré en (200, 200), sur l'horizon. Je l'ai vérifié avec une marge de 0 : le soleil est alors une ellipse aplatie centrée à y 150.

### 4. Le paragraphe est le trait du haut

Le `p` est dans le `body` et garde `margin:-24`. Il déborde de 24px de chaque côté (119px de large) et monte 20px au-dessus de la boîte du `body`, à y 215.

### 5. L'ombre est la mer

`box-shadow:0 55vh 0 50vw` copie la boîte du `body` 165px plus bas et l'étale de 200px. Son bord haut est à y 200, et elle est plus large que le canevas. Elle couvre la moitié basse du soleil. Une ombre n'est pas peinte sous sa propre boîte, et le `p` est peint après elle : les deux traits restent visibles.

## Notes de golf

- Un seul `background` pour le ciel, le soleil et les deux traits.
- `margin:-24` est écrit une fois : il élargit `html` à 448px et fait déborder le `p` du `body`.
- `+*` dans `*{…}` atteint le `body` sans écrire `body`.
- `177` règle la hauteur de deux boîtes à la fois.
- Pas d'espace avant `#6d597a`, ni `</style>` ni accolades fermantes.
