---
title: "html et deux liens, une règle : deux arches sous une barre en 117 caractères"
ref: 2026-03-03
permalink: /fr/2026/03/03/html-et-deux-liens-une-regle/
description: "Comment html et deux liens vides partagent la même bordure et le même padding : la cible CSS Battle du 3 mars 2026."
target: /assets/targets/2026-03-03.png
target_url: https://cssbattle.dev/play/cn7qH7suFmWNn5sBgqmt
colors: ["#3c8b98", "#f4da64"]
player: eguiluz
chars: 117
score: 731.15
match: 100
code: |
  <a><a><style>&,a{background:#3c8b98;border:5ch solid#f4da64;margin:0-670;border-radius:29%;padding:180;*{margin:60 70
---

La cible du 3 mars montre une barre jaune en haut d'un canevas bleu-vert. En dessous, il y a deux arches jaunes, coupées par les bords gauche et droit. David Eguiluz dessine tout avec une seule règle, partagée par html et deux liens vides. La bordure du haut de html est la barre, et la bordure de chaque lien est une arche.

La **Vue large** montre les boîtes entières : la plus grande partie est hors du canevas. Les **Couleurs pédagogiques** distinguent les trois bordures.

{% include animations/2026-03-03.html lang=page.lang %}

## Le code, aéré

```css
<a><a>                        /* deux liens vides, côte à côte */
<style>
&, a {                        /* html et les liens */
  background: #3c8b98;        /* bleu-vert */
  border: 5ch solid #f4da64;  /* 40px, jaune */
  margin: 0 -670;             /* html seulement : 1740px de large */
  border-radius: 29%;         /* coins arrondis, hors canevas pour html */
  padding: 180;               /* descend body, agrandit les liens */
  * {                         /* body et les liens */
    margin: 60 70;
```

## Comment ça marche

Quand je dis qu'un pixel change, un de ses canaux bouge de plus de 8 niveaux sur 255, par rapport à mon rendu du code officiel.

### 1. Deux liens, pas l'un dans l'autre

Un lien ne peut pas contenir un autre lien. Le deuxième `<a>` ferme donc le premier, et les deux liens sont frères dans body. Le premier est vide. Le deuxième ne contient que le `<style>`, qui n'est pas affiché. À l'écran, les deux liens sont donc vides.

### 2. Une barre qui est la bordure de html

`&`, hors de toute autre règle, est la racine de la page : html. Ses marges de -670px à gauche et à droite poussent ses côtés hors du canevas. Il va de x = -670 à 1070, donc il fait 1740px de large.

`5ch`, c'est cinq fois la largeur d'un `0`. Dans mon Chrome, un `0` fait 8px de large avec la police par défaut, donc la bordure fait 40px. Seul son côté haut traverse le canevas, de y = 0 à 40. Avec une bordure rouge sur html, 16 000 pixels changent : 400 × 40.

html a aussi des coins arrondis. Mais 29 % de 1740 font 504,6px : les courbes s'arrêtent à x = -165,4 à gauche, et commencent à x = 565,4 à droite. Sur le canevas, la barre est droite.

Le fond de html devient aussi le fond de tout le canevas.

### 3. Une marge pour body, une autre pour les liens

Deux règles visent les liens : `&,a`, avec `margin:0-670`, et le `*` imbriqué, avec `margin:60 70`. C'est la règle imbriquée qui gagne. Elle prend le poids du sélecteur le plus lourd de la liste parente, ici `a`. `*` pèse donc autant que `a`, et il vient après.

Je l'ai vérifié en sortant la règle, sous la forme `}& *{margin:60 70`. Là, `&` ne pèse rien. Les liens gardent leurs -670px, les deux arches quittent le canevas, et 22 903 pixels changent.

body reçoit aussi `60 70`. Pas html : `*` ne vise que ce qui est dans html.

### 4. Le padding descend, puis remonte

Les liens sont en ligne (inline). body les pose sur une ligne de texte, haute de 18px dans mon Chrome.

- html prend 40px de bordure et 180px de padding, puis body a une marge de 60px. La ligne commence à y = 40 + 180 + 60 = 280.
- Le padding et la bordure d'une boîte en ligne ne déplacent pas la ligne. Ils en débordent, en haut et en bas. Chaque lien remonte donc de 180 + 40 = 220px, et commence à y = 60.

Les deux 220px s'annulent. Il reste la marge de 60px de body. La marge verticale des liens ne fait rien, car un lien est en ligne : avec `margin:0 70` sur eux, aucun pixel ne change.

### 5. Deux boîtes de 440 × 458px

Un lien vide n'a pas de largeur propre. Son padding et sa bordure font 2 × (180 + 40) = 440px. La hauteur est de 18 + 440 = 458px.

| Boîte | Gauche | Droite | Haut | Bas |
| --- | --- | --- | --- | --- |
| html | -670 | 1070 | 0 | 578 |
| body | -380 | 780 | 280 | 298 |
| premier lien | -310 | 130 | 60 | 518 |
| deuxième lien | 270 | 710 | 60 | 518 |

Entre les deux liens, il y a 70 + 70 = 140px. Avec leurs marges, ils prennent 2 × 580 = 1160px, exactement la largeur de body. La paire est donc centrée sur le canevas.

### 6. Des arches coupées par le canevas

Un rayon de 29 % se calcule sur chaque côté de la boîte : 127,6px en largeur et 132,82px en hauteur. À l'intérieur de la bordure, c'est 40px de moins : 87,6 × 92,82px. Chaque courbe finit à y = 192,82, puis les côtés descendent tout droit.

Le canevas ne montre que la partie droite du premier lien, et la partie gauche du deuxième. Les bas sont à y = 518, bien plus loin que le bord.

Les liens ont le même fond bleu-vert que html, donc l'intérieur des arches ressemble au reste du canevas. Aucune boîte ne couvre la bordure d'une autre : les liens restent à l'intérieur de la bordure de html.

## Notes de golf

- `&,a` écrit la bordure et le padding une seule fois pour trois boîtes. Avec `a` dans une règle à part, même sans fond, la même image prend 153 caractères.
- `<a><a>` n'a pas besoin de balise fermante. Avec `<b></b><b>` et `&,b`, la même image prend 121 caractères. `<p><p>` est aussi court que `<a><a>`, mais un paragraphe est un bloc, et 27 703 pixels changent.
- Le `*` imbriqué règle ensemble la marge de body et celle des liens. Dans une règle à l'extérieur, `}body,a{margin:60 70`, la même image prend 122 caractères.
- `5ch` prend un caractère de moins que `40px`. Avec `40px`, la même image prend 118 caractères.
- `0-670` n'a pas besoin d'espace : le signe moins commence un nouveau nombre. `solid#f4da64` non plus. Avec les deux espaces, la même image prend 119 caractères.
- `29%` est une façon courte de s'approcher des courbes. Avec `28%` ou `30%`, mon rendu est plus loin de la cible : 1 129 et 1 600 pixels différents, au lieu de 731.
- Les marges et le padding sans unité sont en pixels en mode quirks, et le code n'a pas de doctype.
- `&` prend 3 caractères de moins que `html`. `*` à la place de `&,a` économise 2 caractères, mais body reçoit alors aussi une bordure et un padding, et 27 725 pixels changent.
- La fin du code ferme tout. Avec `}}</style>` à la fin, la même image prend 127 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 731 pixels sont différents de la cible. Ils sont tous sur les bords des courbes, entre y = 60 et y = 192. La barre et les parties verticales des arches sont identiques. Dans la cible, les courbes sont plus proches d'arcs de cercle, avec des rayons de 130 et 90px. Celles du code sont un peu plus hautes que larges. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
