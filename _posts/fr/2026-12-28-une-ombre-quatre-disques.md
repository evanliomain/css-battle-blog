---
title: "Une ombre, quatre disques : un losange de points en 161 caractères"
lang: fr
ref: 2026-12-28
permalink: /fr/2026/12/28/une-ombre-quatre-disques/
description: "Comment quatre boîtes emboîtées, chacune à un quart de tour de la précédente, dessinent douze disques avec trois ombres dans la cible CSS Battle du 28 décembre 2026."
target: /assets/targets/2026-12-28.png
target_url: https://cssbattle.dev/play/pAjVEyTVVVErLlFXUVcL
colors: ["#19262f", "#f2fbcf", "#b5df4d", "#6a9a3b"]
player: evanliomain
chars: 161
score: 686.23
match: 100
code: |
  <dl><p><style>*{offset:ray(0deg);background:#19262f;color:6a9a3b;box-shadow:0 0 0 26q#f2fbcf,53q 0 0 18q#b5df4d,53q 53q 0 9q,25vw 0 0 9q;border-shape:circle(.3vw
---

La cible du 28 décembre est un losange de treize disques : un grand crème au centre, quatre vert clair autour, huit petits vert foncé sur le bord. Je la dessine avec quatre boîtes qui ont le même centre et font chacune un quart de tour de plus. Une ombre écrite une seule fois tombe alors à quatre endroits différents : trois ombres suffisent pour les douze disques autour du centre.

Gardez les **couleurs pédagogiques** pour voir quelle boîte peint quel disque. La **vue large** montre les boîtes quand elles sortent du canevas en tournant.

{% include animations/2026-12-28.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>                     /* deux boîtes vides, dans le body */
<style>
* {                         /* html, body, dl, p */
  offset: ray(0deg);        /* centrée sur son parent, tournée de -90deg */
  background: #19262f;      /* html : tout le canevas */
  color: 6a9a3b;            /* la couleur des deux dernières ombres */
  box-shadow:
    0 0 0 26q #f2fbcf,      /* le centre */
    53q 0 0 18q #b5df4d,    /* 4 disques vert clair */
    53q 53q 0 9q,           /* 4 disques vert foncé, en diagonale */
    25vw 0 0 9q;            /* 4 disques vert foncé, au bout */
  border-shape: circle(.3vw /* chaque boîte devient un point */
```

## Comment ça marche

### 1. Quatre boîtes, un centre

`html` fait 400 × 300 et le `body` 384 × 284, à cause de sa marge de 8px par défaut. Le `dl` et le `p` sont vides : ils font 384 de large et 0 de haut, et seuls, ils seraient tout en haut du `body`.

`offset` sert à déplacer un élément le long d'un chemin. Ici, le chemin est un rayon qui part du centre de la boîte parente, et l'élément n'avance pas dessus : il reste au départ. Son centre se pose donc sur celui de son parent. D'une boîte à l'autre, les quatre se retrouvent centrées en (200, 150), et aucune n'a besoin de marge.

### 2. Un quart de tour chacune

Un élément posé sur un chemin tourne aussi pour regarder dans le sens du chemin. `0deg` est un rayon qui monte, donc la droite de la boîte pointe maintenant vers le haut : c'est une rotation de −90°. Une boîte fait aussi tourner tout ce qu'elle contient, donc les angles s'ajoutent :

| Élément | Rotation totale | Sa droite pointe |
| --- | --- | --- |
| `html` | −90° | en haut |
| `body` | −180° | à gauche |
| `dl` | −270° | en bas |
| `p` | −360° | à droite |

### 3. Un point à la place d'une boîte

`border-shape:circle(.3vw)` donne à chaque boîte la forme d'un disque de 1,2px de rayon, en son centre. La taille de la boîte ne compte plus, et c'est pour ça qu'un `dl` et un `p` de hauteur 0 marchent aussi bien que les autres.

Le fond de `html` n'est pas découpé par cette forme : le navigateur le donne au canevas entier.

### 4. Des ombres qui grossissent

Le quatrième nombre d'une ombre est son étalement. Sur un disque, il s'ajoute au rayon :

| Ombre | Décalage | Rayon | Dans la cible |
| --- | --- | --- | --- |
| crème | 0 | 1,2 + 24,6 = 25,8px | 26px |
| vert clair | 50,1px | 1,2 + 17 = 18,2px | 18px |
| vert foncé, diagonales | 50,1px et 50,1px | 1,2 + 8,5 = 9,7px | 10px |
| vert foncé, au bout | 100px | 1,2 + 8,5 = 9,7px | 10px |

Un point d'une seule taille donne donc des disques de trois tailles.

### 5. Une ombre, quatre endroits

Une ombre tourne avec sa boîte. `53q 0` veut dire « 50px vers la droite » pour chaque boîte, mais les quatre droites pointent en haut, à gauche, en bas et à droite. La même ombre donne quatre disques.

`53q 53q` marche pareil avec un coin de la boîte : vers la droite, puis vers le bas. `25vw 0`, c'est la deuxième ombre, deux fois plus loin. L'ombre crème ne bouge pas : ses quatre copies sont peintes au même endroit.

## Notes de golf

- `<dl><p>` ajoute les deux niveaux manquants en 7 caractères.
- `53q` vaut 50,08px, avec un caractère de moins que `50px`. `25vw` vaut exactement 100px.
- Les deux dernières ombres n'ont pas de couleur : elles prennent celle de `color`, qui se passe de son `#` en mode quirks.
- Le rayon du point compte dans chaque disque. Avec 1,2px, les quatre étalements peuvent s'écrire en `q`.
- La règle reste ouverte : ni `)`, ni `}`, ni `</style>`.

## Si vous l'essayez chez vous

`border-shape` est une propriété récente. J'ai tout vérifié dans Chrome 159. En zoomant sur le centre, vous verrez un petit point sombre : une ombre n'est jamais peinte sous sa propre forme, donc le disque de 1,2px garde la couleur du fond. Les rayons sont aussi à 0,3px au plus de ceux de la cible. Le site lui donne 100 %.
