---
title: "La première barre blanche est la page nue : trois barres sur un peigne en 149 caractères"
ref: 2026-03-04
permalink: /fr/2026/03/04/la-premiere-barre-blanche-est-la-page-nue/
description: "Comment une boîte vide à quatre ombres laisse un trou pour la page blanche : la cible CSS Battle du 4 mars 2026."
target: /assets/targets/2026-03-04.png
target_url: https://cssbattle.dev/play/zrWt9PSSLFopm2DPxoxD
colors: ["#3c8b98", "#bfffae", "#fff"]
player: saschaadams
chars: 149
score: 696.67
match: 100
code: |
  <StYle>&{color:#BFFFAE;margin:40 235 45%115;box-shadow:64q 5lh,30vw 0#fff,64q 0,0 0 0 9in#3C8B98;*{border:53q solid;border-top:0;margin:90-180-140-60
---

La cible du 4 mars montre trois barres verticales sur du bleu-vert : blanche, vert clair, blanche. En dessous, il y a un peigne vert clair à trois dents. Sascha Adams part d'une petite boîte vide, et lui donne quatre ombres. L'une d'elles couvre tout le canevas, sauf la boîte. La page blanche se voit à travers, et c'est la première barre.

Les **Couleurs pédagogiques** distinguent les ombres, les bordures et la page nue.

{% include animations/2026-03-04.html lang=page.lang %}

## Le code, aéré

```css
<StYle>
& {                          /* html */
  color: #BFFFAE;            /* vert clair, pour ombres et bordures */
  margin: 40 235 45% 115;    /* une boîte de 50 × 80px, sans fond */
  box-shadow:
    64q 5lh,                 /* la dent du milieu, vert clair */
    30vw 0 #fff,             /* la barre de droite, blanche */
    64q 0,                   /* la barre du milieu, vert clair */
    0 0 0 9in #3C8B98;       /* le fond bleu-vert */
  * {                        /* body */
    border: 53q solid;       /* 50px, vert clair */
    border-top: 0;           /* il reste les côtés et le bas */
    margin: 90 -180 -140 -60; /* une boîte de 290 × 130px, sous les barres */
```

La balise s'écrit `<StYle>` : majuscules et minuscules ne changent rien dans un nom de balise.

## Comment ça marche

Quand je dis qu'un pixel change, un de ses canaux bouge de plus de 8 niveaux sur 255, par rapport à mon rendu du code officiel.

### 1. Une petite boîte sur une page blanche

`&`, hors de toute autre règle, est la racine de la page : html. Il ne reçoit que des marges, pas de taille.

- Largeur : 400 - 115 - 235 = 50px.
- Une marge en `%` se calcule sur la largeur, même en bas. `45%` vaut donc 45 % de 400, soit 180px.
- Le code n'a pas de doctype. La page est donc en mode quirks, et html remplit la hauteur de la fenêtre. Hauteur : 300 - 40 - 180 = 80px.

La boîte va de (115 ; 40) à (165 ; 120). C'est exactement la place de la première barre blanche. Mais html n'a pas de fond, et body non plus. Dans la boîte, il n'y a que la page, qui est blanche.

### 2. Le fond est une ombre

La dernière ombre, `0 0 0 9in#3C8B98`, ne bouge pas et n'a pas de flou. Elle grandit de 9in, soit 864px, de chaque côté. Le bord du canevas le plus éloigné est à 235px de la boîte, donc l'ombre couvre tout.

Tout, sauf la boîte. Une ombre n'est jamais peinte sous sa propre boîte, même transparente. Il reste donc un trou de 50 × 80px dans le bleu-vert, et la page blanche se voit à travers.

Je l'ai vérifié avec `background:red` sur html : 4 000 pixels deviennent rouges, tous dans la boîte. 50 × 80 font 4 000.

### 3. Trois copies de la boîte

Les trois autres ombres ne grandissent pas. Chacune est une copie de la boîte, décalée :

| Ombre | Décalage | Va de | À | Couleur |
| --- | --- | --- | --- | --- |
| `64q 0` | 60,47px à droite | (175,47 ; 40) | (225,47 ; 120) | vert clair |
| `30vw 0#fff` | 120px à droite | (235 ; 40) | (285 ; 120) | blanc |
| `64q 5lh` | 60,47px à droite, 90px en bas | (175,47 ; 130) | (225,47 ; 210) | vert clair |

Deux d'entre elles n'ont pas de couleur. Une ombre sans couleur prend celle de `color`, ici `#BFFFAE`.

`lh` est la hauteur de ligne. Dans mon Chrome, elle fait 18px avec la police par défaut, donc `5lh` vaut 90px.

La première ombre de la liste est au-dessus, la dernière tout en dessous. L'ombre géante doit donc venir en dernier. Si elle vient en premier, elle cache les trois autres, et 12 160 pixels changent.

### 4. body déborde de html

body est dans html, donc il part de la boîte de 50 × 80px. Ses marges sont de 90 en haut, -180 à droite, -140 en bas et -60 à gauche. Une marge négative pousse le bord dehors :

- largeur : 50 + 180 + 60 = 290px ;
- hauteur : 80 - 90 + 140 = 130px, car en mode quirks body remplit la hauteur de html.

body va de (55 ; 130) à (345 ; 260). C'est le contour du peigne.

### 5. Deux dents et une base

`border:53q solid` donne 50,08px. Chrome arrondit une bordure au pixel entier inférieur, donc elle fait 50px. Elle n'a pas de couleur non plus : elle prend `color`, que body hérite de html.

`border-top:0` retire le haut. Il reste :

- le côté gauche, de x = 55 à 105 : la première dent ;
- le côté droit, de x = 295 à 345 : la dernière dent ;
- le bas, de y = 210 à 260 : la base.

La dent du milieu est l'ombre `64q 5lh`. Elle finit à y = 210, juste là où la base commence. body est peint au-dessus des ombres de html, mais il n'a pas de fond : la dent reste visible entre ses côtés.

## Notes de golf

- La première barre blanche ne coûte ni couleur ni ombre. Avec `background:#fff` sur html, la même image prend 165 caractères.
- `color` est écrite une seule fois, pour deux ombres et la bordure. Avec `#BFFFAE` aux trois endroits à la place, la même image prend 156 caractères.
- `64q` prend un caractère de moins que `60px`, et il y est deux fois. Avec `60px`, le code prend 151 caractères.
- `5lh`, `30vw` et `53q` économisent chacun un caractère. Avec `90px`, `120px` ou `50px` à la place, la même image prend 150 caractères.
- `9in` est une façon courte d'écrire une grande longueur. L'ombre doit grandir d'au moins 235px pour atteindre le bord droit du canevas. Avec `235px`, la même image prend 151 caractères.
- `45%115` n'a pas besoin d'espace après le `%`. Avec `180 115`, la même image prend 150 caractères.
- `90-180-140-60` n'a pas besoin d'espaces non plus : chaque signe moins commence un nouveau nombre. Avec des espaces, la même image prend 152 caractères.
- Les marges sans unité sont en pixels en mode quirks.
- `border-top:0` évite de lister les côtés. Avec `border:solid;border-width:0 53q 53q`, la même image prend 155 caractères.
- `&` prend 3 caractères de moins que `html`. `*` est aussi court que `&`, mais body reçoit alors aussi les quatre ombres, et 30 630 pixels changent.
- La fin du code ferme tout. Avec `}}</style>` à la fin, la même image prend 159 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 320 pixels sont différents de la cible. Ils sont tous dans deux colonnes, x = 175 et x = 225, sur les bords des deux ombres vert clair. `64q` vaut 60,47px, donc ces bords tombent entre deux pixels. Dans la cible, ils sont à 175 et 225. Avec `60px` aux deux endroits, mon rendu est identique à la cible. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
