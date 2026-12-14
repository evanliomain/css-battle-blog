---
title: "Deux tranches étirées : un œil en 129 caractères"
lang: fr
ref: 2026-12-13
permalink: /fr/2026/12/13/deux-tranches-etirees/
description: "Comment une seule boîte html, un fond en forme de cible et un border-image qui ne garde que deux tranches étirées d'une feuille percée dessinent la cible CSS Battle du 13 décembre 2026 : un œil bleu marine avec un anneau crème et une pupille orange."
target: /assets/targets/2026-12-13.png
target_url: https://cssbattle.dev/play/X8oBXZqgoPqTVqIxWxIJ
colors: ["#faf3e3", "#e76f51", "#da32", "#1e3a5f"]
player: selenit
chars: 129
score: 716.98
match: 100
code: |
  <style>&{border-image:radial-gradient(9q,#0000.95in,#FAF3E3)83/50%0;background:radial-gradient(1q,#E76F51 5vw,#DA32 0 5ch,#1E3A5F
---

La cible du 13 décembre est un œil bleu marine sur fond crème, pointu aux deux bouts, avec au milieu un anneau crème et une pupille orange. Ilya Streltsyn la dessine avec `html` seul et deux dégradés. Le fond est une cible : orange, crème, puis bleu marine partout. Le `border-image` la recouvre d'une feuille crème percée d'un trou rond, mais il n'en garde que les tranches du haut et du bas, et il les étire. Les deux calottes du trou deviennent les deux arcs de l'œil.

Activez les **Couleurs pédagogiques** pour voir l'image du border-image et ses tranches.

{% include animations/2026-12-13.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                                  /* la racine : html, 400 × 300 */
  border-image:
    radial-gradient(9q,              /* un cercle */
      #0000 .95in,                   /* transparent jusqu'à 91,2px */
      #FAF3E3)                       /* crème au-delà : une feuille percée */
    83                               /* découpe à 83px de chaque bord */
    / 50% 0;                         /* haut et bas de 150, côtés à 0 */
  background:
    radial-gradient(1q,              /* un cercle */
      #E76F51 5vw,                   /* orange jusqu'à 20px */
      #DA32 0 5ch,                   /* moutarde à 13 % jusqu'à 40px : crème sur blanc */
      #1E3A5F                        /* bleu marine au-delà */
```

## Comment ça marche

### 1. Une seule boîte, la racine

La page n'a pas de doctype : elle est en mode quirks. Au premier niveau d'une feuille de style, `&` désigne la racine : `html`. En mode quirks, `html` remplit la fenêtre : j'ai mesuré une boîte de 400 × 300 en (0, 0). Le `body` est dedans, mais aucune règle ne le touche : il ne dessine rien.

Le fond de la racine est peint sur tout le canevas. Le `border-image` est peint dans la boîte de `html`, par-dessus ce fond. Ici, la boîte couvre aussi tout le canevas.

### 2. Le fond : une cible aux bords nets

`radial-gradient(1q, …)` est centré sur la boîte, en (200, 150). Ses arrêts :

- `#E76F51 5vw` : orange jusqu'à 5vw. 1vw vaut 1 % des 400px de large, 4px : la pupille a un rayon de 20.
- `#DA32 0 5ch` : un arrêt à deux positions. Il commence à 0, ramené à l'arrêt précédent, 20, et finit à 5ch. 1ch est la largeur d'un « 0 » dans la police, ici Times 16px : 8px, mesuré. L'anneau va de 20 à 40.
- `#1E3A5F` : bleu marine au-delà.

Pourquoi `1q` ? Sans taille, un dégradé radial est une ellipse qui va jusqu'au coin le plus loin. Je l'ai essayé sans `1q` : l'orange devient une ellipse de 20 × 15, et il n'y a plus de bleu marine franc, car la dernière couleur n'arrive qu'aux coins, en fondu.

Une seule longueur fait du dégradé un cercle de ce rayon, et `1q` (0,945px) est la plus courte. Le rayon lui-même ne compte pas. La dernière couleur n'a pas de position : elle irait à 100 % du rayon, 0,945px. Un arrêt ne peut jamais passer avant le précédent, donc elle remonte à 40px. Le bord entre l'anneau crème et le bleu marine est net.

### 3. #DA32 : du crème grâce au canevas blanc

`#DA32` est la forme à 4 chiffres de `#dda33322` : un moutarde avec une opacité de 0x22 = 34/255, environ 13 %.

Sous le fond de la racine, le canevas est blanc. 13 % de moutarde sur du blanc donne 250,5, 242,7 et 227,8. Mon Chrome peint (251, 244, 228) sur l'anneau, à 1 près du crème de la cible, `#faf3e3` = (250, 243, 227), sur chaque canal. Ça fait 5 caractères au lieu de 7.

### 4. L'image du border-image : une feuille percée

La source du `border-image` est un autre dégradé radial. Un dégradé n'a pas de taille propre : il prend celle de la boîte, 400 × 300.

`9q` en fait encore un cercle, et là encore son rayon ne compte pas. `#0000` (transparent) va jusqu'à `.95in`. 1in vaut 96px, donc 0,95in = 91,2px. `#FAF3E3` n'a pas de position : il remonte à 91,2px, avec un bord net.

L'image est donc une feuille crème percée d'un trou rond de rayon 91,2, centré en (200, 150). Peinte en entier sur la boîte (vérifié avec `fill 0/0`), le trou va de y 59 à y 240.

### 5. La découpe 83 garde deux tranches

`83` est la découpe : des lignes à 83px de chaque bord de l'image la coupent en 9 morceaux. La colonne du milieu va de x 83 à 317 (234 de large) ; la ligne du haut de y 0 à 83, celle du bas de y 217 à 300.

`html` n'a pas de bordure : la taille des zones de bordure vient des largeurs après la barre, `50%0`. C'est 50 % en haut et en bas, 0 à gauche et à droite. Sans ces largeurs, le border-image ne peint rien.

- À gauche et à droite, 0 : les coins et les deux côtés ont une largeur nulle, ils ne sont pas peints.
- Il n'y a pas de `fill` : le morceau du milieu n'est pas peint non plus.

Il reste les tranches du milieu en haut et en bas, de 234 × 83 chacune. Le trou entre dans les deux : son haut est en y 58,8, son bas en y 241,2. Chaque tranche porte une calotte du trou, haute de 24,2.

### 6. Les largeurs 50% 0 les étirent

Un pourcentage dans `border-image-width` se prend sur la boîte : 50 % de 300 font 150. La bande du haut fait 150 de haut, celle du bas aussi : à elles deux, elles couvrent les 300, et la zone du milieu a une hauteur nulle. Avec 0 sur les côtés, chaque bande couvre les 400 de large.

Chaque tranche est étirée dans sa bande : ×1,71 en largeur (400/234) et ×1,81 en hauteur (150/83). Un cercle étiré devient une ellipse : chaque calotte devient un arc aplati.

- Sur la ligne de découpe, le trou fait 2 × 61,9 de large. Étiré, ça fait 211,6 : les arcs se rejoignent vers x 94 et x 306, sur la ligne y = 150. Ce sont les deux pointes de l'œil.
- Le haut du trou, 24,2 au-dessus de la découpe, arrive 43,7 au-dessus du milieu : y 106,3. Le bas arrive en y 193,7.

Mon rendu correspond : bleu marine de x 95 à 304 sur la ligne du milieu, de y 106 à 193 sur la colonne du milieu.

Dans l'amande, le border-image est transparent : on voit le fond, bleu marine, avec l'anneau et la pupille au milieu. Partout ailleurs, le crème du border-image le cache.

`test.sh` trouve 0 pixel faux sur les aplats, et 468 sur les courbes, à cause de l'anticrénelage.

## Notes de golf

- Un seul élément : `&` atteint `html` en un caractère, et en mode quirks il fait déjà 400 × 300. Ni taille, ni marge.
- L'œil n'est pas dessiné : c'est le trou laissé par un border-image qui couvre tout le reste.
- `9q` et `1q` font des deux dégradés des cercles en 2 caractères. Leur rayon n'a pas d'importance : la dernière couleur, écrite sans position, est ramenée à l'arrêt précédent et donne un bord net.
- `#DA32` (5 caractères) remplace `#faf3e3` (7) sur l'anneau : une couleur translucide sur le canevas blanc.
- `#DA32 0 5ch` : un arrêt à deux positions, où `0` est le début le plus court, ramené à 20px.
- `5vw`, `5ch` et `.95in` font 20, 40 et 91,2 pixels en 3 ou 5 caractères.
- Pas d'espace inutile : `#0000.95in`, `83/50%0`. La règle et le dégradé ne sont pas fermés.
