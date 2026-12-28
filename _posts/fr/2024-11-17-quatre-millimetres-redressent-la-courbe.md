---
title: "Quatre millimètres redressent la courbe : deux anneaux sur un cadre carré en 168 caractères"
ref: 2024-11-17
permalink: /fr/2024/11/17/quatre-millimetres-redressent-la-courbe/
description: "Comment une petite ombre, décalée d'exactement ce qu'elle perd en taille, donne des bords droits aux deux anneaux de la cible CSS Battle du 17 novembre 2024."
target: /assets/targets/2024-11-17.png
target_url: https://cssbattle.dev/play/eLaJNqP1BRy0ojijMpqj
colors: ["#d96c7e", "#ffffff"]
player: jrojko
chars: 168
score: 680.66
match: 100
code: |
  <p><style>*{margin:105 155;border:solid 32q#fff;background:#D96C7E;*{margin:-100;height:40;width:40;border-radius:50%;box-shadow:4mm 4mm 0-4mm#fff;*{margin:100;scale:-1
---

La cible du 17 novembre montre une figure blanche sur un fond rose : un cadre carré au centre, un anneau en haut à gauche et un autre en bas à droite. Les anneaux ne font pas que toucher le cadre. Près de lui, leur bord rond devient droit. Juraj Rojko dessine le cadre avec html, et les anneaux avec body et p. Chaque anneau a une ombre, un disque plus petit, décalé de quatre millimètres. Elle remplit le petit creux entre la courbe et le cadre.

Les **Couleurs pédagogiques** permettent de voir les ombres. Dans l'image finale, elles sont blanches sur du blanc.

{% include animations/2024-11-17.html lang=page.lang %}

## Le code, aéré

```css
<p>                                /* body > p, vide : le second anneau */
<style>
* {                                /* html, body et p */
  margin: 105 155;                 /* html : 90 × 90px */
  border: solid 32q#fff;           /* 30px dans mon Chrome */
  background: #D96C7E;             /* le canevas */
  * {                              /* body et p */
    margin: -100;                  /* body : en haut à gauche */
    height: 40;
    width: 40;                     /* 100 × 100px avec la bordure */
    border-radius: 50%;            /* des anneaux */
    box-shadow: 4mm 4mm 0-4mm#fff; /* un disque plus petit, à droite et en bas */
    * {                            /* p */
      margin: 100;                 /* en bas à droite */
      scale: -1                    /* son ombre passe à gauche et en haut */
```

## Comment ça marche

### 1. Trois boîtes, trois niveaux

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre : html, body et p.

Le premier `*` vise les trois, le deuxième body et p, le troisième seulement p. Toutes les trois ont donc la même bordure et le même fond. body et p partagent aussi leur taille, leur arrondi et leur ombre.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 155 à 245 | 105 à 195 | 90 × 90px |
| body | 85 à 185 | 35 à 135 | 100 × 100px |
| p | 215 à 315 | 165 à 265 | 100 × 100px |

### 2. html est le cadre

Sur les côtés, 400 − 2 × 155 = 90px. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit la hauteur de la fenêtre moins ses marges : 300 − 2 × 105 = 90px.

1q fait un quart de millimètre, `32q` fait donc 30,24px. Mon Chrome dessine une bordure de 30px. Il reste un trou carré de 30px, de (185 ; 135) à (215 ; 165).

### 3. Les anneaux partent des coins du trou

body fait 40 + 2 × 30 = 100px de large et de haut. Sans sa marge, il commencerait au coin en haut à gauche du trou, au point (185 ; 135). Avec -100px, il recule d'exactement sa propre taille. Sa boîte finit là où le trou commence.

p est dans body, et l'intérieur de body commence au point (115 ; 65). Avec une marge de 100px, p commence au point (215 ; 165). C'est le coin en bas à droite du trou.

Les deux boîtes touchent donc le trou par deux coins opposés, et chacune couvre un coin du cadre, de 30 × 30px.

### 4. Ce que l'arrondi laisse de côté

Avec `border-radius:50%`, les deux boîtes deviennent des anneaux. Prenons body. Son bord droit touche x = 185 à y = 85, puis il s'en éloigne en courbe. Quand il arrive en haut du cadre, à y = 105, il est à x = 180,8 : il manque 4,2px.

Sur la cible, ce creux n'existe pas. Le bord droit de l'anneau descend en ligne droite jusqu'au cadre, le long de x = 185. De même, son bord du bas file en ligne droite jusqu'au cadre, le long de y = 135.

### 5. Un disque plus petit dans le même coin

`4mm 4mm 0-4mm` se lit ainsi : 4mm à droite, 4mm en bas, pas de flou, et un étalement de -4mm. 4mm font 15,12px.

- L'étalement retire 15,12px de chaque côté. L'ombre est un disque de 69,8px. Son rayon passe de 50 à 34,9px, elle reste donc ronde.
- Le décalage la déplace de 15,12px à droite et en bas.

À droite et en bas, les deux s'annulent. L'ombre revient à x = 185 et y = 135, les bords de la boîte. Mais elle touche x = 185 à y = 100,1, et non à y = 85. C'est 15px plus près du cadre.

L'anneau suffit au début du bord, l'ombre à la fin. Par le calcul, les deux ensemble ne s'éloignent jamais de plus de 0,7px de la ligne droite. En haut du cadre, l'écart est de 0,3px.

J'ai peint l'ombre de body en rouge : elle se voit sur 332 pixels. 266 d'entre eux sont sur le cadre, déjà blanc. Les 66 autres remplissent les deux creux.

### 6. Un demi-tour pour p

L'anneau de p a besoin de ses bords droits en haut à gauche. Mais p reçoit la même ombre que body, à droite et en bas.

`scale:-1` retourne p sur les deux axes, autour de son centre. Cela revient à un demi-tour. L'anneau garde le même aspect, et l'ombre passe à gauche et en haut, contre le cadre. `scale` est dans la dernière règle, body ne l'a donc pas.

### 7. Sur la cible

| | x | y |
| --- | --- | --- |
| cadre | 155 à 245 | 105 à 195 |
| trou du cadre | 185 à 215 | 135 à 165 |
| anneaux | 85 à 185, 215 à 315 | 35 à 135, 165 à 265 |
| trous des anneaux | 115 à 155, 245 à 285 | 65 à 105, 195 à 235 |

Mon rendu a les mêmes boîtes.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'ombre prend 29 caractères, pour un petit détail. Sans elle (139 caractères), 131 pixels changent : les bords près du cadre sont ronds.
- Un coin carré est plus court à écrire : `border-radius:50%50%0`, sans ombre, prend 143 caractères. Mais la bordure a alors aussi un coin carré à l'intérieur. Le trou de chaque anneau en reçoit un, et 288 pixels changent.
- L'étalement est nécessaire. Avec `4mm 4mm#fff` (162 caractères), l'ombre est aussi grande que l'anneau, elle dépasse, et 2 225 pixels changent.
- `4mm` prend un caractère de moins que `15px`, et il est là trois fois. Avec `15px`, le code prend 171 caractères, et 31 pixels changent, de 9 niveaux sur 255 au plus.
- `3mm` reste trop près de l'anneau : par le calcul, il manque 1px au bord du cadre. `5mm` laisse 1,1px au milieu du bord. Les deux prennent aussi 168 caractères, et changent 72 et 57 pixels.
- `scale:-1` est plus court qu'une seconde ombre. Avec `box-shadow:-4mm -4mm 0-4mm#fff` à sa place, le code prend 190 caractères, et 163 pixels changent, de 2 niveaux au plus. Avec `rotate:180deg`, la même image prend 173 caractères.
- Sans `scale:-1` (159 caractères), l'ombre de p est du mauvais côté, et 503 pixels changent. Placé dans la règle de body (168 caractères aussi), il retourne p deux fois, et p part en haut à gauche, presque hors du canevas : 7 314 pixels changent.
- `32q` prend un caractère de moins que `30px`. Avec `30px`, la même image prend 169 caractères.
- `height:40;width:40` est plus long que `padding:20`. Mais avec le padding (160 caractères), body n'a plus de largeur à lui : les marges négatives l'étirent à 230px, et 31 820 pixels changent.
- Le fond est dans la première règle, pour les trois boîtes. Pour html seulement, avec `&{background:#D96C7E}`, le code prend 170 caractères, et seuls des bords changent : 132 pixels, de 50 niveaux au plus.
- Les nombres n'ont pas d'unité, grâce au mode quirks. Avec `px`, la même image prend 180 caractères.
- Pas d'espace avant un `#`, ni avant le signe moins de `0-4mm`. Avec un seul de ces trois espaces, la même image prend 169 caractères.
- Les règles sont imbriquées. Avec `*{`, `* *{` et `p{` l'une après l'autre, la même image prend 170 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 179 caractères.

## Si vous l'essayez chez vous

Le rose de la cible est `#d96c7b`. Celui du code est `#D96C7E`, à 3 niveaux de bleu, tout le fond diffère donc un peu. Avec `#D96C7B` dans le code, 887 pixels diffèrent de la cible dans mon Chrome (version 159 au moment d'écrire). Ils sont tous sur les courbes, à moins de 1px du bord d'un anneau ou d'une ombre.

Certains sont sur les bords droits près du cadre. De y = 87 à y = 104, ma colonne x = 184 est légèrement rose, de 76 niveaux sur 255 au plus. Sur la cible, elle est toute blanche. C'est le petit écart de la section 5.

La page ne défile pas, et rien ne dépend de la police : avec une police monospace de 60px sur tous les éléments, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, les nombres sans unité sont ignorés, et 60 813 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 60px de haut, le cadre n'a plus de trou, et 2 995 pixels changent. Avec une hauteur de 30px sur html en plus, j'obtiens à nouveau la même image. Le juge de CSS Battle donne 100 % au code officiel.
