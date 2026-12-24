---
title: "Un demi-tour dans un autre : neuf carrés et neuf disques en 162 caractères"
ref: 2026-02-09
permalink: /fr/2026/02/09/un-demi-tour-dans-un-autre/
description: "Comment six boîtes vides, trois ombres partagées et deux demi-tours imbriqués dessinent les carrés et les disques de la cible CSS Battle du 9 février 2026."
target: /assets/targets/2026-02-09.png
target_url: https://cssbattle.dev/play/8lsk1VQhp9CYWuxn1LB9
colors: ["#8bfa94", "#d76159"]
player: levito
chars: 162
score: 685.41
match: 100
code: |
  <dt><p><dd><p><dt><p><style>dt,dd{margin:75 177-45}dd,p{scale:-1}&>*{background:#8BFA94;color:#D55E;*{box-shadow:-5lh 0,32q 0,50vh 0;*{height:30;border-radius:50%
---

La cible du 9 février montre neuf carrés et neuf disques, tous du même rouge, sur un fond vert clair. Ils alternent sur trois rangées de six. Veit Lehmann les dessine avec six boîtes vides : trois carrées, et une ronde dans chacune. Toutes les six projettent les trois mêmes ombres. Des demi-tours placent ensuite les disques entre les carrés, et échangent les deux formes dans la rangée du milieu.

Avec les **Couleurs pédagogiques**, les ombres de chaque sorte de boîte ont leur couleur.

{% include animations/2026-02-09.html lang=page.lang %}

## Le code, aéré

```css
<dt><p>
<dd><p>
<dt><p>
<style>
dt, dd {
  margin: 75 177 -45;      /* haut, côtés, bas */
}
dd, p {
  scale: -1;               /* un demi-tour */
}
& > * {                    /* head et body */
  background: #8BFA94;     /* le canevas */
  color: #D55E;            /* la couleur des ombres */
  * {                      /* dt, dd et p */
    box-shadow:
      -5lh 0,              /* 90px vers la gauche */
      32q 0,               /* 30,24px vers la droite */
      50vh 0;              /* 150px vers la droite */
    * {                    /* seulement les p */
      height: 30;
      border-radius: 50%
```

## Comment ça marche

### 1. Trois boîtes, avec un p dans chacune

Rien n'est fermé dans `<dt><p><dd><p><dt><p>`, et ce n'est pas nécessaire. Un nouveau dt ou dd ferme le précédent, avec le p qu'il contient. body a donc trois enfants : un dt, un dd et un dt. Chacun contient un p.

`<style>` ne ferme rien. Il se retrouve dans le dernier p, et il n'est pas affiché.

### 2. Des règles par profondeur

`&` désigne ici html. `&>*` désigne donc ses enfants : head, qui n'est pas affiché, et body.

Le `*` suivant désigne tout ce qui est dans body : dt, dd et p. Tous reçoivent les ombres. Le dernier `*` désigne ce qui est un niveau plus bas : les trois p, et `<style>`. Seuls les p reçoivent une hauteur et des angles arrondis.

### 3. Une colonne de trois boîtes

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks : un nombre sans unité est en px.

- **Largeur.** body a une marge par défaut de 8px, il fait donc 384px de large. Avec 177px de chaque côté, un dt ou un dd fait 384 - 2 × 177 = 30px de large, de x = 185 à x = 215. La marge gauche par défaut du dd, 40px, est remplacée par les 177px.
- **Hauteur.** Un p fait 30px de haut, et sa boîte prend la même hauteur. Chaque boîte est donc un carré de 30 × 30px, exactement derrière son p.
- **Position.** La première marge place la première boîte à y = 75. Entre deux boîtes, la marge du bas de la première (-45px) et celle du haut de la suivante (75px) se combinent : 75 - 45 = 30px. Les boîtes commencent à y = 75, 135 et 195.

Les p ont aussi une marge par défaut de 16px en haut et en bas. Elle touche les marges de leur boîte : le navigateur les fusionne et garde la plus grande, 75px. Les 16px ne changent rien.

### 4. Les couleurs

html n'a pas de fond. Dans ce cas, le navigateur prend celui de body et peint tout le canevas avec.

`color` passe de body à tout son contenu. Une ombre sans couleur à elle l'utilise. `#D55E` est l'écriture courte de `#DD5555EE` : un rouge d'une opacité de 93 %. Sur le vert, il donne le rouge des formes, `#d76059` sur mon rendu.

### 5. Trois ombres par boîte

Les trois ombres se décalent seulement sur le côté. Voici leurs valeurs dans mon Chrome :

- `-5lh` : un `lh` est la hauteur d'une ligne de texte, ici 18px. Cela fait 90px vers la gauche.
- `32q` : un `q` est un quart de millimètre, environ 0,945px. Cela fait 30,24px vers la droite.
- `50vh` : la moitié de la hauteur du canevas. Cela fait 150px vers la droite.

Une boîte placée à x = 185 a ses ombres à x = 95 ; 215,24 ; 335. Les boîtes elles-mêmes n'ont pas de fond. On ne voit que le vert à travers, car une ombre n'est jamais peinte sous sa propre boîte.

Les p ont la même taille, la même position et les mêmes ombres. Mais `border-radius:50%` les rend ronds, et une ombre a la forme de sa boîte. Leurs ombres sont donc des disques. Sans la règle suivante, elles tomberaient pile sur les carrés.

### 6. Un demi-tour pour les p

`scale:-1` retourne une boîte dans les deux sens, autour de son centre. Cela revient à un demi-tour. Un carré ou un disque reste pareil, mais ses ombres passent de l'autre côté.

Les ombres d'un p placé dans un dt passent de -90 ; +30,24 ; +150px à +90 ; -30,24 ; -150px. Les disques sont maintenant à x = 35 ; 154,76 ; 275. Les carrés restent à x = 95 ; 215,24 ; 335. Dans les rangées 1 et 3, il y a une forme tous les 60px, à 0,24px près, et disques et carrés alternent.

### 7. Deux demi-tours pour le p du milieu

Le dd reçoit `scale:-1` lui aussi. Ses carrés passent à x = 35 ; 154,76 ; 275.

Le dd emporte son p avec lui. Ce p fait son propre demi-tour, puis celui du dd : il revient à son point de départ. Ses disques sont à x = 95 ; 215,24 ; 335. La rangée du milieu commence donc par un carré, et les deux autres par un disque.

Aucune ombre ne tombe sur une autre, le rouge translucide est donc le même partout.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- dt et dd se ferment l'un l'autre. Avec `</dt>` et `</dd>` après les deux premiers p, la même image prend 172 caractères.
- `dd,p{scale:-1}` coûte 14 caractères. Sans cette règle (148 caractères), les disques se cachent sur les carrés, et 14 014 pixels changent. Avec `p` seul (159 caractères), les trois rangées sont pareilles, et 1 498 pixels changent. Avec `dd` seul (160 caractères), les disques restent sur les carrés, et 12 835 pixels changent.
- `scale:-1` est plus court qu'une rotation. Avec `rotate:180deg`, la même image prend 167 caractères.
- `&>*` fait un caractère de moins que `body`. Avec `body`, la même image prend 163 caractères. Avec `*` (160 caractères), tout remonte d'un niveau : body projette des ombres, les dt et le dd deviennent ronds, et 5 878 pixels changent.
- Le `*` imbriqué donne la même liste d'ombres aux boîtes et aux p. Avec des règles à plat, `&{…}dt,dd,p{…}p{…}`, la même image prend 166 caractères.
- Les marges ont leur propre règle, car les p ne doivent pas les recevoir. Dans la règle des ombres, `*{margin:75 177-45;`, il faut un `margin:0` pour les p, et la même image prend 165 caractères.
- `color` donne le rouge aux trois ombres. Avec `#D55E` après chacune, la même image prend 165 caractères.
- `#D55E` est translucide, mais court. Avec le rouge opaque de la cible, `color` se passe du `#`, et `D76159` donne 163 caractères pour la même image.
- `-5lh` fait un caractère de moins que `-90px`, et `50vh` un de moins que `150px`. Avec l'une ou l'autre en px, la même image prend 163 caractères.
- `32q` fait un caractère de moins que `30px`. Avec `30px` (163 caractères), les six formes voisines des boîtes bougent de 0,24px, et 416 pixels changent.
- `height:30` fait un caractère de moins que `padding:15`. Avec le padding, la même image prend 163 caractères.
- Un signe moins n'a pas besoin d'espace avant lui dans `177-45`. Avec cet espace, on passe à 163 caractères.
- En mode quirks, les tailles se passent d'unité. Avec `px` sur les trois marges et sur la hauteur, la même image prend 171 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>`, la même image prend 173 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 887 pixels s'écartent de la cible, avec la même règle que dans les notes de golf. 180 d'entre eux sont sur les côtés des trois carrés voisins des boîtes, parce que `32q` fait 30,24px : avec `30px`, ces côtés sont exacts. Les 707 autres sont à moins de 1px du bord d'un disque.

Le vert est le même. Le rouge est `#d76059` sur mon rendu et `#d76159` dans la cible, soit un cran d'écart en vert.

Mon Chrome compte aussi une page de 329px de haut, plus que le canevas. Si votre navigateur affiche une barre de défilement qui prend de la largeur, l'image est déformée : avec une barre de 15px, les boîtes font 15px de large au lieu de 30, et les carrés et les disques aussi. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
