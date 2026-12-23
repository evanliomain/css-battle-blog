---
title: "Trois ombres et leurs opposées : six barres en 144 caractères"
ref: 2026-03-09
permalink: /fr/2026/03/09/trois-ombres-et-leurs-opposees/
description: "Comment html et body partagent une seule liste de trois ombres, et comment un demi-tour en fait six barres : la cible CSS Battle du 9 mars 2026."
target: /assets/targets/2026-03-09.png
target_url: https://cssbattle.dev/play/ytYvY6ShJQPaExLAxD9N
colors: ["#ebe77e", "#de817e", "#7e6293"]
player: levito
chars: 144
score: 701.39
match: 100
code: |
  <style>*{margin:50 185;border-radius:0 0 1in 1in;box-shadow:-122q 0,79q 0,164q 0;color:DE817E;*{margin:0;scale:-1;color:#539B;background:#EBE77E
---

La cible du 9 mars montre deux groupes de trois barres verticales sur un jaune clair. Les roses sont arrondies en bas, les violettes sont arrondies en haut. Veit Lehmann écrit une seule liste de trois ombres et la donne à html et à body, qui ont la même boîte. Un demi-tour envoie ensuite les ombres de body de l'autre côté. Les deux boîtes restent au milieu, et on n'y voit rien.

Les **Couleurs pédagogiques** distinguent les ombres de html de celles de body.

{% include animations/2026-03-09.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                      /* html et body */
  margin: 50 185;                        /* html : une boîte de 30 × 200px */
  border-radius: 0 0 1in 1in;            /* arrondie en bas */
  box-shadow: -122q 0, 79q 0, 164q 0;    /* trois copies : une à gauche, deux à droite */
  color: DE817E;                         /* rose, pour les ombres de html */
  * {                                    /* body, mais pas html */
    margin: 0;                           /* la même boîte que html */
    scale: -1;                           /* un demi-tour */
    color: #539B;                        /* un violet transparent, pour les ombres de body */
    background: #EBE77E                  /* jaune, pour le canevas */
```

## Comment ça marche

Quand je dis qu'un pixel change, un de ses canaux bouge de plus de 8 niveaux sur 255, par rapport à mon rendu du code officiel.

### 1. Deux fois la même boîte

Les pages de CSS Battle n'ont pas de doctype : elles sont en mode quirks. Dans ce mode, `margin:50 185` marche sans unité, et html remplit la hauteur de la page.

- Largeur : 400 − 2 × 185 = 30px.
- Hauteur : 300 − 2 × 50 = 200px.

La boîte de html va de (185 ; 50) à (215 ; 250). Son centre est celui du canevas, (200 ; 150).

body est dans html. Le `*` imbriqué met ses marges à 0. En mode quirks, body prend aussi la hauteur de html : il a donc exactement la même boîte.

### 2. Un demi-cercle en bas

`border-radius:0 0 1in 1in` part du coin en haut à gauche et tourne dans le sens des aiguilles d'une montre : 0 pour les deux coins du haut, `1in` pour les deux coins du bas. `1in` fait 96px, beaucoup trop pour une boîte de 30px de large. Côte à côte, les deux rayons prennent 192px.

Dans ce cas, le navigateur réduit tous les rayons du même facteur, ici 30/192. Ils passent à 96 × 30 ÷ 192 = 15px, la moitié de la largeur. Le bas de la boîte est un demi-cercle.

### 3. Trois ombres pour html

Une ombre a la forme de sa boîte, coins arrondis compris. Sans flou ni agrandissement, c'est une copie exacte. `1q` est un quart de millimètre, soit 0,945px.

| | En px | Sur html | Sur body, après le demi-tour |
| --- | --- | --- | --- |
| `-122q` | −115,3 | x = 69,7 à 99,7 | x = 300,3 à 330,3 |
| `79q` | 74,6 | x = 259,6 à 289,6 | x = 110,4 à 140,4 |
| `164q` | 155 | x = 340 à 370 | x = 30 à 60 |

Les ombres n'ont pas de couleur dans le code. Dans ce cas, une ombre prend le `color` de son élément. Sur html, c'est le rose `DE817E`.

### 4. Un demi-tour

body reçoit la même liste, avec un autre `color`. Sans le `scale`, ses ombres tomberaient juste sur celles de html : il ne resterait que trois barres, avec un mélange des deux couleurs, `#794791`.

`scale:-1` retourne body de gauche à droite et de haut en bas. C'est un demi-tour autour de son centre. Les ombres tournent avec la boîte :

- Ce qui était à droite passe à gauche, et inversement. `-122q` agit comme `122q`, `79q` comme `-79q`, et `164q` comme `-164q`.
- Le bout rond passe en haut.

Le centre de body est celui du canevas, donc la boîte elle-même ne bouge pas. Les barres violettes tombent à côté des roses, avec environ 40px d'une barre à la suivante dans chaque groupe. Aucune barre n'en touche une autre : l'ordre dans lequel elles sont peintes ne compte donc pas.

### 5. Un violet avec un peu de jaune

`#539B` a quatre chiffres, et le dernier est l'opacité. C'est l'écriture courte de `#553399BB` : un violet à 73,3 %. Le jaune du canevas passe à travers, et le mélange donne `#7d6392`. Le violet de la cible est `#7e6293`, à un niveau près sur chaque canal.

### 6. Rien au milieu

Seul body a un fond. html n'en a pas, donc celui de body va au canevas entier, et body ne le peint plus dans sa propre boîte. La boîte de html est vide aussi. Au milieu, on ne voit que le canevas.

Pour le vérifier, j'ai donné un fond jaune à html et un fond rouge à body. Le canevas est alors jaune, et une barre rouge apparaît au milieu. Elle est arrondie en haut : c'est la boîte de body, après son demi-tour.

## Notes de golf

- `box-shadow:-122q 0,79q 0,164q 0` prend 31 caractères, et n'est écrit qu'une fois pour six barres. Sans le demi-tour, body a besoin de ses propres coins et de ses propres ombres : avec `border-radius:1in 1in 0 0;box-shadow:122q 0,-79q 0,-164q 0` à la place de `scale:-1`, la même image prend 194 caractères.
- C'est parce que les ombres n'ont pas de couleur que la liste peut être partagée. body n'a que `color` à changer.
- `scale:-1` est l'écriture courte d'un demi-tour. Avec `rotate:180deg` ou `rotate:.5turn`, la même image prend 149 caractères. Sans `scale:-1;` (135 caractères), 36 263 pixels changent.
- `margin:0;` est nécessaire. Sans lui (135 caractères), body garde les marges de 185px dans une boîte de 30px. Il fait 0px de large, et ses ombres aussi : les barres violettes disparaissent, et 18 136 pixels changent.
- `1in` est un rayon trop grand, exprès. Avec la valeur exacte, `15px 15px`, la même image prend 146 caractères. Avec un seul `1in` pour les quatre coins (136 caractères), les barres sont rondes aux deux bouts, et 771 pixels changent.
- Les ombres sont en `q` parce que c'est un caractère de moins que `px`. Avec `-115px 0,75px 0,155px 0`, le code prend 147 caractères.
- `#539B` remplace une couleur opaque. Avec `color:7D6392`, la même image prend 145 caractères.
- `#539B` a besoin de son `#`. Sans lui (143 caractères), Chrome lit la couleur comme `#00539b` : les barres violettes sont bleues, et 18 134 pixels changent. `DE817E` a six chiffres, et le mode quirks l'accepte sans le `#`. Avec le `#`, la même image prend 145 caractères.
- `background` a aussi besoin de son `#`. Avec `background:EBE77E` (143 caractères), la déclaration est ignorée et le canevas est blanc. `background-color:EBE77E` marche, mais le code prend alors 149 caractères.
- `*{` à l'intérieur de `*{` vise body sans écrire son nom. Avec `body{`, la même image prend 147 caractères.
- La fin du code ferme tout. Avec `}}</style>`, la même image prend 154 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 1 712 pixels sont à plus de 8 niveaux de la cible. Ils sont tous sur les bords des barres. Certaines ombres ne tombent pas sur des pixels entiers : 69,7 au lieu de 70, par exemple. Avec `-115px 0,75px 0,155px 0`, il en reste 213, tous sur les bouts ronds. Les barres violettes sont aussi à un niveau de la cible sur chaque canal, trop peu pour que cela se voie. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
