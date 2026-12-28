---
title: "L'encoche est le coin d'un × : une dent jaune en 125 caractères"
ref: 2024-11-05
permalink: /fr/2024/11/05/l-encoche-est-le-coin-d-un-x/
description: "Comment un point, quatre de ses ombres et le coin d'un × de la ligne suivante dessinent la forme jaune de la cible CSS Battle du 5 novembre 2024."
target: /assets/targets/2024-11-05.png
target_url: https://cssbattle.dev/play/e4y3zJu9OIFOX0tty0v2
colors: ["#61a750", "#fade8b"]
player: gabriele19
chars: 125
score: 721.52
match: 100
code: |
  <center>· _×<body bgcolor=61A75 text=FADE8B style=text-shadow:5vw+0,-5vw+0,10q+40q,-10q+40q,-350q+22q#62A84F;font:899q/.278'>
---

La cible du 5 novembre montre une forme jaune pâle sur un fond vert. Elle ressemble à une dent : un haut large et arrondi, un bas un peu plus étroit, et une petite encoche au milieu du bord inférieur. Gabriele tape un seul point dans une police énorme, et le copie quatre fois avec des ombres de texte. L'encoche vient d'un autre caractère, un ×. Il est sur la ligne suivante, hors du canevas, et seul le coin de son ombre verte revient couper la forme.

La **Vue large** montre où se trouve vraiment le ×. Avec les **Couleurs pédagogiques**, on voit son ombre verte, presque de la même couleur que le fond.

{% include animations/2024-11-05.html lang=page.lang %}

## Le code, aéré

```css
<center>                      /* centre le point */
· _×                          /* ligne 1 : le point, ligne 2 : _ et × */
<body
  bgcolor=61A75               /* lu comme #61A750 : le canevas */
  text=FADE8B                 /* les lettres, et quatre ombres */
  style=
    text-shadow:
      5vw+0,                  /* 20px à droite */
      -5vw+0,                 /* 20px à gauche */
      10q+40q,                /* 9,4px à droite, 37,8px plus bas */
      -10q+40q,               /* 9,4px à gauche, 37,8px plus bas */
      -350q+22q#62A84F;       /* vert : 330,7px à gauche, 20,8px plus bas */
    font:899q/.278'           /* lettres de 849,4px, lignes de 236,1px */
>
```

Cette version sert seulement à lire. Dans le vrai code, la valeur de `style` n'a ni espace ni retour à la ligne.

## Comment ça marche

Le dessin dépend de la police. Le code n'en nomme aucune, et mon Chrome prend alors Times, qui ne donne pas la cible. Avec Liberation Serif, une police libre, j'obtiens la forme. J'ai donc tout mesuré avec cette police, et l'animation la montre aussi.

### 1. La balise body arrive en dernier

`<center>` est la première balise de la page. Le navigateur ouvre body tout seul pour l'y mettre. Quand il lit `<body …>` plus loin, body existe déjà : il lui ajoute seulement les attributs. J'ai vérifié dans la page : il y a un seul body, avec les trois attributs, et center est dedans.

`bgcolor` et `text` sont de vieux attributs. Ils se passent de `#`, et `bgcolor` ajoute le chiffre qui manque : `61A75` devient `#61A750`.

### 2. Un point de 100px

1q fait un quart de millimètre, soit 0,945px. `899q` fait donc 849,4px. À cette taille, le point médian `·` est un disque de 100,4px de large. `<center>` le met au milieu : il va de x = 149,8 à 250,2, et de y = 80,6 à 181.

### 3. Quatre copies

Une ombre de texte sans couleur prend celle du texte. Les quatre premières sont jaunes :

| ombre | sur le côté | vers le bas | ce qu'elle fait |
| --- | --- | --- | --- |
| 1 et 2 | 20px de chaque côté | 0 | le haut, 140px de large |
| 3 et 4 | 9,4px de chaque côté | 37,8px | le bas, 119px de large |

Le bord du haut est fait de trois disques, espacés de 20px. Entre deux disques, il ne descend que de 1px, il a donc l'air plat. Les ombres 1 et 2 seules laisseraient un creux de 4,2px. Le point le remplit.

### 4. Une deuxième ligne, hors du canevas

body garde ses marges par défaut de 8px, il reste donc 384px pour le texte. Le point en prend 282,9. `_×` aurait besoin de 903,8px : il passe à la ligne suivante, au niveau de l'espace. Cette ligne est plus large que sa boîte, elle n'est donc pas centrée. Elle commence au bord gauche, à x = 8.

Aucun des deux caractères n'est visible :

- le trait bas est dessiné de y = 715 à 757, loin sous le canevas ;
- il fait 424,7px de large et pousse donc le × vers la droite. Le × est dessiné de x = 500 à 845, hors du canevas lui aussi. Ses quatre ombres jaunes également : elles ne vont que 20px plus à gauche, au maximum.

### 5. L'ombre verte ramène un coin

La cinquième ombre a sa propre couleur, `#62A84F`. Elle est à un niveau du fond sur chaque canal, on ne la voit donc pas sur le canevas. Elle déplace le × de 330,7px vers la gauche et de 20,8px vers le bas.

Le × est fait de deux barres à 45 degrés, aux bouts carrés. Le bout de la barre en haut à gauche a un coin qui pointe vers le haut. Dans l'ombre, ce coin est à x = 200 et y = 213,5 : juste au milieu, 5,3px au-dessus du bas de la forme.

Le point et le trait bas ont aussi une ombre verte. Celle du point est hors du canevas, à gauche, et celle du trait bas reste en dessous.

### 6. Pourquoi la dernière ombre est au-dessus

Dans une liste d'ombres, la première est peinte au-dessus des autres, et toutes passent sous les lettres. La verte est la dernière, elle devrait donc être sous les jaunes.

Mais Chrome peint une ligne après l'autre : d'abord le point et ses ombres, puis `_×` et les leurs. J'ai vérifié avec une ombre bleue, remontée jusqu'à toucher le point. Sur la deuxième ligne, l'ombre du × couvre le point. Avec tout sur une seule ligne, elle passe dessous.

### 7. Face à la cible

| | mon rendu | cible |
| --- | --- | --- |
| partie haute, x | 130 à 270 | 130 à 270 |
| bord du haut, y | 81 | 81 |
| partie basse, x | 140 à 260 | 140 à 260 |
| bord du bas, y | 219 | 219 |
| haut de l'encoche, y | 214 | 212 |
| encoche à y = 217, x | 196 à 204 | 196 à 204 |

Sur la cible, l'encoche a des côtés arrondis et une pointe fine. Le coin du × a des côtés droits. La différence se joue sur les deux derniers pixels, en haut.

## Notes de golf

J'ai fait ces rendus avec Liberation Serif, sauf mention contraire. « La même image » veut dire qu'aucun pixel ne change, par rapport au code officiel. Un pixel compte comme changé quand un de ses canaux bouge de plus de 8.

- L'encoche coûte 20 caractères : ` _×` et la cinquième ombre. Sans eux (105 caractères), 40 pixels changent. Les deux disques du bas ne laissent alors qu'un creux de 0,9px.
- Le trait bas pousse le × en un seul caractère. Deux espaces insécables ont la même largeur, et donnent la même image en 126 caractères. Sans rien à sa place (124 caractères), le × arrive sur le canevas, et 19 965 pixels changent.
- L'espace fait le retour à la ligne. Avec `<br>`, la même image prend 128 caractères. Avec `·_×` (124 caractères), tout est sur une ligne qui commence à x = 8 : la forme part à gauche, l'encoche disparaît, et 14 281 pixels changent.
- `<center>` est court. Avec `text-align:center` dans `style`, la même image prend 135 caractères. Sans l'un ni l'autre (117 caractères), la forme est 50,6px trop à gauche, et 14 281 pixels changent.
- Les `+` évitent les guillemets autour de `style`. Un `+` commence un nouveau nombre, là où un espace terminerait l'attribut. Avec des espaces et des guillemets, la même image prend 127 caractères. Avec des espaces et sans guillemets (125 caractères), le style s'arrête à `text-shadow:5vw`, les lettres sont minuscules, et 16 106 pixels changent.
- Le jaune est écrit une seule fois. Avec `#FADE8B` en plus dans chacune des quatre ombres, la même image prend 153 caractères.
- `text` gagne un caractère : avec `color:FADE8B;` dans `style`, la même image en prend 126.
- `bgcolor` se passe de son dernier 0. Avec `61A750`, la même image prend 126 caractères. Avec un `#` devant les deux couleurs, elle en prend 127.
- Les attributs remplacent une feuille de style. Avec `<style>&{`, des espaces, les mêmes couleurs en CSS et rien de fermé à la fin, la même image prend 127 caractères.
- L'apostrophe de la fin ouvre une chaîne qui ne se ferme jamais : c'est un nom de police vide. `font` a besoin d'un nom. Sans lui (124 caractères), toute la déclaration est ignorée, et 16 343 pixels changent. Une lettre ne peut pas toucher `.278`, mais elle peut toucher un `%` : avec `27.8%a`, la même image prend 126 caractères.
- `font` règle deux choses à la fois. Avec `font-size:899q;line-height:.278` à la place, le code prend 141 caractères. Celui-ci, je l'ai comparé avec Times des deux côtés, puisqu'il ne nomme pas de police : c'est la même image.
- La hauteur de ligne met le point à sa place. Sans `/.278` (120 caractères), les lettres commencent bien plus bas, il n'y a plus de jaune sur le canevas, et 16 039 pixels changent.
- `5vw` prend un caractère de moins que `20px`, deux fois. Avec `20px`, la même image prend 127 caractères.
- Pas d'espace avant le `#` du vert. Avec les guillemets et cet espace, le code prend 128 caractères au lieu de 127.
- body n'est jamais fermé. Avec `</body>`, la même image prend 132 caractères. Mais le dernier `>` est nécessaire : sans lui (124 caractères), la balise n'est jamais finie, et tout le canevas est blanc.

## Si vous l'essayez chez vous

La cible est une image JPEG, je ne compte donc un pixel comme différent que si un canal s'écarte de plus de 20.

Dans mon Chrome (version 159 au moment d'écrire, sur un Mac), le code officiel utilise Times, et 5 102 pixels diffèrent. Le point fait 98px de large, et il est 13px trop à gauche. Le coin du × est à y = 240, sous la forme, il n'y a donc pas d'encoche. Avec Times New Roman, 3 903 pixels diffèrent : le point ne fait que 87px de large, et le × ne touche pas la forme non plus.

Avec Liberation Serif, 499 pixels diffèrent. 481 d'entre eux sont à 2px au plus des bords de la forme, et les 18 autres à moins de 7px.

Un doctype ne change rien ici : toutes les longueurs ont leur unité, et j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
