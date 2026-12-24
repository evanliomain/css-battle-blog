---
title: "Les anneaux de html ratent le canevas : une lettre B en 139 caractères"
ref: 2026-02-13
permalink: /fr/2026/02/13/des-anneaux-qui-ratent-le-canevas/
description: "Comment un seul fond, partagé par html et body, dessine la cible CSS Battle du 13 février 2026, une lettre B, avec des anneaux qui tombent hors du canevas."
target: /assets/targets/2026-02-13.png
target_url: https://cssbattle.dev/play/Qf6DKBFTnMa8GQdpRTgc
colors: ["#0098d1", "#2f434e"]
player: emohdaziz
chars: 139
score: 706.34
match: 100
code: |
  <style>*{*{margin:40 115;border-left:solid 53Q#0098d1}background:5in -9%/171%54.3%radial-gradient(1Q at 0,#2f434e 21Q,#0098d1 0 53Q,#2f434e
---

La cible du 13 février montre une lettre B en morceaux, en bleu sur un gris-bleu foncé : une barre droite à gauche, et deux demi-anneaux à droite, qui ne la touchent pas. Mohamed Ali fait la barre avec la bordure gauche de body, et les demi-anneaux avec un fond répété. html a aussi ce fond, pour la couleur sombre, et ses anneaux sont bien là. Mais ils tombent tous hors du canevas.

La **Vue large** montre les anneaux qui ratent le canevas. Avec les **Couleurs pédagogiques**, body et html ont des couleurs différentes.

{% include animations/2026-02-13.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                  /* html et body */
  * {                                /* body seulement */
    margin: 40 115;                  /* une boîte de 170 × 220, en (115 ; 40) */
    border-left: solid 53Q #0098d1;  /* la barre, 50px de large */
  }
  background:
    5in -9% / 171% 54.3%             /* position / taille de la tuile */
    radial-gradient(1Q at 0,         /* centré sur le bord gauche */
      #2f434e 21Q,                   /* sombre jusqu'à 19,84px */
      #0098d1 0 53Q,                 /* bleu jusqu'à 50,08px */
      #2f434e                        /* sombre à nouveau */
```

## Comment ça marche

### 1. Deux étoiles, deux boîtes

Le `*` extérieur désigne tous les éléments, html et body compris. Le `*` imbriqué veut dire « tout élément placé dans un autre ». html n'est dans rien : c'est donc body qui reçoit les marges et la bordure, et pas html.

Le `background` vient après le bloc imbriqué, mais il appartient toujours au `*` extérieur. html et body l'ont donc tous les deux.

### 2. La barre est une bordure

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px dans `margin`. Dans ce mode, body remplit aussi la hauteur de la fenêtre, moins ses marges. body fait 400 - 115 - 115 = 170px de large et 300 - 40 - 40 = 220px de haut.

Sa bordure gauche fait `53Q`, soit 50,08px. Mon Chrome l'arrondit à 50px. La barre va de x = 115 à x = 165, et il reste 120px pour l'intérieur de body.

### 3. Une tuile avec un demi-anneau

Le fond est dimensionné et placé dans l'intérieur de body, sans la bordure : 120 × 220. Une tuile fait 171 % de 120 = 205,2px de large, et 54,3 % de 220 = 119,46px de haut.

`at 0` met le centre du dégradé sur le bord gauche de la tuile, à mi-hauteur. La couleur est sombre jusqu'à 19,84px, bleue jusqu'à 50,08px, puis sombre. La moitié gauche de l'anneau serait hors de la tuile, seule la moitié droite est donc dessinée.

`1Q` est le rayon du dégradé, moins de 1px. Les arrêts sont des longueurs, ils peuvent donc aller plus loin que lui. La dernière couleur n'a pas de position : elle serait à 100 %, c'est-à-dire à ce tout petit rayon. Un arrêt ne peut pas passer avant le précédent, elle est donc repoussée à `53Q`, et le bord est net.

### 4. Aller trop loin, revenir de deux tuiles

Sur la cible, les demi-anneaux commencent en x = 235, 70px après la barre. Le code dit `5in`, soit 480px. C'est bien après body. Mais un fond se répète dans les deux sens, il y a donc une tuile tous les 205,2px. Deux tuiles plus à gauche, une copie commence à 480 - 2 × 205,2 = 69,6px.

La copie suivante à gauche est hors de body, anneau compris. Celle d'après à droite aussi.

### 5. Deux tuiles font deux boucles

Pour une position en %, le navigateur prend une part de la place laissée par la tuile : 220 - 119,46 = 100,54px. `-9%` de cette place, c'est -9,05px : la tuile remonte un peu. Le centre du premier demi-anneau est en y = 90,68.

La tuile du dessous apporte le deuxième demi-anneau, 119,46px plus bas, en y = 210,14. Les anneaux au-dessus et en dessous de ces deux-là sont entièrement hors de body.

### 6. Les anneaux qui ratent le canevas

Le fond de html couvre tout le canevas. Le code est le même, mais html fait 400 × 300, sa tuile fait donc 684 × 162,9. Ses anneaux commencent en x = 480, après le bord droit. Une tuile plus à gauche, ils commencent à 480 - 684 = -204 et finissent vers x = -154, avant le bord gauche.

Sur le canevas, html ne montre donc que la couleur sombre. J'ai vérifié en donnant d'autres couleurs à html : les 82 600 pixels autour de body prennent tous la couleur du dernier arrêt.

C'est à ça que sert `5in`. Avec `74Q`, soit 69,92px, les demi-anneaux de body restent en place, à un tiers de pixel près. Mais html dessine les siens en x = 69,92, et deux demi-anneaux en trop apparaissent derrière la barre.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Un seul fond pour deux éléments évite d'écrire à part la couleur sombre de la page. Si seul html ou seul body l'a, le navigateur s'en sert pour tout le canevas, et body n'a pas de demi-anneaux à lui : il ne reste que la barre.
- Le bloc imbriqué vient en premier. Avec le `background` d'abord, la même image prend 140 caractères : le bloc n'a plus besoin de son `}`, mais il faut la `)` du dégradé et un `;`.
- Le `*` imbriqué fait trois caractères de moins que `body`.
- `5in` fait un caractère de moins que `70px`, et deux de moins que `480px`. `70px` ramène aussi les anneaux de html sur le canevas, et 6 973 pixels changent. `480px` donne la même image.
- `1Q` fait quatre caractères de moins que `circle`. Et avec `circle`, la dernière couleur arrive en fondu jusqu'au coin le plus éloigné de la tuile, sauf si on lui ajoute un ` 0`. La même image prend alors 145 caractères.
- Le `0` de `#0098d1 0 53Q` veut dire « juste après l'arrêt précédent ». Il fait deux caractères de moins que `21Q`.
- `53Q` fait un caractère de moins que `50px`, et il sert deux fois : pour la barre et pour le bord extérieur de l'anneau.
- `-9%` fait un caractère de moins que `-9px`, et aucun pixel ne change de plus de 8 entre les deux.
- Un `%` peut toucher la valeur suivante : `171%54.3%radial-gradient` économise deux espaces. Un `#` peut toucher la longueur qui le précède, comme dans `53Q#0098d1`.
- L'espace de `5in -9%` doit rester. Sans lui, `5in-9` se lit comme un seul nombre avec une drôle d'unité, et tout le fond est perdu.
- En mode quirks, les marges se passent d'unité. Avec `px` sur les deux, la même image prend 143 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>`, la même image prend 149 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 657 pixels s'écartent de plus de 8 niveaux de la cible. La barre et les aplats sont exacts. 122 de ces pixels sont dans la colonne x = 234 : les demi-anneaux commencent en 234,6 dans le code, et en 235 sur la cible. Les 535 autres sont le long des courbes. Sur la cible, les centres des demi-anneaux sont en y = 90 et y = 210, et le code les place en 90,68 et 210,14. Quand je donne à body les positions exactes (`70px -10px/100%120px`), il reste 222 pixels, tous le long des courbes. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
