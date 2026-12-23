---
title: "Une demi-page, peinte deux fois : quatre demi-disques en 100 caractères"
lang: fr
ref: 2026-12-22
permalink: /fr/2026/12/22/une-demi-page-peinte-deux-fois/
description: "Comment un border-image qui ne peint que la moitié basse de sa boîte, et scale:-1 sur html et le body, dessinent la cible CSS Battle du 22 décembre 2026 : quatre demi-disques ardoise, en haut et en bas d'une ligne."
target: /assets/targets/2026-12-22.png
target_url: https://cssbattle.dev/play/9NDyNWvPuXKy8G4LgbGb
colors: ["#355070", "#c4b365"]
player: evanliomain
chars: 100
score: 754.22
match: 100
code: |
  <style>*{margin:0;scale:-1;border-image:round 50%94/0 0 50%20%radial-gradient(#355070 40pt,#c4b365 0
---

La cible du 22 décembre est une vague sur fond kaki : quatre demi-disques ardoise de rayon 40 le long de la ligne du milieu, deux au-dessus et deux en dessous, en alternance. Je la dessine avec une seule règle et aucune balise ajoutée. Un `border-image` peint la moitié basse de la page : du kaki, avec deux demi-disques. `html` et le `body` le reçoivent tous les deux, et `scale:-1` retourne `html` : sa moitié passe en haut, et celle du `body` reste en bas.

Les **couleurs pédagogiques** montrent quelle moitié vient de quelle boîte : en vraies couleurs, rien ne les sépare.

{% include animations/2026-12-22.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et le body */
  margin: 0;                 /* le body a la même boîte que html */
  scale: -1;                 /* un demi-tour : html une fois, le body deux fois */
  border-image:
    round                    /* un nombre entier de copies */
    50% 94                   /* découpe : la moitié de la hauteur, 94px des côtés */
    / 0 0 50% 20%            /* largeurs : haut 0, droite 0, bas 150, gauche 80 */
    radial-gradient(         /* une ellipse, 4 pour 3 comme la boîte */
      #355070 40pt,          /* ardoise jusqu'à 53,33px en largeur, 40px en hauteur */
      #c4b365 0);            /* kaki juste après */
}
```

## Comment ça marche

### 1. L'image : une ellipse, 4 pour 3

La page n'a pas de doctype : elle tourne en mode quirks. `html` remplit la fenêtre, et le `body` remplit `html` moins ses marges. Avec `margin:0`, je les ai mesurés tous les deux en (0, 0), 400 × 300.

La source du `border-image` est un dégradé. Il n'a pas de taille à lui, il prend donc celle de la boîte, 400 × 300. Sans forme donnée, un dégradé radial centré est une ellipse aux proportions de cette boîte : 4 pour 3.

L'arrêt est une longueur, `40pt`. 1pt vaut 4/3 de px, cela fait donc 53,33px, mesurés en largeur. En hauteur, l'ellipse fait les 3/4 : exactement 40. J'ai peint l'image seule pour vérifier, avec `fill 0/0` : l'ellipse va de x 147 à 253 et de y 110 à 190.

Le `0` après le kaki place son arrêt avant celui de l'ardoise. Un arrêt ne peut pas passer avant le précédent, il remonte donc à 40pt : bord net.

### 2. La découpe : 50% 94

`50%94` est la découpe : 50 % depuis le haut et le bas, 94px depuis la gauche et la droite. Les coupes du haut et du bas se rejoignent en y = 150, en plein centre de l'ellipse. Celles des côtés sont en x = 94 et x = 306.

En bas, le coin gauche fait 94 × 150. L'ellipse commence en x = 146,67 : ce coin est donc tout kaki. La tranche du bas fait 212 × 150, avec une demi-ellipse accrochée à son bord haut.

### 3. Les largeurs : seulement la bande du bas

Il n'y a pas de bordure ici : ce sont les largeurs après la barre qui donnent la taille de chaque zone. `0 0 50%20%` se lit haut, droite, bas, gauche.

- Le haut et la droite valent 0 : rien n'y est peint.
- Le bas fait 50 % de 300 : 150px.
- La gauche fait 20 % de 400 : 80px.

Le côté gauche, au-dessus du coin, reste vide lui aussi : les deux coupes à 50 % ne lui laissent aucune image. Et sans `fill`, le milieu n'est pas peint. La boîte peint donc sa moitié basse, et rien d'autre. J'ai rendu le code sans `scale:-1` : la moitié haute reste blanche.

Le coin gauche prend 80px de la bande. Il reste 320px pour la tranche du bas.

### 4. round : deux demi-disques

Avec `round`, la tranche est répétée un nombre entier de fois, et redimensionnée pour tomber juste. 320 / 212 = 1,51, arrondi à 2 : deux copies de 160.

Chaque copie est resserrée de 212 à 160 en largeur, et garde sa hauteur. La demi-ellipse passe de 53,33 à 53,33 × 160 / 212 = 40,25 en largeur, et reste à 40 en hauteur. C'est un demi-disque de rayon 40, à 0,25px près.

Les copies vont de 80 à 240 et de 240 à 400. Leurs centres sont en x = 160 et x = 320, sur la ligne y = 150 : ce sont les deux demi-disques du bas de la cible.

### 5. scale:-1 : l'autre moitié

`scale:-1` multiplie les deux directions par −1, autour du centre de la boîte : la gauche et la droite s'échangent, le haut et le bas aussi. C'est un demi-tour.

`html` est retourné une fois. Sa bande passe dans la moitié haute, ses demi-disques sont bombés vers le haut, et leurs centres passent de 160 et 320 à 400 − 160 = 240 et 400 − 320 = 80. Ce sont les deux demi-disques du haut.

Le `body` reçoit la même règle, et il est dans `html`. Il est retourné deux fois, et −1 × −1 = 1 : il est à l'endroit, avec sa bande en bas. J'ai retiré le `border-image` d'une boîte, puis de l'autre : `html` seul peint la moitié haute, le `body` seul la moitié basse.

### 6. À quoi sert le coin

Un demi-tour autour du milieu envoie x en 400 − x. Si les demi-disques étaient répartis sur toute la largeur, ceux qu'on retourne tomberaient juste au-dessus des autres.

J'ai essayé une largeur gauche de 0 : les deux copies font 200 de large, avec leurs centres en 100 et 300. Une fois retournées, elles sont en 300 et 100, aux mêmes endroits. L'image montre deux ellipses entières au lieu d'une vague.

Le coin de 80px pousse les copies vers la droite sur le `body`, et vers la gauche sur `html`. Les deux rangées sont alors décalées de 80px, et la vague apparaît.

## Notes de golf

- Le kaki fait partie du dégradé : chaque boîte peint sa moitié avec son fond. Il n'y a pas de `background`.
- `html` et le `body` existent toujours : aucune balise à ajouter.
- `scale:-1` est écrit une fois, et donne deux résultats différents parce que les boîtes sont imbriquées.
- `margin:0` est nécessaire. Sans lui, le `body` garde sa marge de 8px : du blanc apparaît aux bords et les demi-disques du bas se déplacent.
- `40pt` donne 53,33px en 4 caractères : juste ce qu'il faut pour que les demi-disques fassent exactement 40 de haut.
- Dans `border-image`, `round` peut venir en premier. Le dégradé finit le code : la parenthèse et la règle ne sont pas fermées.
