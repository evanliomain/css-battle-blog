---
title: "Neuf pour cent d'un body très large : un poisson en 142 caractères"
ref: 2026-02-20
permalink: /fr/2026/02/20/neuf-pour-cent-d-un-body-tres-large/
description: "Comment html, body et deux paragraphes vides, avec une seule règle de bordure pour les quatre, dessinent un poisson vert menthe : la cible CSS Battle du 20 février 2026."
target: /assets/targets/2026-02-20.png
target_url: https://cssbattle.dev/play/OLQMoYRrSGz0ugFpz8AE
colors: ["#6ac0a1", "#2f434d"]
player: jrojko
chars: 142
score: 703.34
match: 100
code: |
  <p><p><style>*{margin:0-2906 0 340;border:solid 5pc#8FCA;border-block:solid 64q#0000}&{margin:30 40%30-180;background:#2F434D;p{margin:0-9%-9%
---

La cible du 20 février montre un poisson vert menthe sur un fond bleu-gris foncé. Il regarde vers la droite. Deux triangles forment la queue, et une grande forme à six sommets fait le corps et la tête. Entre les deux, il y a un triangle sombre. Juraj Rojko dessine tout avec des bordures : html, body et deux paragraphes vides partagent une seule règle. Ensuite, body devient très large, pour que 9 % de sa largeur soit exactement la distance qu'il faut aux paragraphes.

La **Vue large** montre la partie de html qui dépasse à gauche. Avec les **Couleurs pédagogiques**, chaque boîte a sa couleur.

{% include animations/2026-02-20.html lang=page.lang %}

## Le code, aéré

```css
<p><p>
<style>
* {                              /* html, body et les deux p */
  margin: 0-2906 0 340;          /* seul body la garde */
  border: solid 5pc#8FCA;        /* 80px */
  border-block: solid 64q#0000   /* en haut et en bas : 60px, transparent */
}
& {                              /* html */
  margin: 30 40%30-180;          /* 420 × 240px */
  background: #2F434D;
  p {
    margin: 0-9%-9%              /* -240px sur les côtés et en bas */
```

## Comment ça marche

### 1. Quatre boîtes

Le premier `<p>` fait ouvrir body par le navigateur. Le second `<p>` ferme le premier : les deux paragraphes se suivent donc, tous les deux dans body. La balise style se retrouve dans le second, et elle n'est pas affichée. Ça donne quatre boîtes sur la page : html, body dans html, et deux p vides dans body.

### 2. Quelle marge pour qui

Les quatre boîtes reçoivent les bordures de la règle `*`. Seules les marges changent :

- html : au premier niveau, `&` est l'élément racine. Il ne pèse rien, comme `*`, mais il vient après, donc il l'emporte.
- Les deux p : le `p` imbriqué se lit `& p`. Il contient un nom de balise, donc il bat `*`.
- body : aucune autre règle ne le vise, il garde donc `margin:0-2906 0 340`.

Un signe moins ou un `%` suffit à finir un nombre. `0-2906 0 340` donne 0 en haut, -2906 à droite, 0 en bas et 340 à gauche. `30 40%30-180` donne 30, 40 %, 30 et -180. `0-9%-9%` donne 0 en haut, -9 % des deux côtés et -9 % en bas.

### 3. Des bordures coupées en biais

`5pc` vaut 80px. La première déclaration met une bordure vert menthe de 80px sur les quatre côtés. Puis `border-block` remplace celles du haut et du bas : `64q` vaut 60,47px, que Chrome arrondit à 60px, et `#0000` est transparent.

Là où deux bordures se rencontrent, le navigateur coupe l'angle en biais. Les bordures transparentes gardent leur part de l'angle. Chaque bordure de côté perd donc un morceau en biais en haut et en bas : 80px en largeur pour 60px en hauteur. Ce qu'il en reste dépend de la hauteur du contenu, entre les deux bordures transparentes.

### 4. html : un trapèze

En mode quirks, html remplit la hauteur de la page : 300 - 30 - 30 = 240px. Sa marge droite fait 40 % de 400, soit 160px, et son bord droit est à x = 240. Sa marge gauche fait -180px, donc son bord gauche est à x = -180.

Sans ses deux bordures de 60px, son contenu fait 120px de haut. Sa bordure droite est un trapèze, de x = 160 à 240. Il fait 120px de haut à l'intérieur et 240px à l'extérieur. Sa bordure gauche existe aussi, de x = -180 à -100 : hors du canevas.

Le fond de html couvre tout le canevas, comme toujours pour l'élément racine. C'est la couleur sombre de la page.

### 5. body : un triangle

Le contenu de html commence à x = -100. Avec une marge gauche de 340px, body commence à x = 240, tout contre le bord de html. Il fait 120px de haut, et ses deux bordures transparentes prennent toute la place. Le contenu fait 0px de haut : la bordure gauche n'a donc plus de côté plat à l'intérieur. C'est un triangle, avec sa base à x = 240 et sa pointe en (320 ; 150). Voilà la tête du poisson.

### 6. Un body de 2 666px à l'intérieur

Le contenu de html fait 260px de large. Avec ses marges, body fait 260 - 340 + 2 906 = 2 826px de large. Sans ses deux bordures de 80px, il reste 2 666px à l'intérieur. body part très loin hors du canevas, et sa bordure droite avec lui : de x = 2 986 à 3 066.

Une marge en pourcentage suit la largeur du parent, même en haut et en bas. Pour les deux p, 9 % de 2 666 donnent 239,94px.

- Sur les côtés, `-9%` fait passer le début de chaque p de x = 320 à x = 80. Les p font 120px de haut et n'ont pas de contenu, donc leurs bordures gauches sont aussi des triangles. Leurs pointes sont à x = 160, là où commence la bordure de html. Leurs bordures droites finissent vers x = 3 226.
- En bas, `-9%` fait remonter ce qui suit. Le premier p va de y = 150 à 270. Le second devrait commencer à y = 270, mais il remonte de 240px, jusqu'à y = 30. Le premier p du code est donc le bas de la queue, et le second est le haut.

### 7. Le triangle sombre et la couleur

Rien ne dessine le triangle sombre. C'est le vide entre la bordure de html et les deux p, et on y voit le fond.

`#8FCA` est en partie transparent : son dernier chiffre, `A`, est une opacité d'environ 67 %. Sur le fond sombre, ça donne `#6ac0a1`. Les formes visibles se touchent mais ne se chevauchent jamais, il n'y a donc pas de deuxième vert.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une seule règle de bordure fait le trapèze et les trois triangles. Sans `border-block:solid 64q#0000;` (114 caractères), toutes les bordures sont pleines, et 72 960 pixels changent.
- Le body très large fait gagner un caractère. En pixels, il faut `margin:0-240-240` aux paragraphes. La marge droite de body peut alors être plus courte, `0-320 0 340` par exemple, mais la même image demande 143 caractères.
- Cette marge droite doit être précise. `3e3` a un caractère de moins que `2906`, mais 9 % donnent alors 248,4px, et 4 254 pixels changent.
- Sans marge droite négative sur body, `margin:0 0 0 340` (139 caractères), le contenu de body fait 0px de large. 9 % de 0 font 0, les paragraphes restent à x = 320, et 38 680 pixels changent.
- Le second `-9%` est nécessaire. Avec `margin:0-9%` (139 caractères), le second p reste sous le premier. Le contenu de body passe à 240px de haut, html grandit aussi, et 19 980 pixels changent.
- Avec un seul `<p>` (139 caractères), il manque le haut de la queue, et 4 880 pixels changent.
- `#8FCA` a 2 caractères de moins que `#6AC0A1`. Avec la couleur opaque, on passe à 144 caractères, et l'image est la même à 1 près par canal.
- `40%` n'a pas besoin d'espace après lui, mais `160` si. Avec `30 160 30-180`, la même image demande 143 caractères.
- `5pc` a un caractère de moins que `80px`, et `64q` a un caractère de moins que `60px`. Avec l'un ou l'autre en pixels, la même image demande 143 caractères.
- `&` a 3 caractères de moins que `html`. Avec `html{`, on passe à 145 caractères.
- `#0000` a 6 caractères de moins que `transparent`, et n'a pas besoin d'espace devant lui. Avec `64q transparent`, on passe à 149 caractères.
- En mode quirks, les marges n'ont pas besoin d'unité. Avec `0-2906px 0 340px` et `30px 40%30px -180px`, la même image demande 153 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image demande 152 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), les formes sont au bon endroit, mais les bords en biais ne sont pas lissés exactement comme sur la cible. 640 pixels diffèrent de plus de 8 sur un canal. Ils sont tous sur les bords en biais, à un demi-pixel au plus de la ligne. Les couleurs unies sont très proches aussi : `#6ac0a1` au lieu de `#6ac09e`, et `#2f434d` au lieu de `#2f434e`. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
