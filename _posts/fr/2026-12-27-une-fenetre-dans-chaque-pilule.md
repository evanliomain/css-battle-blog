---
title: "Une fenêtre dans chaque pilule : un dièse tressé en 153 caractères"
lang: fr
ref: 2026-12-27
permalink: /fr/2026/12/27/une-fenetre-dans-chaque-pilule/
description: "Comment une seule règle border-shape à deux formes, tournée quatre fois d'un quart de tour, tresse les quatre pilules de la cible CSS Battle du 27 décembre 2026."
target: /assets/targets/2026-12-27.png
target_url: https://cssbattle.dev/play/fWV5KsLdlFeVicMOkV4Z
colors: ["#dce8e4", "#5b2a86", "#d4af89"]
player: beo
chars: 153
score: 693.06
match: 100
code: |
  <dl><dt><dl><style>dl{color:D4AF89}&{background:#0532;*{color:5B2A86;height:284;rotate:90deg;border-shape:inset(57%87q 82px round 22q)inset(0 33vw 0 53vw
---

La cible du 27 décembre est un dièse fait de quatre pilules, deux violettes debout et deux beiges couchées. Elles sont tressées : chacune passe au-dessus d'une voisine et sous l'autre, et aucune n'est au-dessus de toutes. Beo les dessine toutes les quatre avec une seule règle. Chaque pilule est percée d'une fenêtre, pile là où celle du dessous doit se voir, et chacune fait un quart de tour de plus que la précédente.

Gardez les **couleurs pédagogiques** pour distinguer les quatre pilules. La **vue large** montre les boîtes quand elles sortent du canevas en tournant.

{% include animations/2026-12-27.html lang=page.lang %}

## Le code, aéré

```css
<dl><dt><dl>              /* trois boîtes, l'une dans l'autre, dans le body */
<style>
dl { color: D4AF89; }     /* les deux dl : beige */
& {
  background: #0532;      /* html : tout le canevas */
  * {                     /* body, dl, dt, dl */
    color: 5B2A86;        /* violet, sauf pour un dl */
    height: 284;          /* la hauteur que le body a déjà */
    rotate: 90deg;        /* s'ajoute d'une boîte à la suivante */
    border-shape:
      inset(57% 87Q 82px round 22Q)   /* la pilule */
      inset(0 33vw 0 53vw)            /* moins la fenêtre */
```

## Comment ça marche

### 1. Quatre boîtes au même endroit

Il n'y a pas de doctype, la page est donc en mode quirks. Le `body` remplit le canevas moins ses marges par défaut de 8px : 384 × 284, en (8, 8). Le `dl`, le `dt` et l'autre `dl` sont emboîtés dedans. Ils sont vides : seuls, ils feraient 0 de haut. `height:284` leur donne la hauteur du `body`.

Un `dl` a normalement une marge haute de 16px. En mode quirks, le navigateur l'ignore pour le premier élément du `body`. Le `dl` intérieur n'en a pas, parce qu'il est dans une autre liste. Les quatre boîtes coïncident donc exactement, et elles ont le même centre : (200, 150), celui du canevas.

### 2. Une pilule

Le premier `inset()` donne la distance entre chaque côté de la forme et le côté de la boîte :

| Côté | Valeur | En px |
| --- | --- | --- |
| haut | `57%` de 284 | 161,9 |
| droite et gauche | `87q` | 82,2 |
| bas | `82px` | 82 |

La pilule fait 219,6 × 40,1, de (90,2 ; 169,9) à (309,8 ; 210). `22q` vaut 20,8px, un peu plus que la moitié de sa hauteur : les bouts sont donc de vrais demi-cercles.

### 3. Une fenêtre

Le second `inset()` garde toute la hauteur de la boîte et la rogne sur les côtés : `53vw` vaut 212px à gauche, `33vw` vaut 132px à droite. Il reste une colonne de 40px de large, de x = 220 à x = 260.

Quand `border-shape` reçoit deux formes, le navigateur peint la zone entre les deux : la première moins la seconde. La pilule est donc peinte avec un trou là où la colonne la croise. Aucune bordure n'est déclarée. La peinture prend la couleur de bordure, qui est par défaut celle du texte : c'est pour ça que le code ne règle que `color`.

### 4. Quatre quarts de tour

Une rotation fait aussi tourner tout ce que la boîte contient. Chaque élément ajoute ses propres 90° :

| Élément | Rotation totale | Sa pilule | Sa fenêtre montre |
| --- | --- | --- | --- |
| `body` | 90° | violette, à gauche | le fond |
| premier `dl` | 180° | beige, en haut | le `body` |
| `dt` | 270° | violette, à droite | le premier `dl` |
| second `dl` | 360° | beige, en bas | le `dt` |

La colonne est aussi loin à droite du centre que la pilule l'est en dessous, de 20 à 60px. C'est pour ça qu'à chaque quart de tour, la fenêtre tombe pile sur la pilule de la boîte précédente.

### 5. Fermer la ronde

Un enfant est peint au-dessus de son parent. Sans fenêtres, chaque pilule recouvrirait simplement la précédente. Je les ai retirées pour voir : trois croisements sur quatre sont faux. Les fenêtres des deux `dl` et du `dt` corrigent ces trois-là.

Le `body` a une fenêtre lui aussi, puisqu'il suit la même règle. Elle n'a rien d'autre à montrer que le fond. Mais la dernière pilule, celle du second `dl`, passe juste dessus et la bouche. C'est le quatrième croisement.

## Notes de golf

- `dl`, `dt`, `dl` : les balises alternent, donc `dl{color:…}` suffit à colorer une pilule sur deux.
- `dl` est plus spécifique que `*` : sa règle gagne même si elle est écrite avant. La longue règle peut donc venir en dernier et rester ouverte : ni `)`, ni `}}`, ni `</style>`.
- `D4AF89` et `5B2A86` se passent de leur `#` : le mode quirks l'accepte dans `color`.
- `#0532` est un vert opaque à 13 % sur la page blanche. Il donne `#dde8e4`, à un cran de rouge de la cible, et fait 2 caractères de moins que `#DCE8E4`.
- `57%87q` et `)inset(` n'ont pas besoin d'espace.
- `87q` fait un caractère de moins que `82px`, pour une pilule plus courte de 0,2px à chaque bout.

## Si vous l'essayez chez vous

`border-shape` est une propriété récente. J'ai tout vérifié dans Chrome 159. Les bords des pilules sont à 0,2px au plus de la cible, donc quelques-uns y sont légèrement fondus. Le site lui donne 100 %.
