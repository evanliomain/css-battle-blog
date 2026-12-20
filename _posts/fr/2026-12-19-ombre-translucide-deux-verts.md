---
title: "Une ombre translucide, deux verts : un cadre de pixels en 120 caractères"
lang: fr
ref: 2026-12-19
permalink: /fr/2026/12/19/ombre-translucide-deux-verts/
description: "Comment html, deux ombres et trois paragraphes vides dessinent la cible CSS Battle du 19 décembre 2026 : un cadre en deux verts coupé par trois bandes, où le vert foncé est un noir translucide posé sur le vert clair."
target: /assets/targets/2026-12-19.png
target_url: https://cssbattle.dev/play/SetshEyL8mHVkV0XsYb0
colors: ["#bce48c", "#6e983a", "#3a501e"]
player: koda_pig
chars: 120
score: 727.45
match: 100
code: |
  <p><p><p><style>&{margin:80 130;box-shadow:0 0 0 5vw#0007,0 0 0 5ch#6E983A;*{margin:0-48 25;height:30;background:#BCE48C
---

La cible du 19 décembre est un cadre carré de 220 × 220 en deux verts, sur fond vert clair. Trois bandes horizontales en sont retirées : il ne reste qu'une barre en haut, une barre en bas et quatre petits blocs sur les côtés. koda_pig la dessine avec `html`, deux ombres et trois paragraphes vides. Le vert foncé n'est écrit nulle part : c'est un noir translucide posé sur le vert clair.

Les **couleurs pédagogiques** distinguent les boîtes et les deux ombres.

{% include animations/2026-12-19.html lang=page.lang %}

## Le code, aéré

```css
<p><p><p>                         /* trois paragraphes vides */
<style>
& {                              /* html */
  margin: 80 130;                /* boîte de 140 × 140 en (130, 80) */
  box-shadow:
    0 0 0 5vw #0007,             /* anneau de 20px, noir à 47 % */
    0 0 0 5ch #6e983a;           /* anneau de 40px */
  * {                            /* le body et les trois p */
    margin: 0 -48 25;
    height: 30;
    background: #bce48c;
  }
}
```

## Comment ça marche

### 1. html est une boîte de 140 × 140

La page n'a pas de doctype : elle est en mode quirks, où `html` remplit la hauteur du canevas. `&` est `html`. Avec `margin:80 130`, il fait 400 − 260 = 140 de large et 300 − 160 = 140 de haut, en (130, 80) : x de 130 à 270, y de 80 à 220. Je l'ai mesuré. Il n'a pas de fond : on ne le voit pas.

### 2. Deux ombres font le cadre

Une ombre `0 0 0 s` n'a ni décalage ni flou : c'est un anneau de `s` pixels autour de la boîte. Un `ch` est la largeur d'un « 0 », soit 8px avec la police de 16px : `5ch` fait donc 40px. Cela donne un carré vert de 220 × 220 en (90, 40), avec la boîte en son milieu.

`5vw` vaut 5 % de 400 = 20px. La première ombre de la liste est peinte par-dessus les suivantes : cet anneau recouvre la moitié intérieure de l'anneau vert. `#0007` est du noir d'opacité 7/15, soit 47 %, et il fonce le vert : dans mon Chrome, `#6e983a` devient rgb(58, 81, 31). La cible est rgb(58, 80, 30) ; mon test local ne trouve aucun pixel faux.

### 3. Un fond pour le canevas

`*` imbriqué dans `&` vise les descendants de `html` : le `body` et les trois `p`. `html` n'a pas de fond, donc celui du `body` part au canevas, qui devient `#bce48c` sous les ombres. Le `body` fait lui-même 236 × 30 en (82, 80) : `margin:0 -48 25` l'élargit de 96. On ne le voit pas, mais ses enfants en tirent leur largeur.

### 4. Trois paragraphes effacent le cadre

Chaque `p` est vide : c'est `height:30` qui lui donne une boîte. Sans lui, 6 848 pixels sont faux. La marge est la même que celle du `body` : le `p` fait 236 + 96 = 332 de large, en x = 34, plus large que le cadre (x de 90 à 310). Les 25 de marge basse les placent à 55 d'écart : y = 80, 135 et 190.

Ils sont peints après les ombres, avec la même couleur que le canevas : chacun efface une bande du cadre, y de 80 à 110, de 135 à 165 et de 190 à 220. Il reste la barre du haut (y de 40 à 80), la barre du bas (de 220 à 260) et, entre les bandes, quatre blocs de 20 × 25 sur les côtés. Avec seulement deux `p`, la troisième bande reste et 2 288 pixels sont faux.

## Notes de golf

- `#0007` fait 5 caractères, le vert foncé `#3A501E` en fait 7. Le vert foncé vient du vert clair. J'ai essayé la couleur pleine : 122 caractères.
- `5ch` et `5vw` sont plus courts que `40px` et `20px` : avec `40px`, on passe à 121 caractères.
- Un seul `background` sert le canevas (par le `body`) et les trois gommes.
- Une seule `margin` sert le `body` et les `p`. Dans `0-48 25`, le signe moins sépare `0` et `-48` : pas besoin d'espace.
- `<p><p><p>` fait 9 caractères : l'espacement vient de la marge, pas d'un contenu.
- Le code s'arrête dans la dernière déclaration : ni accolades fermantes, ni `</style>`.

Le code officiel donne la même image dans mon Chrome local : aucun pixel faux par rapport à la cible.
