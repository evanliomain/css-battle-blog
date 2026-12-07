---
title: "Des barres sans hauteur : cinq barres en 112 caractères"
lang: fr
ref: 2026-12-06
permalink: /fr/2026/12/06/des-barres-sans-hauteur/
description: "Comment une seule marge sur html, body et p, une border-image limitée aux côtés et son outset dessinent la cible CSS Battle du 6 décembre 2026 : cinq barres posées sur une ligne, vertes et roses sur bleu ardoise."
target: /assets/targets/2026-12-06.png
target_url: https://cssbattle.dev/play/85FudUNXZ1CMStJib2bb
colors: ["#394257", "#668884", "#eed9d9"]
player: benjamintordjman
chars: 112
score: 737.55
match: 100
code: |
  <p><style>*{margin:100 60;--a:#668884;background:#394257;+*{--a:#EED9D9}border-image:1/0 5ch/5ch 0 image(var(--a
---

La cible du 6 décembre est bleu ardoise, avec cinq barres de 40px de large posées sur la même ligne, espacées de 20px. Les deux barres des bords sont vertes et hautes ; les trois du milieu sont courtes : rose, verte, rose. La solution de Benjamin Tordjman les traite comme trois paires : la paire des bords, la paire rose, et une « paire » du milieu tassée en une seule barre. Chaque paire vient d'un élément, `html`, le `body` et un `<p>`, avec la même marge. Une `border-image` ne peint que les côtés gauche et droit, et son outset donne une hauteur aux barres, même sur des boîtes qui n'en ont pas.

Les **couleurs pédagogiques** montrent quel élément dessine quelles barres.

{% include animations/2026-12-06.html lang=page.lang %}

## Le code, aéré

```css
<p>                                  <!-- un troisième élément, dans le body -->
<style>
* {                                  /* html, body et p (et head, style : cachés) */
  margin: 100 60;                    /* 100 en haut et en bas, 60 sur les côtés */
  --a: #668884;                      /* le vert */
  background: #394257;               /* le fond de html remplit le canevas */
  + * {                              /* * + * : seulement le body */
    --a: #eed9d9;                    /* le rose */
  }
  border-image: 1 / 0 5ch / 5ch 0 image(var(--a));
                                     /* tranche 1, largeurs 0 40px, outset 40px 0 */
}
```

## Comment ça marche

### 1. Trois boîtes, une seule marge

La page n'a pas de doctype : elle est en mode quirks, où `margin:100 60` veut dire 100px en haut et en bas, 60px à gauche et à droite. La règle `*` donne cette marge à tous les éléments. Le `<p>` s'ouvre dans le `body`, et le `<style>` se retrouve dans le `<p>`.

Les trois boîtes sont donc emboîtées, et chacune perd 60 de chaque côté. Je les ai mesurées : `html` va de x = 60 à 340 (280 de large), le `body` de 120 à 280 (160), le `<p>` de 180 à 220 (40). Les cinq barres de la cible sont à 60, 120, 180, 240 et 300 : les bords gauche et droit de ces trois boîtes.

### 2. Des boîtes vides, des marges repliées

Le `<style>` n'est pas affiché : le `body` et le `<p>` n'ont aucun contenu, leur hauteur est 0. Les marges haute et basse d'une boîte vide se replient en une seule, et elles se replient aussi avec celles d'un enfant vide. Ici, elles deviennent toutes une seule marge de 100.

`html` est la racine : sa propre marge ne se replie pas. `html` commence donc à y = 100, et son contenu, c'est cette marge unique de 100 : `html` fait 100 de haut, de 100 à 200. Le `body` et le `<p>` sont posés à y = 200, avec une hauteur de 0. C'est exactement ce que j'ai mesuré.

### 3. border-image : deux côtés seulement

`image(var(--a))` est une image d'une seule couleur. `border-image:1/0 5ch/5ch 0 …` a trois parties, séparées par des barres obliques : la tranche `1`, les largeurs `0 5ch`, l'outset `5ch 0`.

- Les largeurs `0 5ch` valent 0 en haut et en bas, et `5ch` à gauche et à droite. Dans la police par défaut (Times, 16px), `1ch` fait 8px : `5ch` fait 40px. Avec un haut et un bas à 0, les coins font 0 de haut eux aussi : seuls les côtés gauche et droit sont dessinés.
- Aucun élément n'a de `border` : l'image de bordure est peinte sur la boîte, et rien ne bouge dans la mise en page.
- La tranche coupe 1px de chaque côté de l'image. Ici, toute tranche donne la même couleur, et `1` est la plus courte. Une tranche de `0` ne dessine rien : je l'ai vérifié.

Sur `html`, haut de 100, on obtient deux barres de 40 × 100. Sur le `body` et le `<p>`, hauts de 0, les côtés font 0 de haut : rien ne s'affiche.

### 4. L'outset

La troisième partie, `5ch 0`, est l'outset : la zone de l'image de bordure dépasse la boîte de 40px en haut et en bas, et de 0 sur les côtés. Les barres suivent :

- `html` : de 100 − 40 = 60 à 200 + 40 = 240, en x = 60 et x = 300.
- le `body` : de 200 − 40 = 160 à 240, en x = 120 et x = 240.
- le `<p>` : aussi de 160 à 240. Il ne fait que 40 de large, et ses deux côtés veulent 40 chacun. Quand deux côtés opposés ne tiennent pas, le navigateur les réduit : ici à 20 chacun. J'ai donné au `<p>` un dégradé rouge et bleu pour le vérifier : rouge de 180 à 200, bleu de 200 à 220. Ensemble, une barre de 40.

Toutes les barres finissent à y = 240, parce que la même marge de 100 place le `body` et le `<p>` et donne sa hauteur à `html`. Sans l'outset, je n'ai obtenu que les deux barres de `html`, de 100 à 200.

### 5. Une variable pour la couleur

`--a:#668884` est posée sur chaque élément par `*` : toutes les barres sont vertes. La règle imbriquée `+*{--a:#EED9D9}` veut dire `* + *` : un élément qui suit directement un frère. Le `head` est le premier enfant de `html`, et le `body` vient après lui : le `body` reçoit le rose. Le `<p>` est le premier enfant du `body` : pas concerné. Il n'hérite pas non plus du rose, car `*` lui pose `--a` directement. Avec le vert seul, j'ai obtenu 6 400 pixels faux : les deux barres roses de 40 × 80.

## Notes de golf

- Une marge pour trois boîtes : `margin:100 60` donne les largeurs, les positions en x, la hauteur de `html` et le y des deux boîtes vides.
- `border-image` n'a pas besoin de `border`, et l'outset donne des barres de 80 à une boîte haute de 0. Aucun `height` nulle part.
- Les deux côtés du `<p>` sont trop larges pour lui, et le navigateur les fond en une seule barre de 40, gratuitement.
- `+*` n'atteint que le `body`, et `*` remet le vert sur le `<p>` : deux couleurs avec une seule règle imbriquée.
- `image(var(--a` n'est jamais fermé : la fin du style s'en charge. `1/0 5ch/5ch 0` n'a pas besoin d'espaces autour des barres obliques.
