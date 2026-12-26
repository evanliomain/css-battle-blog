---
title: "Un voile teinté : une roue de huit secteurs en 136 caractères"
lang: fr
ref: 2026-12-25
permalink: /fr/2026/12/25/un-voile-teinte/
description: "Comment deux dégradés dans un seul fond dessinent la cible CSS Battle du 25 décembre 2026, et comment un anneau presque transparent raccourcit les couleurs."
target: /assets/targets/2026-12-25.png
target_url: https://cssbattle.dev/play/Mfl2Jt5uhqkoqAjhU99x
colors: ["#2b3a67", "#e94f37", "#dce8e4"]
player: beo
chars: 136
score: 709.43
match: 100
code: |
  <style>*{background:radial-gradient(1q,#2B3A67,5vw,#DCE8E4 0 53q,#6602 0 15ex,#DCE8E4),repeating-conic-gradient(#237,45deg,#fd4c3f 0 25%
---

La cible du 25 décembre est une roue : huit secteurs, bleu nuit et rouge en alternance, autour d'un moyeu clair avec un disque bleu nuit au milieu. Beo la dessine avec un seul `background`, sans aucune boîte à placer. Un dégradé conique fait les secteurs, et un dégradé radial posé dessus les découpe en anneau. Cet anneau n'est pas tout à fait transparent : c'est un léger voile olive, et il permet d'écrire le bleu nuit des secteurs avec un code plus court.

Gardez les **couleurs pédagogiques** pour voir où se trouve le voile : dans sa vraie couleur, on le remarque à peine.

{% include animations/2026-12-25.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et le body */
  background:
    radial-gradient(
      1q,                    /* une taille minuscule : 0,94px */
      #2B3A67, 5vw,          /* disque bleu nuit, jusqu'à 20px */
      #DCE8E4 0 53q,         /* moyeu clair, jusqu'à 50,1px */
      #6602 0 15ex,          /* le voile, jusqu'à 110px environ */
      #DCE8E4                /* clair de nouveau, tout autour */
    ),
    repeating-conic-gradient(
      #237, 45deg,           /* secteur bleu nuit */
      #fd4c3f 0 25%          /* secteur rouge, jusqu'à 90° */
    );
}
```

## Comment ça marche

### 1. Huit secteurs avec un quart de tour

Un dégradé conique tourne autour du centre, depuis le haut, dans le sens des aiguilles d'une montre. Ici, `#237` vient en premier, et `#fd4c3f 0 25%` s'arrête à 25 % du tour, soit 90°. Le dégradé est répété : ce quart est peint quatre fois, ce qui donne huit secteurs.

`45deg` est seul entre deux virgules. Ce n'est pas un arrêt de couleur mais une indication de transition : il dit où se trouve le milieu du fondu entre ses deux voisines. L'arrêt suivant demande la position `0`, avant l'indication : le navigateur le remonte donc à 45°. L'indication et l'arrêt sont alors au même endroit, il ne reste aucune place pour un fondu, et le bord est net. J'ai vérifié : avec `#237 0 45deg`, l'image est la même.

### 2. Un dégradé radial découpe la roue

Le premier fond de la liste est peint au-dessus. Le dégradé radial a quatre zones, du centre vers le bord :

| Couleur | S'arrête à | En px |
| --- | --- | --- |
| `#2B3A67` | `5vw` | 20 |
| `#DCE8E4` | `53q` | 50,1 |
| `#6602` | `15ex` | environ 110 |
| `#DCE8E4` | sans fin | tout le reste |

`5vw` est aussi une indication, comme `45deg`. Le `0` des autres arrêts veut dire « juste là où le précédent se termine ».

`1q` est la taille du dégradé, 0,94px. Une dernière couleur sans position se place à 100 % de cette taille, donc avant toutes les autres. Le navigateur la remonte à `15ex`, et le bord est net là aussi. Sans `1q,`, cette dernière couleur ne serait atteinte que dans les coins du canevas, après un long fondu.

### 3. Le voile

`#6602` est le raccourci de `#66660022` : un vert olive opaque à 13 % (34 sur 255). On voit le dégradé conique au travers, mais chaque couleur bouge un peu :

| Sous le voile | À l'écran |
| --- | --- |
| `#237`, soit `34 51 119` | `#2b3a67`, soit `43 58 103` |
| `#fd4c3f`, soit `253 76 63` | `#e94f37`, soit `233 79 55` |

Pour le rouge du bleu nuit : 34 × 87 % + 102 × 13 % = 43. Les deux résultats sont les couleurs de la cible. Mon rendu en est à un cran au plus.

Le voile ne coûte rien : un `#0000` tout à fait transparent fait aussi 5 caractères. Le gain est sur le bleu nuit : `#237` prend 4 caractères, `#2B3A67` en prend 7.

### 4. Deux fois la même roue

`*` vise `html` et le `body`. `html` fait 400 × 300. La page n'a pas de doctype, elle est donc en mode quirks : le `body` remplit `html` moins ses marges par défaut de 8px, soit 384 × 284, en (8, 8). Son centre est toujours (200, 150). Les deux dégradés sont centrés par défaut : le `body` peint donc la même roue, pile sur la première.

## Notes de golf

- Ni taille, ni marge, ni position : un dégradé se centre tout seul.
- `#2B3A67,5vw` au lieu de `#2B3A67 5vw` : même longueur, même image. Sur le conique, `#237,45deg` gagne 2 caractères sur `#237 0 45deg`.
- `#6602` colore l'anneau pour le prix de `#0000`, et fait gagner 3 caractères sur `#237`.
- `53q` vaut 50,08px en 3 caractères.
- `15ex` fait un caractère de moins que `110px`.
- Ni parenthèse fermante, ni accolade fermante, ni `</style>`.

## Si vous l'essayez chez vous

`ex` dépend de la police. Dans mon Chrome local (version 159), la police par défaut est Times, et `15ex` vaut 107,7px : la roue sort trop petite de 2,3px tout autour. Le site donne 100 % à ce code, son `15ex` doit donc être très proche de 110px. Avec `110px` au lieu de `15ex` (137 caractères), la roue a la bonne taille dans mon Chrome. L'animation ci-dessus utilise 110px.
