---
title: "Pas d'ombre sous la boîte : un demi-anneau noir et des piliers gris en 180 caractères"
ref: 2025-07-04
permalink: /fr/2025/07/04/pas-d-ombre-sous-la-boite/
description: "Comment trois ombres de html et un dégradé sur body dessinent le demi-anneau noir, les piliers gris et le bloc de la cible CSS Battle du 4 juillet 2025."
target: /assets/targets/2025-07-04.png
target_url: https://cssbattle.dev/play/lj2GGgGMz8AYl16ORzpo
colors: ["#5a9f48", "#d9d9d9", "#000000"]
player: eguiluz
chars: 180
score: 671.94
match: 100
code: |
  <style>&{background:#5a9f48;margin:0 125 125;color:D9D9D9;box-shadow:63q 0,-63q 0,0 50vh 0-5vw;*{margin:20-75;background:radial-gradient(1Q at bottom,#d9d9d9 75px,#000 0 45vh,#0000
---

La cible du 4 juillet montre un épais demi-anneau noir sur un fond vert, avec un demi-disque gris à l'intérieur. Deux piliers gris descendent du haut, passent derrière l'anneau et dépassent de 20px en dessous. Un bloc gris se tient en bas, au milieu. David Eguiluz fait les piliers et le bloc avec trois ombres de html. Un navigateur ne peint jamais une ombre sous sa propre boîte : c'est ce qui garde le milieu vert. Le demi-anneau et le demi-disque sont un seul dégradé, sur body.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres.

{% include animations/2025-07-04.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html */
  background: #5a9f48;          /* va à tout le canevas */
  margin: 0 125 125;            /* html : 150 × 175px, en haut */
  color: D9D9D9;                /* la couleur des ombres, sans # */
  box-shadow:
    63q 0,                      /* pilier de droite */
    -63q 0,                     /* pilier de gauche */
    0 50vh 0-5vw;               /* bloc du bas : 150px plus bas, 20px de moins de chaque côté */
  * {                           /* body */
    margin: 20-75;              /* 300 × 135px, plus large que html */
    background: radial-gradient(
      1Q at bottom,             /* centré sur le bord du bas */
      #d9d9d9 75px,             /* demi-disque gris */
      #000 0 45vh,              /* noir, de 75px à 135px */
      #0000                     /* puis plus rien */
```

## Comment ça marche

### 1. html est une boîte qui n'a rien à montrer

En dehors de toute autre règle, `&` vise html. Les marges laissent 400 − 2 × 125 = 150px de large. La page n'a pas de doctype, elle est donc en mode quirks : html remplit la hauteur de la fenêtre, moins ses marges. Cela donne 300 − 125 = 175px.

Le fond de html va à tout le canevas. La boîte elle-même n'a rien d'autre à peindre, mais elle garde une taille, et des ombres.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 125 à 275 | 0 à 175 | 150 × 175px |
| body | 50 à 350 | 20 à 155 | 300 × 135px |

### 2. Deux ombres font les piliers

Une ombre est une copie de la boîte. `63q` la décale de 63 × 96 ÷ 101,6 = 59,53px, vers la droite pour la première, vers la gauche pour la deuxième.

Chaque copie fait 150px de large, elle tombe donc en grande partie sous html. Le navigateur découpe cette partie, même quand la boîte est transparente. Seuls les 59,53px qui dépassent sont peints : un pilier de chaque côté.

La découpe se voit sous le demi-anneau. Entre y = 155 et y = 175, le milieu est vert, alors que les deux ombres passent par là.

### 3. La troisième ombre fait le bloc

Elle descend de `50vh`, soit 150px. Sa dernière longueur, `-5vw`, la réduit de 20px sur chaque côté. Elle fait donc 150 − 2 × 20 = 110px de large, de x = 145 à x = 255, et elle va de y = 170 à y = 305.

Les 5 premiers pixels sont sous html, ils ne sont donc pas peints. Le bloc se voit à partir de y = 175, et il dépasse en bas du canevas.

### 4. Une couleur pour les trois ombres

Aucune des ombres n'a de couleur, elles prennent donc toutes celle de `color`. `D9D9D9` n'a pas de `#` : le mode quirks l'accepte dans `color`.

### 5. body porte le demi-anneau

`*` à l'intérieur de `&{…}` vise tout ce qui est dans html. Seul body est affiché. `20-75` se lit comme deux valeurs, 20 et -75. Les marges négatives rendent body plus large que html : 150 + 2 × 75 = 300px. Les 20px en haut et en bas le ramènent à 175 − 2 × 20 = 135px de haut.

Le dégradé est centré au milieu du bord du bas, en (200 ; 155). body s'arrête là, on ne voit donc que la moitié haute des cercles :

- gris jusqu'à 75px. Le demi-disque fait 150px de large, exactement comme html ;
- noir de là jusqu'à `45vh`, soit 135px. Le `0` est plus petit que les 75px d'avant, le navigateur le remonte donc à 75px, et le bord est net ;
- `#0000`, transparent, pour le reste. Les piliers réapparaissent.

body est peint par-dessus les ombres de html. Les branches de l'anneau font 60px d'épaisseur, et elles cachent les piliers derrière elles.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| piliers | 65 à 125, 275 à 335 | de 0 à 175, derrière l'anneau |
| anneau, à sa base | 65 à 125, 275 à 335 | 155 |
| anneau, au sommet | 200 | 20 à 80 |
| bloc | 145 à 255 | 175 à 300 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `color` donne un seul gris à trois ombres. Avec `#d9d9d9` écrit dans chaque ombre et plus de `color`, la même image prend 188 caractères. Sans aucune couleur (167 caractères), les ombres sont noires, et 25 276 pixels changent.
- `D9D9D9` marche sans son `#` dans `color`. Avec le `#`, la même image prend 181 caractères.
- `63q` prend un caractère de moins que `60px`, et il est là deux fois. Avec `60px`, le code prend 182 caractères. Les piliers font 0,47px de plus en largeur, et 326 pixels changent.
- `-5vw` prend un caractère de moins que `-20px` : la même image prend 181 caractères. Sans cette dernière longueur (174 caractères), le bloc fait 150px de large, et 5 000 pixels changent.
- La taille `1Q` est minuscule exprès. Le dernier arrêt n'a pas de position, il va donc au bout du dégradé, à 0,945px, et le navigateur le remonte à 135px : l'anneau a un bord net. Sans `1Q` (177 caractères), l'anneau est une ellipse qui s'estompe, et 15 591 pixels changent.
- La dernière couleur doit être transparente. Sans `,#0000` (174 caractères), le noir remplit body jusqu'aux bords, et 11 866 pixels changent. Avec le vert `#5a9f48` (182 caractères), body cache les piliers au-dessus de l'anneau, et 6 726 pixels changent.
- Sans ` at bottom` (170 caractères), le centre remonte au milieu de body, et 18 010 pixels changent.
- `#000 0` évite d'écrire 75px une deuxième fois. Avec `#000 75px`, la même image prend 183 caractères.
- `45vh` prend un caractère de moins que `135px`, et `1Q` un de moins que `1px`. Chacune de ces deux valeurs donne la même image en 181 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Cela évite aussi un espace : `20-75` fait deux valeurs, mais pas `20px-75px`. Avec `px` et cet espace, la même image prend 189 caractères. Avec `px` et sans espace (188 caractères), la marge de body est ignorée, et 16 136 pixels changent.
- `0-5vw` se passe aussi d'espace. Avec un espace à cet endroit et dans `20 -75`, la même image prend 182 caractères.
- Rien n'est fermé à la fin, pas même la parenthèse. Avec `)}}</style>` en plus, la même image prend 191 caractères. La parenthèse est alors obligatoire : avec `}}</style>` seul (190 caractères), le dégradé est perdu, et 28 634 pixels changent.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 650 pixels diffèrent de la cible. 335 d'entre eux sont dans les colonnes x = 65 et x = 334, les bords extérieurs des piliers. À cause des 59,53px, ces colonnes sont un mélange de gris et de vert. Les 315 autres sont sur les courbes, à moins de 0,6px des deux cercles. Avec `60px` à la place de `63q`, les deux colonnes sont justes, et 329 pixels diffèrent encore, tous sur les courbes.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 53 910 pixels changent. Ajouter `px` et le `#` ne suffit pas : html ne fait que 20px de haut, body n'a aucune hauteur, et 51 510 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
