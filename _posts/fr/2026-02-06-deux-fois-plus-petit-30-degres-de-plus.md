---
title: "Deux fois plus petit, 30 degrés de plus : trois carrés en 121 caractères"
ref: 2026-02-06
permalink: /fr/2026/02/06/deux-fois-plus-petit-30-degres-de-plus/
description: "Comment trois boîtes emboîtées, une bordure et un rayon dessinent les trois carrés de plus en plus petits de la cible CSS Battle du 6 février 2026."
target: /assets/targets/2026-02-06.png
target_url: https://cssbattle.dev/play/Bq3gJessO8ahJzas8h5Y
colors: ["#37b4bd", "#fae29e"]
player: eguiluz
chars: 121
score: 726.24
match: 100
code: |
  <p><style>*{background:#37b4bd;margin:55%40%0;border:5ch solid#fae29e;*{*{margin:-43 140}scale:.5;offset:0-50vw ray(60deg
---

La cible du 6 février montre trois carrés beiges en colonne, sur un fond bleu sarcelle. Le plus grand est en bas, contre le bord du canevas. Les deux autres, au-dessus, sont penchés, et les côtés de chacun sont deux fois plus courts que ceux du carré d'en dessous. David Eguiluz les dessine avec trois boîtes emboîtées : html, body et un paragraphe. Une seule règle réduit une boîte de moitié et la tourne de 30 degrés. Elle compte une fois pour body, et deux fois pour le paragraphe qu'il contient.

La **Vue large** montre d'où partent les boîtes, en partie hors du canevas. Avec les **Couleurs pédagogiques**, chaque boîte a sa couleur.

{% include animations/2026-02-06.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* le petit carré */
<style>
* {                             /* html, body et p */
  background: #37b4bd;          /* celui de html couvre le canevas */
  margin: 55% 40% 0;            /* 220px et 160px pour html, 0 pour body */
  border: 5ch solid #fae29e;    /* 40px */
  * {                           /* body et p */
    * {                         /* p seulement */
      margin: -43 140;
    }
    scale: .5;
    offset: 0 -50vw ray(60deg   /* le rayon part 200px plus haut */
```

## Comment ça marche

### 1. Trois boîtes emboîtées, trois règles

Le `<p>` est dans body, qui est dans html. Le `<style>` est dans le p, et il n'est pas affiché. Chaque niveau d'imbrication laisse une boîte de côté :

- `*` désigne tout : html, body et p reçoivent le fond, la marge et la bordure.
- Le `*` placé dedans veut dire `* *`, un élément dans un autre. body et p reçoivent `scale` et `offset`.
- Le troisième veut dire `* * *`. Parmi les boîtes affichées, il ne reste que p : il reçoit sa propre marge.

### 2. html : le grand carré

Une marge en % se calcule sur la largeur du conteneur, même pour la marge du haut. Pour html, ce sont les 400px du canevas :

- 55 % font 220px en haut.
- 40 % font 160px de chaque côté. Il reste 400 - 160 - 160 = 80px pour la boîte.

Dans mon Chrome, `5ch` vaut 40px. Les bordures de gauche et de droite prennent 40 + 40 = 80px, il ne reste donc rien entre elles : la boîte est pleine. Elle va de y = 220 à y = 380, et le canevas la coupe à y = 300. On voit un carré de 80px.

Le fond de html couvre tout le canevas. Ceux de body et de p sont cachés sous leurs propres bordures.

### 3. body et p : deux autres carrés de 80px

body a la même marge, mais son conteneur est l'intérieur de html, qui fait 0px de large. 55 % et 40 % de 0 font 0. body commence donc juste à l'intérieur des bordures de html, en (200 ; 260).

p reçoit `-43 140` à la place. La page n'a pas de doctype, elle est donc en mode quirks, et une marge sans unité est en px. p commence 140px à droite de l'intérieur de body, et 43px plus haut.

p fait 80px de haut : deux bordures de 40px autour de rien. Avec ses marges, il prend 80 - 43 - 43 = -6px dans body, l'intérieur de body fait donc 0px de haut. body aussi n'est que bordures. Sans `scale` ni `offset`, je mesure deux boîtes de 80 × 80px : body en (200 ; 260) et p en (380 ; 257).

### 4. Un rayon qui part 200px plus haut

`offset` place une boîte sur un chemin. Ici, il a deux parties :

- `0-50vw` est le point de départ : 0 en largeur, et -50vw, soit -200px, en hauteur. D'après mes mesures, il se compte depuis le coin haut gauche de la boîte du parent, bordures comprises.
- `ray(60deg` est une ligne droite qui part de ce point. 0deg pointe vers le haut, 60deg pointe donc vers le haut et la droite.

Aucune distance n'est donnée, elle vaut donc 0 : le centre de la boîte est placé au départ du rayon. Le rayon ne donne donc qu'un point de départ et un angle. Par défaut, la boîte tourne pour que son axe horizontal suive le chemin. Cet axe pointe à 90deg sur l'échelle du rayon, la boîte tourne donc de 60 - 90 = -30°, vers la gauche.

### 5. body : la moitié du chemin

Pour body, le coin de html est en (160 ; 220), le rayon part donc de (160 ; 20). Sans `scale`, le centre de body arrive exactement là.

`scale:.5` s'applique autour du centre de body, qui est en (240 ; 300) dans la page. Il réduit aussi de moitié le déplacement fait par `offset`. Le centre s'arrête donc à mi-chemin entre (240 ; 300) et (160 ; 20), soit en (200 ; 160). body devient un carré de 40px, tourné de -30°, juste au-dessus du grand.

### 6. p : la même règle, deux fois

p subit la même chose dans body : deux fois plus petit, à mi-chemin d'un point situé 200px au-dessus du coin de body, et tourné de -30°. Puis body emporte p avec lui, et tout recommence :

- Taille : 80 × 0,5 × 0,5 = 20px.
- Angle : -30 - 30 = -60°. Un carré tourné de -60° a le même aspect qu'un carré tourné de 30° dans l'autre sens.
- Centre : je mesure (199,94 ; 89,89), presque à x = 200, le milieu du canevas. Les valeurs -43 et 140 sont là pour ça.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une seule bordure dessine les trois carrés. Aucune largeur et aucune hauteur n'est écrite.
- Les marges en % disparaissent d'elles-mêmes dans body. Avec `margin:220 160 0` (123 caractères), html reste en place, mais body reçoit aussi 220 et 160px, et 4 223 pixels changent.
- `offset` déplace et tourne en une seule déclaration. Avec `margin:-21.5 70-59` pour p, et `rotate:-30deg;translate:-50%-175%` à la place de `offset`, les trois boîtes arrivent aux mêmes endroits, en 135 caractères. 90 pixels changent quand même, autour du petit carré.
- La marge de p fait deux choses. Sans `*{margin:-43 140}` (104 caractères), body grandit aussi des 80px de p et devient un rectangle, et 3 462 pixels changent.
- Le deuxième `*` laisse html de côté. Avec `&{` à la place (121 caractères), html est lui aussi réduit et tourné, et 10 184 pixels changent.
- `scale` et `offset` viennent après la règle imbriquée : `ray(60deg` termine ainsi le code et se passe de `)`. Avec la règle imbriquée en dernier, il faut un `)` : la même image prend 122 caractères.
- `5ch` fait un caractère de moins que `40px`, et `-50vw` un de moins que `-200px`. Avec l'un ou l'autre en px, la même image prend 122 caractères.
- Le signe moins se passe d'espace devant lui. Avec `0 -50vw`, la même image prend 122 caractères.
- Un `%` se passe d'espace après lui. Avec `55% 40% 0`, la même image prend 123 caractères.
- En mode quirks, les marges se passent d'unité. Avec `-43px 140px`, la même image prend 125 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>`, la même image prend 132 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 1 531 pixels s'écartent de la cible, avec la même règle que dans les notes de golf. Ils sont tous à moins de 10px du bord d'un carré : les couleurs de l'image cible y varient un peu, pas celles de mon rendu. Les carrés eux-mêmes sont aux mêmes endroits : mesurés sur la cible, leurs centres sont à moins de 0,3px des miens dans chaque direction.

Les couleurs unies sont aussi un peu différentes : `#37b4bd` et `#fae29e` sur mon rendu, `#38b4be` et `#fae19e` dans la cible.

La page fait 380px de haut, plus que le canevas. Si votre navigateur affiche des barres de défilement qui prennent de la place, les carrés se déplacent : avec des barres de 15px, ils sont 6px plus à gauche et environ 8px plus haut. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
