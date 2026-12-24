---
title: "Une boîte tournée en 3D : un signe pour cent en 173 caractères"
ref: 2026-01-27
permalink: /fr/2026/01/27/une-boite-tournee-en-3d/
description: "Comment une rotation en 3D change une bande plate en barre penchée dans la cible CSS Battle du 27 janvier 2026."
target: /assets/targets/2026-01-27.png
target_url: https://cssbattle.dev/play/128CkPR5NAg3Cx2nUEYj
colors: ["#4a9a86", "#f7cb71"]
player: jrojko
chars: 173
score: 676.91
match: 100
code: |
  <img _><img><p><style>* *{background:#4A9A86;*{border:solid 62q#F7CB71}p{margin:-51%72;rotate:25 56-83-2rad}[_]{margin:4 64 26%24}img{padding:30 10;clip-path:ellipse(53q 34%
---

La cible du 27 janvier montre un signe pour cent jaune sur un fond vert sarcelle : une barre penchée entre deux ellipses, chacune avec une fente verte au centre. Juraj Rojko le dessine avec deux images sans fichier et un paragraphe. La barre est une simple boîte, tournée en 3D : vue de face, elle devient un parallélogramme.

Avec les **Couleurs pédagogiques**, les deux images, leur fond, les marges et le paragraphe ont chacun leur couleur.

{% include animations/2026-01-27.html lang=page.lang %}

## Le code, aéré

```css
<img _><img><p>
<style>
* * {                            /* body, puis tout son contenu */
  background: #4A9A86;
  * {                            /* les images et p */
    border: solid 62q #F7CB71;   /* 58px au final */
  }
  p {                            /* la barre */
    margin: -51% 72;
    rotate: 25 56 -83 -2rad;     /* axe x y z, puis l'angle */
  }
  [_] {                          /* la première image */
    margin: 4 64 26% 24;         /* place les deux images */
  }
  img {
    padding: 30 10;              /* la fente : 20 × 60px */
    clip-path: ellipse(53q 34%
```

## Comment ça marche

### 1. Qui reçoit quoi

La première image a un attribut nommé `_`. Le `<style>` est dans le paragraphe, et ne s'affiche pas.

`* *` désigne tout élément placé dans un autre : tout sauf html. body est le premier à recevoir le fond vert. html n'en a pas, le vert de body remplit donc tout le canevas.

Le `*` intérieur est un niveau plus bas : il vise les éléments placés dans body, pas body lui-même. Les deux images et p ont donc une bordure, et body n'en a pas. Deux règles ne donnent jamais la même propriété au même élément, il n'y a donc rien à départager.

### 2. Une image sans fichier

Sans `src`, le contenu de chaque image fait 0 × 0px. Le reste fait la boîte :

- le padding `30 10` ouvre un rectangle de 20 × 60px ;
- la bordure fait `62q`, soit 58,58px, que mon Chrome arrondit à 58px, vers le bas.

La boîte fait 20 + 2 × 58 = 136px de large et 60 + 2 × 58 = 176px de haut.

La zone du padding montre le fond de l'image elle-même : c'est la fente. J'ai vérifié en donnant un fond rouge aux images et à p : les 2 400 pixels des deux fentes deviennent rouges, et le canevas reste vert.

### 3. Une marge pour deux images

Seule la première image a des marges : 4px en haut, 64px à droite, `26%` en bas, 24px à gauche. body garde sa marge par défaut de 8px, il fait donc 400 - 16 = 384px de large. Un pourcentage dans une marge se compte sur cette largeur, même en bas : `26%` fait 99,83px.

- La première image commence à x = 8 + 24 = 32 et y = 8 + 4 = 12.
- La seconde est sur la même ligne, 64px plus à droite : x = 32 + 136 + 64 = 232.

Les images se posent sur la ligne de base par le bas de leur marge. La première a 99,83px de marge sous elle, la seconde n'en a pas. La seconde descend donc de 99,83px, à y = 111,83.

### 4. Les ellipses

`clip-path:ellipse(53q 34%` donne les deux rayons. Le premier fait 50,08px. Le second est un pourcentage de la hauteur de la boîte, bordure comprise : 34 % de 176 font 59,84px. Sans position, le centre est celui de la boîte, qui est aussi celui de la fente.

Les ellipses sont centrées en (100 ; 100) et (300 ; 199,83).

### 5. Un paragraphe tout en bordures

p n'a rien à afficher. Son contenu fait 0px de haut, les bordures du haut et du bas se touchent donc : 2 × 58 = 116px de jaune plein, sans place pour son propre vert.

Ses marges de 72px sur les côtés laissent 384 - 144 = 240px. La ligne des images finit à y = 287,83. La marge du haut, `-51%`, fait -195,83px, et remonte p à y = 92.

Avant la rotation, p est une bande de 240 × 116px, centrée en (200 ; 150), le centre du canevas.

### 6. Un tour en 3D

`rotate` prend trois nombres et un angle : les nombres sont la direction d'un axe. Ici, il va de 25 vers la droite, de 56 vers le bas, et de 83 vers le fond de l'écran. p tourne autour de cet axe de -2rad, soit -114,6°.

Il n'y a pas de perspective, je vois donc seulement la boîte projetée à plat sur l'écran. La matrice dit où arrive chaque côté :

| Côté de p | À l'horizontale | À la verticale | Longueur à l'écran |
| --- | --- | --- | --- |
| 240px | -79,93px | 220,20px | 234,25px |
| 116px | -63,24px | 0,10px | 63,24px |

- Le grand côté ne raccourcit presque pas, et penche de 19,95° par rapport à la verticale.
- Le petit côté perd presque la moitié de sa longueur, et finit horizontal, à 0,1px près.

La barre n'est donc pas un rectangle. C'est un parallélogramme, aux bouts horizontaux de 63,24px de large, qui va de y = 39,85 à 260,15.

Un simple angle ne peut pas faire ça : il garde les angles droits et les 116px. En 3D, une seule déclaration tourne la boîte, la serre et la penche.

### 7. Sur la cible

Les ellipses font 100px de large et 120px de haut, centrées en (100 ; 100) et (300 ; 200). Les fentes font 20 × 60px, avec les mêmes centres. La barre va de y = 40 à 260. Je mesure une largeur de 63,8px le long d'une rangée, et des côtés penchés de 20,0°.

p vient en dernier et il est transformé, il est donc peint au-dessus des images. Cela ne se voit pas ici : les trois formes ne se touchent pas.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change autant.

- Un simple angle est plus court, mais il dessine autre chose. Avec `rotate:110deg` (166 caractères), la bande a la bonne pente mais reste un rectangle, de 116px d'épaisseur, et 14 829 pixels changent.
- Le même aplatissement peut s'écrire avec une matrice. Avec `transform:matrix(-.333,.917,-.545,0,0,0)`, le code prend 193 caractères, et 249 pixels changent.
- Les signes moins séparent les nombres. Avec des espaces, `25 56 -83 -2rad`, la même image prend 175 caractères.
- L'axe a besoin de ses nombres à deux chiffres. Avec `3 7-10-2rad` (171 caractères), les bouts de la barre ne sont plus horizontaux, et 1 093 pixels changent.
- `2rad` est court pour un grand angle. Avec `-115deg`, le code prend 175 caractères, et 708 pixels changent. Le signe compte : avec `2rad` (173 caractères aussi), la barre penche de l'autre côté, et 12 886 pixels changent.
- `* *` évite la bordure sur body. Avec `&` à la place (171 caractères), body la reçoit aussi : un cadre jaune apparaît, les formes se déplacent, et 68 671 pixels changent.
- La bordure est écrite une fois pour trois éléments. Avec `p,img` à la place du `*` intérieur, la même image prend 177 caractères.
- `62q` est arrondi à 58px, vers le bas. Avec `58px`, la même image prend 174 caractères.
- `-51%72` se passe d'espace après le `%`. Avec `-196 72`, la même image prend 174 caractères.
- Les marges d'une seule image placent les deux. Sans la règle `[_]` (151 caractères), les images sont côte à côte en haut, la barre remonte avec elles, et 32 238 pixels changent.
- La page n'a pas de doctype, les longueurs peuvent donc se passer d'unité. Avec `px` partout où il manque, la même image prend 185 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>`, la même image prend 184 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 233 pixels diffèrent de la cible de plus de 8 sur un canal.

- 104 sont aux deux bouts de la barre, sur les rangées y = 39 et y = 260. La barre fait 220,29px de haut, et dépasse de 0,15px en haut et en bas.
- Les 1 129 autres sont le long des ellipses et des côtés penchés. Un dessin propre avec les tailles de la cible en diffère encore sur 1 075 pixels, tous le long de ces mêmes lignes.

La page est plus haute que le canevas. Si votre navigateur affiche une barre de défilement qui prend de la largeur, les pourcentages et la largeur de p changent : avec une page moins large de 15px, la seconde ellipse remonte de 3,89px, et la barre raccourcit. Avec un doctype, les longueurs sans unité sont ignorées. Même en ajoutant `px`, la barre finit 4px plus bas. Le juge de CSS Battle donne 100 % au code officiel.
