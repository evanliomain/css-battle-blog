---
title: "La moitié d'un dégradé dans une variable : trois pilules en 168 caractères"
ref: 2025-09-14
permalink: /fr/2025/09/14/la-moitie-d-un-degrade-dans-une-variable/
description: "Comment un seul dégradé radial, aux couleurs rangées dans une variable, dessine le fond crème, les trois pilules et les neuf disques de la cible CSS Battle du 14 septembre 2025."
target: /assets/targets/2025-09-14.png
target_url: https://cssbattle.dev/play/8Y18ZBfe1ZMUo5dnVEsR
colors: ["#fffbda", "#30383f", "#d96c7b"]
player: pinpal
chars: 168
score: 680.66
match: 100
code: |
  <p><p m><p><style>*{background:radial-gradient(1q,var(--c,#FFFBDA))50%/39%;[m]{--c:#30383F 5vw,#D96C7B}p{--c:#D96C7B 5vw,#30383F;height:84;clip-path:inset(3vw round 9in
---

La cible du 14 septembre montre trois pilules horizontales sur un fond crème, l'une sous l'autre : noire, rose, noire. Chaque pilule porte trois disques de l'autre couleur. PINPAL écrit un seul dégradé radial pour toute la page, avec un trou dedans : ses couleurs viennent d'une variable. Sur les pilules, la variable contient deux couleurs, échangées sur celle du milieu. Sur html et body, elle n'existe pas, et une seule couleur prend sa place : c'est le crème.

Les **Couleurs pédagogiques** montrent ce que `clip-path` coupe, et la **Vue large** montre les carreaux du fond qui dépassent du canevas.

{% include animations/2025-09-14.html lang=page.lang %}

## Le code, aéré

```css
<p><p m><p>                       /* trois p vides, le deuxième est marqué */
<style>
* {                               /* html, body et les trois p */
  background:
    radial-gradient(1q, var(--c, #FFFBDA))  /* crème uni sans --c */
    50% / 39%;                    /* centré, carreaux de 39% de la largeur */
  [m] {                           /* le p du milieu */
    --c: #30383F 5vw, #D96C7B     /* disque noir sur fond rose */
  }
  p {                             /* les trois p */
    --c: #D96C7B 5vw, #30383F;    /* disque rose sur fond noir */
    height: 84;                   /* boîtes de 384 × 84px */
    clip-path: inset(3vw round 9in  /* 12px de moins partout, bouts ronds */
```

## Comment ça marche

### 1. Une variable peut contenir un bout de dégradé

`var()` ne remplace pas forcément une seule valeur. Ici, `--c` contient la fin de la liste écrite dans `radial-gradient()` : une couleur, une longueur, une virgule et une autre couleur. Sur un p, le navigateur lit :

`radial-gradient(1q,#D96C7B 5vw,#30383F)`

html et body n'ont pas de `--c`. Là, `var(--c,#FFFBDA)` donne la valeur écrite après la virgule, et le dégradé devient `radial-gradient(1q,#FFFBDA)`. Mon Chrome accepte un dégradé d'une seule couleur : il est uni. Le fond de html va à tout le canevas, qui devient crème.

Sans cette valeur de repli, le fond calculé de html et de body est `none`. Le canevas reste blanc, et 57 900 pixels changent.

### 2. Un disque net

`1q` est le rayon du dégradé, un quart de millimètre, environ 0,945px. Une seule longueur donne un cercle.

La première couleur s'arrête à `5vw`, 5 % de 400px : 20px. C'est déjà plus loin que le rayon. La deuxième couleur n'a pas de position, elle irait donc au bout du rayon, à `1q`. Un arrêt ne peut pas venir avant le précédent : il est ramené à 20px lui aussi. Les deux couleurs se touchent au même endroit, et le bord est net. Le disque fait 40px de large.

### 3. Le p du milieu échange les couleurs

Le deuxième p correspond à la fois à `[m]` et à `p`, et les deux règles donnent un `--c`. La règle de `p` vient en dernier, mais ce n'est pas elle qui gagne. Un sélecteur d'attribut pèse plus lourd qu'un nom de balise.

Les deux règles sont imbriquées dans `*`. Cela n'ajoute aucun poids, car `*` ne pèse rien. J'ai vérifié avec `:where([m])`, qui ne pèse rien non plus : cette fois `p` gagne, et la pilule du milieu est noire comme les autres.

Le p du milieu garde la hauteur et le `clip-path` de la règle de `p`. Seul `--c` est différent.

### 4. Trois boîtes, une tous les 100px

Les p sont vides, c'est donc `height:84` qui leur donne une hauteur. body a sa marge par défaut de 8px, ce qui laisse 400 − 2 × 8 = 384px de large.

Par défaut, un p a une marge de 16px en haut et en bas. Entre deux p, ces marges fusionnent : il reste 16px, pas 32px. Un p commence donc tous les 84 + 16 = 100px.

| | x | y | taille |
| --- | --- | --- | --- |
| premier p | 8 à 392 | 8 à 92 | 384 × 84px |
| deuxième p | 8 à 392 | 108 à 192 | 384 × 84px |
| troisième p | 8 à 392 | 208 à 292 | 384 × 84px |

Le premier p commence à y = 8, tout en haut de body. La page n'a pas de doctype, elle est donc en mode quirks, et les 16px au-dessus du premier p ne comptent pas. Avec un doctype, il commence à y = 16.

### 5. Trois disques avec un seul carreau

`39%` est la largeur d'un carreau : 39 % de 384 font 149,76px. Le dégradé n'a pas de hauteur à lui, le carreau est donc aussi haut que le p, 84px.

Avec `50%`, un carreau est centré dans le p, à x = 200. Le fond se répète, et les disques voisins sont centrés 149,76px plus loin de chaque côté, à x = 50,24 et x = 349,76.

Les carreaux des bords sont coupés par les limites du p : celui de gauche commencerait à x = -24,64. Leurs disques sont entiers, car ils commencent à x = 30,24.

### 6. clip-path fait les pilules

Les boîtes sont plus grandes que les pilules. `inset(3vw` coupe 3 % de 400px, soit 12px, sur chacun des quatre côtés. Il reste 360 × 60px. Les boîtes gardent leur taille et leur place, et les disques aussi.

`round 9in` arrondit les coins de ce qui reste. 9in font 864px, mais la partie visible ne fait que 60px de haut. Deux coins l'un au-dessus de l'autre doivent se partager ces 60px, le navigateur réduit donc le rayon à 30px. J'ai vérifié : avec `30px` à la place de `9in`, aucun pixel ne change.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| pilules | 20 à 380 | 20 à 80, 120 à 180, 220 à 280 |
| disques | 30 à 70, 180 à 220, 330 à 370 | 30 à 70, 130 à 170, 230 à 270 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite d'écrire le dégradé deux fois. Avec un fond crème sur `*`, un dégradé complet sur `p` et un `background-image` sur `[m]`, la même image prend 199 caractères.
- La valeur de repli est plus courte qu'une déclaration. Avec `--c:#FFFBDA` dans la règle de `*` et un simple `var(--c)`, la même image prend 172 caractères.
- `[m]` gagne où qu'il soit, il peut donc venir en premier. La règle de `p` se retrouve à la fin, là où ni sa parenthèse ni son accolade n'ont besoin d'être fermées. Avec les deux règles dans l'autre sens, la même image prend 169 caractères.
- L'attribut est nécessaire. Avec trois p sans attribut (166 caractères), la pilule du milieu ressemble aux autres, et 20 910 pixels changent.
- `1q` donne un cercle et un bord net. Sans lui (165 caractères), le dégradé est une ellipse qui fond d'une couleur à l'autre, et 56 367 pixels changent. Avec `circle` et un ` 0` après la dernière couleur de chaque liste, la même image prend 176 caractères.
- `39%` prend un caractère de moins que `50vh`, qui fait 150px. Avec `50vh`, les disques des bords bougent de 0,24px, et 732 pixels changent.
- Sans `50%/39%` (161 caractères), il ne reste que le disque du milieu sur chaque pilule, et 8 299 pixels changent.
- `50%` centre les carreaux. Avec `0` (166 caractères), les disques se décalent de 32,64px vers la droite, le dernier est coupé, et 18 762 pixels changent.
- `clip-path` garde les marges par défaut et travaille avec les 384px des p. Avec `height:60;margin:20 12 40;border-radius:9in` et `41.6%` comme largeur de carreau, la même image prend 174 caractères.
- `5vw`, `3vw` et `9in` prennent chacun un caractère de moins que `20px`, `12px` et `30px`. `5vw` est écrit deux fois : avec `20px`, la même image prend 170 caractères. Avec `12px` ou avec `30px`, elle en prend 169.
- Sans ` round 9in` (158 caractères), les pilules sont des rectangles, et 2 724 pixels changent.
- Sans la hauteur (158 caractères), les p font 0px de haut. Le canevas est tout crème, et 62 730 pixels changent.
- La hauteur n'a pas d'unité : le mode quirks la lit en pixels. Avec `px`, la même image prend 170 caractères.
- Pas d'espace après la parenthèse du dégradé. Avec un espace, la même image prend 169 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 179 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 709 pixels diffèrent de la cible. 665 sont sur les bouts ronds des pilules et 1 044 sur les bords des disques, à moins de 1px des cercles idéaux. Les longs bords droits des pilules sont identiques.

La page fait 308px de haut, 8px de plus que le canevas : une barre de défilement peut donc apparaître. Si elle prend 15px de large, comme dans un de mes tests, les p ne font plus que 369px. Cachez-la avant de comparer.

La page ne doit pas avoir de doctype. Avec un doctype, la hauteur sans unité est ignorée, et le canevas est tout crème. Ajouter `px` ne suffit pas : tout descend de 8px, et 24 282 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
