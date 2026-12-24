---
title: "Treize tours pour rien : un signe pour cent en 165 caractères"
ref: 2025-08-12
permalink: /fr/2025/08/12/treize-tours-pour-rien/
description: "Comment deux images vides et un paragraphe tourné de 86 radians en 3D dessinent le signe pour cent de la cible CSS Battle du 12 août 2025."
target: /assets/targets/2025-08-12.png
target_url: https://cssbattle.dev/play/mqb7m5IBWG7O0MUNeR1j
colors: ["#7e6293", "#ffffff"]
player: jrojko
chars: 165
score: 683
match: 100
code: |
  <img a><img><p><style>[a]{margin:42 70 80 67}img{border-radius:2in;padding:30 15}&>*{background:#7E6293;*{border:solid 32q#FfF}p{margin:-130 87;rotate:26 45-68 86rad
---

La cible du 12 août montre un signe pour cent blanc sur un fond violet : une barre penchée entre deux anneaux étroits. Juraj Rojko le dessine avec deux images sans fichier et un paragraphe vide. Les anneaux sont les bordures des images. La barre est une bande plate, tournée de 86 radians autour d'un axe incliné. Cela fait treize tours complets, qui ne changent rien, et un petit reste, qui fait tout le travail.

Avec les **Couleurs pédagogiques**, les deux images, les marges et le paragraphe ont chacun leur couleur.

{% include animations/2025-08-12.html lang=page.lang %}

## Le code, aéré

```css
<img a><img><p>
<style>
[a] {                            /* la première image */
  margin: 42 70 80 67            /* place les deux images */
}
img {
  border-radius: 2in;            /* bien trop grand : 45px au final */
  padding: 30 15                 /* le trou : 30 × 60px */
}
& > * {                          /* body (et head, pas affiché) */
  background: #7E6293;           /* tout le canevas */
  * {                            /* les images et p */
    border: solid 32q #FfF       /* 30px au final */
  }
  p {                            /* la barre */
    margin: -130 87;
    rotate: 26 45 -68 86rad      /* axe x y z, puis l'angle */
```

## Comment ça marche

### 1. Qui reçoit quoi

La première image a un attribut nommé `a`. Le `<style>` est dans le paragraphe, et ne s'affiche pas.

En dehors de toute autre règle, `&` vise html. `&>*` vise donc ses enfants : head, qui n'est pas affiché, et body. html n'a pas de fond, le violet de body remplit donc tout le canevas.

Le `*` intérieur est un niveau plus bas : il vise ce qui est placé dans body, pas body lui-même. Les deux images et p ont une bordure, et body n'en a pas.

### 2. Une image sans fichier

Sans `src`, le contenu de chaque image fait 0 × 0px. Le reste fait la boîte :

- le padding `30 15` ouvre un rectangle de 30 × 60px ;
- la bordure fait `32q`, soit 30,24px, que mon Chrome arrondit à 30px, vers le bas.

La boîte fait 30 + 2 × 30 = 90px de large et 60 + 2 × 30 = 120px de haut.

Les images n'ont pas de fond, le trou montre donc le canevas. J'ai vérifié en donnant un fond rouge aux images et à p : les deux trous deviennent rouges. La barre reste blanche.

### 3. Un rayon trop grand

`2in` font 192px. Deux coins de 192px ne tiennent pas sur un côté de 90px, le navigateur réduit donc tous les rayons jusqu'à ce qu'ils tiennent : 90 / 2 = 45px. Le haut et le bas deviennent des demi-cercles, avec 120 - 2 × 45 = 30px de côté droit entre les deux.

À l'intérieur de la bordure, le rayon fait 45 - 30 = 15px, la moitié de la largeur du trou. Le trou a donc le même genre de forme : deux demi-cercles, et 30px de côté droit.

### 4. Une marge pour deux images

Seule la première image a des marges : 42px en haut, 70px à droite, 80px en bas, 67px à gauche. body garde sa marge par défaut de 8px.

- La première image commence à x = 8 + 67 = 75 et y = 8 + 42 = 50.
- La seconde est sur la même ligne, 70px plus à droite : x = 75 + 90 + 70 = 235. Il n'y a pas d'espace entre les deux balises, rien d'autre ne les sépare donc.

Les images se posent sur la ligne de base par le bas de leur marge. La première a 80px de marge sous elle, la seconde n'en a pas. La seconde descend donc de 80px, à y = 130.

### 5. Un paragraphe tout en bordures

p n'a rien à afficher. Son contenu fait 0px de haut, les bordures du haut et du bas se touchent donc : 2 × 30 = 60px de blanc plein.

body fait 400 - 16 = 384px de large. Les marges de 87px sur les côtés laissent 384 - 174 = 210px. La ligne des images finit à y = 250. La marge du haut, de -130px, remonte p à y = 120.

Avant la rotation, p est une bande de 210 × 60px, centrée en (200 ; 150), le centre du canevas.

### 6. 86 radians

`rotate` prend trois nombres et un angle. Les nombres sont la direction d'un axe : 26 vers la droite, 45 vers le bas, et 68 vers le fond de l'écran. L'axe passe par le centre de p.

Un tour complet fait 2π, soit 6,28rad. 86 / 6,28 donne 13,69 : p fait 13 tours complets, qui le ramènent au départ, et il reste 4,32rad, soit 247,4°. Rien n'est animé : seule la position finale est peinte.

Il n'y a pas de perspective, je vois donc seulement la boîte projetée à plat sur l'écran. La matrice dit où arrive chaque côté :

| Côté de p | À l'horizontale | À la verticale | Longueur à l'écran |
| --- | --- | --- | --- |
| 210px | -53,76px | 200,49px | 207,57px |
| 60px | -30,76px | -0,07px | 30,76px |

- Le grand côté ne raccourcit presque pas, et penche de 15,01° par rapport à la verticale.
- Le petit côté perd presque la moitié de sa longueur, et finit horizontal, à 0,1px près.

La barre est donc un parallélogramme, aux bouts horizontaux de 30,76px de large, qui va de y = 49,72 à 250,28.

Un simple angle ne peut pas faire ça : il garde les angles droits et les 60px. En 3D, une seule déclaration tourne la boîte, la serre et la penche.

### 7. Sur la cible

Les anneaux font 90 × 120px. Ils commencent en (75 ; 50) et (235 ; 130). Leurs trous font 30 × 60px. La barre va de y = 50 à 250. Je mesure une largeur de 31,06px le long d'une rangée, et des côtés penchés de 15,0°.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change autant.

- Les 13 tours économisent des caractères. L'angle qui reste a besoin de décimales : avec `4.32rad`, le code prend 167 caractères, et 256 pixels changent. En degrés, `-113deg` prend 166 caractères, et 551 pixels changent.
- Le signe de l'angle compte. Avec `-86rad` (165 caractères aussi), la barre ne fait que 107,74px de haut, et 7 262 pixels changent.
- L'axe a besoin de ses nombres à deux chiffres. Avec `3 5-8 86rad` (162 caractères), les bouts de la barre penchent de 3,3°, et 823 pixels changent.
- Un simple angle est plus court, mais il dessine autre chose. Avec `rotate:105deg` (157 caractères), la bande a la bonne pente mais reste un rectangle, de 60px d'épaisseur, et 6 958 pixels changent.
- Le même aplatissement peut s'écrire avec une matrice. Avec `transform:matrix(-.256,.955,-.513,0,0,0)`, la même image prend 184 caractères.
- Le signe moins sépare deux nombres. Avec un espace devant, `45 -68`, la même image prend 166 caractères.
- `&>*` prend un caractère de moins que `body`, pour la même image. Avec `&` seul (163 caractères), body reçoit aussi la bordure : un cadre blanc apparaît, les formes se déplacent, et 61 490 pixels changent.
- La bordure est écrite une fois pour trois éléments. Avec `p,img` à la place du `*` intérieur, la même image prend 169 caractères.
- `2in` doit seulement être assez grand. Avec `45px`, le rayon exact, la même image prend 166 caractères.
- `32q` est arrondi à 30px, vers le bas. Avec `30px`, la même image prend 166 caractères.
- Les marges restent sur une seule image. Sans l'attribut, et avec les marges dans la règle `img` (159 caractères), les deux images ne tiennent plus sur une ligne : la seconde passe sous la première, et 14 587 pixels changent.
- La page n'a pas de doctype, les longueurs peuvent donc se passer d'unité. Avec `px` partout où il manque, la même image prend 181 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 175 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 146 pixels diffèrent de la cible de plus de 8 sur un canal.

- 64 sont aux deux bouts de la barre, sur les rangées y = 49 et y = 250. La barre fait 200,56px de haut, et dépasse de 0,28px en haut et en bas.
- Les 1 082 autres sont le long des côtés penchés et des parties rondes des anneaux, à moins de 1px du bord.

La page est plus haute que le canevas. Si votre navigateur affiche une barre de défilement qui prend de la largeur, p rétrécit : avec une page moins large de 15px, la barre perd 14,32px de hauteur. Avec un doctype, les longueurs sans unité sont ignorées, et 26 976 pixels changent. Même en ajoutant `px`, la barre finit 4px plus bas, et 1 154 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
