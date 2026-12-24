---
title: "Deux paragraphes sur un même point : quatre carrés penchés en 130 caractères"
ref: 2025-12-26
permalink: /fr/2025/12/26/deux-paragraphes-sur-un-meme-point/
description: "Comment deux paragraphes vides sur un même point, avec deux ombres chacun et un miroir, deviennent les quatre carrés penchés de la cible CSS Battle du 26 décembre 2025."
target: /assets/targets/2025-12-26.png
target_url: https://cssbattle.dev/play/xUfql84OBialk8b35bUv
colors: ["#a82973", "#eec8ea"]
player: selenit
chars: 130
score: 715.87
match: 100
code: |
  <p><dl><p><style>p{margin:192;box-shadow:5q -42q 0 32q,-93q 25px 0 32q;rotate:80deg;color:EEC8EA}*+*{background:#A82973;scale:-1 1
---

La cible du 26 décembre montre quatre carrés rose pâle sur un fond fuchsia, en deux rangées de deux. Chacun est penché de 10 degrés, et le côté droit est l'image miroir du côté gauche. Ilya Streltsyn place deux paragraphes vides sur le même point. Chacun dessine deux carrés avec ses ombres, et un miroir sépare les deux paires.

Les **Couleurs pédagogiques** montrent quel paragraphe dessine quels carrés.

{% include animations/2025-12-26.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* premier p, dans body */
<dl>                            /* ferme le premier p */
<p>                             /* second p, dans dl */
<style>
p {
  margin: 192;                  /* les deux p au point (200 ; 192) */
  box-shadow:
    5q -42q 0 32q,              /* un carré */
    -93q 25px 0 32q;            /* l'autre carré */
  rotate: 80deg;                /* le p et ses ombres */
  color: EEC8EA;                /* la couleur des ombres */
}
* + * {                         /* body et dl */
  background: #A82973;
  scale: -1 1;                  /* un miroir horizontal */
```

## Comment ça marche

### 1. Un p dans body, un p dans dl

Un `<dl>` ne peut pas être dans un paragraphe : il ferme donc le premier p. Le second p s'ouvre ensuite dans dl, et le `<style>` se retrouve dedans. La page est :

- body
  - premier p
  - dl
    - second p

### 2. Deux boîtes sur le même point

Les deux p sont vides : ils mesurent 0 × 0px.

À gauche, la marge de 8px que body a par défaut et les 192px du p s'additionnent : 8 + 192 = 200, le milieu du canevas.

En haut, les marges ne s'additionnent pas. Elles fusionnent, et seule la plus grande compte : 192px. dl n'a pas de hauteur, et les marges du premier p fusionnent aussi avec celles du second. Je mesure donc les deux p au même endroit : x = 200, y = 192.

### 3. Une ombre sans boîte

L'ombre d'une boîte de 0 × 0px n'a pas de taille non plus. La quatrième valeur, l'étalement, l'agrandit de 32q de chaque côté. `1q` est un quart de millimètre, soit 0,945px : `32q` fait donc 30,24px, et chaque ombre est un carré de 60,47px. Le flou vaut 0, les bords sont donc nets.

Les deux premières valeurs éloignent le centre de chaque carré du point :

| ombre | vers la droite | vers le bas |
| --- | --- | --- |
| `5q -42q` | 4,72px | -39,69px |
| `-93q 25px` | -87,87px | 25px |

Aucune couleur n'est écrite dans les ombres. Elles prennent celle du texte, `EEC8EA`.

### 4. La rotation

`rotate:80deg` fait tourner chaque p autour de son centre, qui est le point (200 ; 192). Les ombres tournent avec lui. Le centre du premier carré arrive en (239,90 ; 189,76), et celui du second en (160,12 ; 109,80).

Les carrés tournent aussi de 80°. Un carré garde le même aspect après un quart de tour : 80° ressemble donc à 80 − 90 = −10°, soit 10° vers la gauche.

### 5. Les miroirs

`*+*` vise tout élément qui en suit un autre, dans le même parent. Ici, c'est body, qui suit head, et dl, qui suit le premier p. Les deux reçoivent `scale:-1 1`, un miroir horizontal.

body et dl vont de x = 8 à x = 392. Leur milieu est x = 200, sur la même verticale que le point. Un miroir laisse donc le point en place, et ne retourne que les carrés autour de lui.

- Le premier p est seulement dans body. Il est retourné une fois, et ses carrés penchent à droite.
- Le second p est dans dl, et dl est dans body. Il est retourné deux fois, donc remis à l'endroit, et ses carrés penchent à gauche.

| | centre des carrés | inclinaison |
| --- | --- | --- |
| second p | (160,12 ; 109,80) et (239,90 ; 189,76) | −10° |
| premier p | (239,88 ; 109,80) et (160,10 ; 189,76) | 10° |

Sur la cible, je mesure quatre carrés de 60px, penchés de 10°, avec des centres à x = 159,7 et 239,7, et à y = 109,7 et 189,7.

### 6. Le fond

html n'a pas de fond, celui de body couvre donc tout le canevas. dl reçoit le même fond, mais sa hauteur est de 0 : il ne peint rien.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle dessine les quatre carrés. Sans les miroirs (119 caractères), les deux p dessinent les deux mêmes carrés, et 8 094 pixels changent.
- `*+*` met le fond et le miroir dans la même règle. Avec `body,dl`, la même image prend 134 caractères. Avec le miroir sur dl seulement, `*+*{background:#A82973}dl{scale:-1 1`, le code prend 133 caractères : les deux p échangent leurs places, et 504 pixels changent, de 11 niveaux sur 255 au plus.
- `<dl>` est une balise courte, sans marge ni padding à gauche. `<div>` donne la même image en 131 caractères. `<ul>` est aussi court que `<dl>`, mais il a un padding de 40px à gauche : le second p se décale de 40px vers la droite, et 9 462 pixels changent.
- Sans `<dl>` (126 caractères), c'est le second p lui-même qui suit le premier. Il est retourné avant sa propre rotation, et non après. Ses carrés arrivent ailleurs, et 11 319 pixels changent.
- `margin:192` donne à la fois la position horizontale et la position verticale, avec un seul nombre.
- `80deg` prend un caractère de moins que `-10deg`. Avec `-10deg`, les décalages deviennent `42q 5q` et `-25px -93q`, et la même image prend 131 caractères.
- La couleur est écrite une seule fois, dans `color`. Avec `#EEC8EA` à la fin de chaque ombre à la place, la même image prend 131 caractères.
- `EEC8EA` n'a pas de `#` : le mode quirks l'accepte dans `color`. Avec le `#`, la même image prend 131 caractères.
- Avec les deux couleurs dans la balise, `<body bgcolor=A82973 text=EEC8EA>`, la même image prend 131 caractères.
- `q` prend un caractère de moins que `px`. Avec `5px -40px 0 30px,-88px 25px 0 30px`, le code prend 135 caractères, et 1 295 pixels changent le long des bords des carrés.
- `margin:192` n'a pas d'unité : le mode quirks lit la valeur en pixels. Avec `px`, la même image prend 132 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 139 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 086 pixels diffèrent de la cible. Tous sont à moins de 1px du bord d'un carré.

La page fait 484px de haut, elle peut donc défiler. Mon rendu cache la barre de défilement. Avec une barre de 15px, la fenêtre ne fait plus que 385px de large, et son milieu se déplace. Les carrés du premier p arrivent 15px plus à gauche, et 9 024 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, la marge et la couleur sont ignorées : les p font 384px de large, leurs ombres sont noires, et 39 122 pixels changent. Avec en plus `192px` et `#EEC8EA`, 420 pixels changent encore, de 24 niveaux au plus. Le juge de CSS Battle donne 100 % au code officiel.
