---
title: "Un L jamais peint : trois chevrons en 131 caractères"
lang: fr
ref: 2026-12-24
permalink: /fr/2026/12/24/un-l-jamais-peint/
description: "Comment html et le body deviennent deux barres invisibles, et comment trois ombres partagées et une rotation en font trois chevrons, dans la cible CSS Battle du 24 décembre 2026."
target: /assets/targets/2026-12-24.png
target_url: https://cssbattle.dev/play/FgOn6qX9z79aYG9yOBTI
colors: ["#e9c46a", "#2a9d8f", "#264653", "#f3e8d6"]
player: evanliomain
chars: 131
score: 714.77
match: 100
code: |
  <style>*{margin:0-5-90 90;box-shadow:9ch 84q#e9c46a,7pc 42q#2a9d8f,4cm 0#264653}&{rotate:135deg;margin:82 2 47%283;background:#db85
---

La cible du 24 décembre montre trois chevrons identiques, jaune, vert canard et bleu nuit, empilés sur un fond crème. Je les dessine sans ajouter de balise. Les marges font de `html` et du `body` deux barres qui forment un L. Ce L n'est jamais peint : trois ombres le recopient, une par couleur, et une rotation de 135° fait de chaque copie un V.

En **vue large**, on voit les ombres avant la rotation : elles sont presque toutes hors du canevas.

{% include animations/2026-12-24.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et le body */
  margin: 0 -5 -90 90;       /* seul le body la garde : une barre de 30 × 120 */
  box-shadow:
    9ch 84q #e9c46a,         /* jaune, 72px et 79,37px */
    7pc 42q #2a9d8f,         /* vert canard, 112px et 39,69px */
    4cm 0 #264653;           /* bleu nuit, 151,18px et 0 */
}
& {                          /* html */
  rotate: 135deg;            /* fait du L un V, ombres comprises */
  margin: 82 2 47% 283;      /* une barre de 115 × 30 */
  background: #db85;         /* brun à 33 % : crème sur du blanc */
}
```

## Comment ça marche

### 1. html, une barre de 115 × 30

`&`, en dehors de toute autre règle, vise `html`. Il vient après `*` avec le même poids : c'est sa marge qui gagne.

Le canevas fait 400 × 300. La page n'a pas de doctype, elle tourne donc en mode quirks : `html` remplit la hauteur que ses marges lui laissent. Une marge en % se compte toujours sur la largeur : `47%` vaut 188px. Il reste 400 − 283 − 2 = 115 en largeur et 300 − 82 − 188 = 30 en hauteur.

### 2. Le body, une barre de 30 × 120

Le `body` est dans `html` et garde la marge de `*`. Avec 90 à gauche et −5 à droite, il fait 115 − 90 + 5 = 30 de large. En mode quirks, il remplit aussi la hauteur de `html`, et les −90 du bas l'allongent : 30 + 90 = 120.

Le `body` dépasse de 5px à droite de `html`. À elles deux, les barres forment donc un L aux branches longues de 120 et épaisses de 30.

Aucune des deux boîtes n'a de couleur à elle : on ne voit encore rien.

### 3. Une liste d'ombres, trois copies

Les ombres sont dans la règle `*` : `html` et le `body` les projettent tous les deux, avec les mêmes décalages. Chaque couleur dessine deux barres, et redonne le L entier.

Une ombre n'est jamais peinte sous sa propre boîte. Ici, chaque copie tombe à côté de la boîte qui la projette : rien n'est coupé.

J'ai rendu chaque moitié seule : après la rotation, `html` donne les branches de droite et le `body` celles de gauche.

### 4. rotate:135deg

`html` tourne autour de son centre, (340,5, 97). Le `body` et toutes les ombres tournent avec lui. Le coin du L, en haut à droite, passe en bas et devient la pointe du V.

### 5. Trois décalages, une colonne

Les décalages des ombres se comptent avant la rotation. Après un tour de 135°, un décalage (x, y) déplace la copie de (x + y) × 0,707 vers la gauche et de (x − y) × 0,707 vers le bas.

| Ombre | x + y | x − y | Vers la gauche | Vers le bas |
| --- | --- | --- | --- | --- |
| `9ch 84q` | 151,4 | −7,4 | 107,0 | −5,2 |
| `7pc 42q` | 151,7 | 72,3 | 107,3 | 51,1 |
| `4cm 0` | 151,2 | 151,2 | 106,9 | 106,9 |

Les sommes sont presque égales : les trois pointes sont à moins d'un demi-pixel de x = 200. Vers le bas, les copies sont espacées de 56px, le pas de la cible.

### 6. Le crème

`#db85` est le raccourci de `#ddbb8855` : un brun opaque à 33 %. Le fond de `html` peint tout le canevas, et la rotation ne le touche pas. Sur la page blanche, j'ai mesuré `#f4e8d7`. La cible est en `#f3e8d6` : un cran d'écart en rouge et en bleu, et le site donne 100 %.

## Notes de golf

- Aucune balise ajoutée : `html` et le `body` sont les deux barres.
- Chaque couleur est écrite une seule fois, pour deux ombres.
- `0-5-90 90` : un signe moins sépare deux valeurs, sans espace.
- `47%283` : un `%` termine aussi une valeur, 283 peut donc le toucher.
- `9ch`, `7pc` et `4cm` sont chacun plus courts que la même longueur en `px`.
- `#db85` fait 5 caractères, `#f3e8d6` en fait 7.
- La dernière règle n'est pas fermée.
