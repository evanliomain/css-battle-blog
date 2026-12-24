---
title: "La découpe commence 9 504px plus haut : un S arrondi en 158 caractères"
ref: 2025-05-05
permalink: /fr/2025/05/05/la-decoupe-commence-9504px-plus-haut/
description: "Comment une pilule en bordure, coupée par un très grand triangle et répétée à l'envers, dessine le S rouge corail de la cible CSS Battle du 5 mai 2025."
target: /assets/targets/2025-05-05.png
target_url: https://cssbattle.dev/play/HrjqdWgvZ6qLTBBYQePW
colors: ["#e3ddd2", "#d95f5b"]
player: selenit
chars: 158
score: 688.73
match: 100
code: |
  <p><dt><p><style>&{background:#A975}dt{scale:-1}p{border:solid 5vw#D95F5B;height:40;margin:80 2-26%122;border-radius:1in;clip-path:polygon(0-99in,77%45%,0%94q
---

La cible du 5 mai montre un trait épais rouge corail sur un fond beige. Il a la forme d'un S : trois barres horizontales, reliées par deux virages arrondis, avec deux bouts droits. Ilya Streltsyn le dessine avec deux p. Chacun est une pilule vide faite d'une bordure, et le même triangle coupe les deux. La seconde pilule est dans un dt retourné, et les deux morceaux se rejoignent dans la barre du milieu.

Les **Couleurs pédagogiques** permettent de distinguer les deux pilules, et de voir quelle partie de la barre du milieu chacune dessine.

{% include animations/2025-05-05.html lang=page.lang %}

## Le code, aéré

```css
<p>                               /* la première pilule */
<dt><p>                           /* la seconde, dans dt */
<style>
& { background: #A975 }           /* html : brun, opaque à un tiers */
dt { scale: -1 }                  /* retourné, avec son p */
p {
  border: solid 5vw#D95F5B;       /* 20px : l'épaisseur du trait */
  height: 40;                     /* 80px avec les bordures */
  margin: 80 2-26%122;            /* -26% remonte la seconde pilule */
  border-radius: 1in;             /* 40px en pratique : bouts ronds */
  clip-path: polygon(
    0-99in,                       /* 9504px au-dessus de p */
    77%45%,                       /* 200,2px ; 36px */
    0%94q                         /* 0 ; 88,82px : juste sous p */
```

## Comment ça marche

### 1. Un fond qui laisse passer le blanc

`#A975` est la forme courte de `#AA997755`. Le dernier chiffre est l'opacité : `55` sur `FF`, soit un tiers. Le navigateur peint html sur une page blanche. Un tiers de brun et deux tiers de blanc donnent (227, 221, 210), soit `#e3ddd2`, le beige du canevas.

### 2. Deux p, dont un dans un dt

Une balise `<dt>` ferme le p ouvert juste avant. Le second `<p>`, lui, ne ferme pas dt. body contient donc le premier p, puis dt, et dt contient le second p. La balise `<style>` se retrouve dans ce second p, et n'est pas affichée.

body a ses marges habituelles de 8px sur les côtés, ce qui laisse 384px. Les marges de p prennent 122px à gauche et 2px à droite : p fait 384 − 122 − 2 = 260px de large. Les deux p ont la même règle, donc la même taille.

### 3. Une pilule faite d'une bordure

`5vw` fait 5 % des 400px du canevas : 20px. Avec une hauteur de 40, p fait 20 + 40 + 20 = 80px de haut. Il n'a pas de fond, son intérieur laisse donc voir le canevas.

`border-radius:1in` demande 96px. Deux coins de 96px ne tiennent pas dans 80px de haut, le navigateur les réduit donc à 40px. Les deux bouts de p deviennent des demi-cercles, de 40px de rayon à l'extérieur et 20px à l'intérieur.

### 4. La seconde pilule, 60px plus bas

Un pourcentage dans une marge se compte sur la largeur du parent, même pour la marge du bas : -26 % de 384px font -99,84px. La marge haute du second p traverse dt et fusionne avec elle : 80 − 99,84 = -19,84px. La seconde pilule commence 19,84px au-dessus du bas de la première, donc à y = 140,16, et elle est peinte à partir de y = 140.

Ainsi, la bordure du bas de la première pilule et la bordure du haut de la seconde sont à la même hauteur, de y = 140 à y = 160.

### 5. dt retourne la seconde pilule

`scale:-1` retourne dt de gauche à droite et de haut en bas, autour de son centre. dt va de x = 8 à x = 392, son centre est donc à x = 200, le milieu du canevas. Le second p, décentré dans dt, change de côté :

| | x | y |
| --- | --- | --- |
| premier p | 130 à 390 | 80 à 160 |
| dt | 8 à 392 | 140 à 220 |
| second p, avant | 130 à 390 | 140 à 220 |
| second p, retourné | 10 à 270 | 140 à 220 |

### 6. Un très grand triangle

`clip-path` ne garde que ce qui est dans le triangle. Ses trois points, comptés depuis le coin en haut à gauche de p, sont :

| dans le code | x | y |
| --- | --- | --- |
| `0-99in` | 0 | -9 504px |
| `77%45%` | 200,2px | 36px |
| `0%94q` | 0 | 88,82px |

Le premier point est si haut que le côté droit du triangle est presque vertical. Entre le haut et le bas de la barre du haut, il passe seulement de x = 329,4 à x = 329,9. Il donne à la barre son bout droit, et retire l'extrémité droite de la pilule.

Le côté du bas est en biais. Il descend vers la gauche à travers la bordure du bas, et en sort à x = 163,4, près de la fin du virage de gauche.

### 7. Deux morceaux pour la barre du milieu

La découpe du second p se retourne avec lui. Ce p garde son virage de droite, sa barre du bas, et l'autre morceau de la barre du milieu. Dans mon rendu, avec une seule des deux pilules visible :

| ligne | premier p | second p |
| --- | --- | --- |
| y = 145 | 139 à 218 | 216 à 250 |
| y = 150 | 144 à 199 | 197 à 257 |
| y = 155 | 152 à 180 | 178 à 261 |

Les deux morceaux se chevauchent de 2px sur chaque ligne. Ils ont la même couleur, le raccord en biais ne se voit donc pas. Le S entier va de x = 70 à x = 330 et de y = 80 à y = 220.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul point très loin remplace deux coins. Avec `0 0,77%0,` à la place de `0-99in,`, le bout de la barre est exactement vertical, mais le code prend 160 caractères. 80 pixels changent, tous sur les deux bouts droits.
- Le point doit être très loin. Avec `0-9in` (157 caractères), les deux bouts penchent de plusieurs pixels, et 246 pixels changent.
- `-26%122` se passe d'espace après le `%`. Avec `-100 122`, la même image prend 159 caractères.
- La marge du bas règle le chevauchement pour les deux p. Avec `0` à sa place (157 caractères), la seconde pilule commence à y = 240, et 7 947 pixels changent.
- dt est là parce qu'il est aussi large que body : son centre est celui du canevas. Sans `<dt>`, et avec `p+p{scale:-1}` (155 caractères), le second p se retourne autour de son propre centre et ne part pas à gauche. 9 097 pixels changent.
- `scale:-1` fait un demi-tour. Avec `rotate:180deg`, la même image prend 163 caractères.
- `94q` règle l'endroit où les deux coupes en biais se rejoignent. Avec `90q` (158 caractères aussi), une fente s'ouvre en travers de la barre du milieu, et 407 pixels changent. Avec `99q`, les morceaux dépassent des virages, et 147 pixels changent.
- `#A975` prend deux caractères de moins que `#E3DDD2`. Avec la couleur opaque, les aplats sont les mêmes. Seuls 237 pixels des bords changent, d'un niveau sur 255.
- Cette couleur doit être peinte une seule fois : la règle est donc sur `&`, pas sur `*`. Avec `*` (158 caractères aussi), body, dt et les deux p ajoutent chacun leur couche, et 74 430 pixels changent.
- `5vw` prend un caractère de moins que `20px`, et `1in` un de moins que `40px`. Chacune de ces deux valeurs donne la même image en 159 caractères.
- La hauteur et les marges n'ont pas d'unité. Avec `px`, la même image prend 167 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 159 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 168 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées : son fond est `#e3ddd1`, pas `#e3ddd2`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 76 pixels diffèrent alors de la cible. Ils touchent tous un bord du trait, et tous sauf trois sont sur les virages ou juste à côté.

La page fait 392px de haut, plus que le canevas. Si une barre de défilement prend 15px de large, les pilules ne font plus que 245px, les deux coupes en biais ne se rejoignent plus, et 8 471 pixels changent. La page ne doit pas non plus avoir de doctype : avec un doctype, la hauteur et les marges sans unité sont ignorées, et 25 068 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
