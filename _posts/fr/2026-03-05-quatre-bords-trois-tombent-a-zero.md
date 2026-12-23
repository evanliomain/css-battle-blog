---
title: "Quatre bords, trois tombent à zéro : un disque et deux demi-anneaux en 117 caractères"
ref: 2026-03-05
permalink: /fr/2026/03/05/quatre-bords-trois-tombent-a-zero/
description: "Comment un dégradé radial perd trois de ses quatre cercles avec une police de taille zéro : la cible CSS Battle du 5 mars 2026."
target: /assets/targets/2026-03-05.png
target_url: https://cssbattle.dev/play/5NCZ6KaLM6LLk4CqO6YI
colors: ["#983c50", "#000", "#fff"]
player: selenit
chars: 117
score: 731.15
match: 100
code: |
  <p>.<style>*{background:radial-gradient(1q,#000 5ch,#fff 0 4.38em,#000 0 95q,#fff 0 15ch,#983C50)fixed;p{font:0/150q'
---

La cible du 5 mars montre un grand disque noir sur du bordeaux. Dans la moitié basse, il y a deux demi-anneaux blancs : un dans le disque, un autour. Dans la moitié haute, il n'y a que le disque. Ilya Streltsyn donne le même dégradé à tous les éléments. Sur le paragraphe qui couvre la moitié haute, la police a une taille de zéro, et trois des quatre cercles du dégradé disparaissent.

Les **Couleurs pédagogiques** distinguent les trois éléments qui peignent le dégradé.

{% include animations/2026-03-05.html lang=page.lang %}

## Le code, aéré

```css
<p>.                         /* un paragraphe d'un seul caractère */
<style>
* {                          /* html, body et p */
  background: radial-gradient(
    1q,                      /* un cercle au rayon minuscule */
    #000 5ch,                /* noir jusqu'à 40px, 0 sur p */
    #fff 0 4.38em,           /* blanc jusqu'à 70,08px, 0 sur p */
    #000 0 95q,              /* noir jusqu'à 89,76px, partout */
    #fff 0 15ch,             /* blanc jusqu'à 120px, 0 sur p */
    #983C50                  /* bordeaux au-delà */
  ) fixed;                   /* centré sur la fenêtre */
  p {
    font: 0/150q '           /* taille 0, ligne de 141,73px */
```

## Comment ça marche

Quand je dis qu'un pixel change, un de ses canaux bouge de plus de 8 niveaux sur 255, par rapport à mon rendu du code officiel.

### 1. Quatre cercles sur html

La balise `<style>` vient après le point, dans le paragraphe. La page a donc trois éléments visibles : html, body et p. `*` leur donne le dégradé à tous.

Sur html, la police est celle par défaut. Dans mon Chrome, elle fait 16px, et `1ch` vaut 8px. Les arrêts sont à ces distances du centre :

- `5ch` = 40px ;
- `4.38em` = 70,08px ;
- `95q` = 89,76px ;
- `15ch` = 120px.

Le `0` devant chaque deuxième valeur veut dire « commence là où la couleur précédente finit ». Tous les bords sont donc nets. Cela donne un disque noir, un anneau blanc, un anneau noir et un deuxième anneau blanc, tous entiers. Le fond de html couvre tout le canevas.

### 2. Un rayon de 1q

La dernière couleur, `#983C50`, n'a pas de position. Elle se place alors à 100 % du rayon du dégradé. Ce rayon est `1q`, soit 0,945px. Un arrêt ne peut pas passer avant le précédent : il est repoussé à 120px, et le dernier bord est net lui aussi.

Le mot-clé `circle` ne fait pas cela. Le rayon va jusqu'au coin le plus éloigné, à 250px. Le blanc fond alors lentement vers le bordeaux entre 120 et 250px, et 84 581 pixels changent.

### 3. body repeint la même image

html a son propre fond, donc celui de body reste dans la boîte de body : de (8 ; 8) à (392 ; 292). Avec `fixed`, un dégradé ne se place pas dans la boîte de son élément, mais sur la fenêtre. Son centre est en (200 ; 150) pour les trois éléments. body peint les mêmes cercles au même endroit. Si je retire son fond, aucun pixel ne change.

### 4. Un point qui ouvre le paragraphe

p couvre la moitié haute, et y cache les anneaux. Il n'a pas de hauteur à lui : elle vient de sa ligne de texte.

- `font:0/150q'` donne une police de taille 0 et une hauteur de ligne de 150q, soit 141,73px.
- Le point sert à créer une ligne. Sans lui, p a une hauteur de 0, et les deux anneaux sont entiers : 15 168 pixels changent.
- Avec une police de taille 0, le point n'a pas de taille. Il ne se voit pas.

La marge par défaut de p est écrite en `em`. Avec une police de taille 0, elle vaut 0. p commence donc à y = 8, tout en haut de body, et finit à 149,73. Dans mon rendu, sa dernière rangée de pixels finit à y = 150, le milieu du canevas.

p va de x = 8 à 392. Le plus grand anneau va de x = 80 à 320, donc p le couvre entièrement dans la moitié haute.

### 5. Trois cercles à zéro

Sur p, `1em` et `1ch` valent 0. Le même dégradé se lit maintenant ainsi :

| | Sur html | Sur p |
| --- | --- | --- |
| `5ch` | 40px | 0 |
| `4.38em` | 70,08px | 0 |
| `95q` | 89,76px | 89,76px |
| `15ch` | 120px | 0 |

- Le premier noir et le premier blanc n'ont plus de place.
- Le deuxième noir va de 0 à 89,76px : c'est un disque plein.
- Le deuxième blanc finit à 0, avant son propre début. Il est repoussé à 89,76px, et ne prend pas de place.
- Le bordeaux commence juste là.

La moitié haute montre un demi-disque noir sur du bordeaux.

### 6. Les deux moitiés se rejoignent

Le disque noir vient de deux éléments : p pour le haut, body pour le bas. Les deux moitiés se rejoignent grâce à `fixed`. Sans lui, le dégradé de p est centré dans p, à y = 78,87. Le disque monte, p le coupe, et 12 154 pixels changent.

## Notes de golf

- `4.38em` doit tomber à 0 sur p. Avec `70px`, le code prend 115 caractères, mais un demi-disque blanc apparaît dans la moitié haute : 7 720 pixels changent.
- C'est pareil pour `15ch`. Avec `120px`, le code prend 118 caractères, et l'anneau extérieur revient en haut : 9 960 pixels changent.
- `95q` doit rester le même sur les deux. Il prend un caractère de moins que `90px`.
- `5ch` pourrait être une longueur fixe, car le noir revient de toute façon sur p. Avec `40px`, la même image prend 118 caractères.
- `1q` prend 4 caractères de moins que `circle`, et donne en plus le dernier bord net. Avec `circle` et `#983C50 0`, la même image prend 123 caractères.
- Le `0` au début de trois couleurs évite de répéter l'arrêt précédent. Avec `#fff 5ch 4.38em,#000 4.38em 95q,#fff 95q 15ch`, la même image prend 126 caractères.
- `font` règle la taille et la hauteur d'un coup. Avec `height:142;font:0'` et sans le point, la même image prend 122 caractères.
- `150q` prend un caractère de moins que `142px`. Avec `9pc`, le code prend 116 caractères, mais p fait 144px de haut : il couvre 2 rangées de plus, et 240 pixels changent.
- `font` a besoin d'une famille, sinon elle est ignorée. L'apostrophe ouvre un nom vide, et la fin du code le ferme. Sans l'apostrophe, 15 175 pixels changent.
- Il ne faut pas d'espace entre `)` et `fixed`. Avec une espace, la même image prend 118 caractères.
- La fin du code ferme tout. Avec `'}}</style>` à la fin, la même image prend 128 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 742 pixels sont à plus de 8 niveaux de la cible. Ils sont tous à moins de 1px d'un des quatre cercles. Mon rendu n'a que trois couleurs, sans pixel mélangé sur les courbes, et la cible en a. Les bords droits à y = 150 sont au même endroit. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
