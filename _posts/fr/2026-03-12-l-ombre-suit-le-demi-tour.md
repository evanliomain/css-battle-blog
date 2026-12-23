---
title: "L'ombre suit le demi-tour : un S carré en 116 caractères"
ref: 2026-03-12
permalink: /fr/2026/03/12/l-ombre-suit-le-demi-tour/
description: "Comment html et deux paragraphes vides partagent une seule règle pour donner la cible CSS Battle du 12 mars 2026 : un S carré, blanc bleuté sur fond vert."
target: /assets/targets/2026-03-12.png
target_url: https://cssbattle.dev/play/HKEbDTGtUxVjAl4PvT8p
colors: ["#eff8fe", "#48bf7d"]
player: selenit
chars: 116
score: 732.41
match: 100
code: |
  <p><p><style>&,p{border:solid 5vw;color:48BF7D;box-shadow:5cm -63q 0 52q;background:#19E1;*{margin:60 55;+*{scale:-1
---

La cible du 12 mars montre un grand S carré, blanc bleuté sur un fond vert. Ilya Streltsyn ne dessine pas le S. html et deux paragraphes vides partagent une seule règle, avec une bordure verte et une grande ombre verte. Un demi-tour envoie ensuite une des deux ombres dans le coin opposé. Le S est ce qui reste du fond.

La **Vue large** montre les ombres hors du canevas, et les **Couleurs pédagogiques** indiquent à quelle boîte appartient chacune.

{% include animations/2026-03-12.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                           /* deux paragraphes, le style est dans le second */
<style>
&, p {                           /* html et les deux paragraphes */
  border: solid 5vw;             /* 20px, de la couleur du texte */
  color: 48BF7D;                 /* vert, sans le # */
  box-shadow: 5cm -63q 0 52q;    /* à droite, en haut, sans flou, plus grande ; verte aussi */
  background: #19E1;             /* un bleu à 6,7 % */
  * {                            /* tout ce qui est dans html */
    margin: 60 55;
    + * {                        /* un élément qui en suit un autre */
      scale: -1                  /* un demi-tour */
```

## Comment ça marche

### 1. Une règle pour trois boîtes

Au premier niveau d'une feuille de style, `&` est l'élément racine, html. `&,p` donne donc la même bordure, la même couleur, la même ombre et le même fond à html et aux deux paragraphes.

Le second `<p>` ferme le premier. Le `<style>` se trouve donc dans le second paragraphe. Il n'affiche rien : à l'écran, les deux paragraphes sont vides.

### 2. Le cadre et la couleur claire

html remplit le canevas, 400 × 300px. `5vw` vaut 5 % de la largeur, soit 20px. Sa bordure est le cadre vert.

`#19E1` a quatre chiffres : `1`, `9` et `E` pour la couleur, et le dernier `1` pour l'opacité. C'est l'écriture courte de `#1199EE11`, un bleu à 6,7 %. La page derrière est blanche, et le mélange donne `#eff8fe`.

Le fond de html couvre tout le canevas, une seule fois : la couleur claire est donc la même partout. Les paragraphes ont aussi ce fond, mais leur bordure verte le recouvre entièrement. Pour le vérifier, j'ai mis leur fond en rouge : pas un seul pixel ne change.

### 3. Des marges pour arriver à 140px

`margin:60 55` s'applique à tout ce qui est dans html : 60px en haut et en bas, 55px à gauche et à droite. Elle remplace aussi les marges par défaut de body et des paragraphes.

- L'intérieur de html fait 400 − 2 × 20 = 360px de large. body fait 360 − 2 × 55 = 250px de large, et un paragraphe 250 − 2 × 55 = 140px.
- En hauteur, les marges qui se touchent fusionnent. body et le premier paragraphe partagent les mêmes 60px en haut, body et le second les mêmes 60px en bas. Il y a aussi 60px entre les deux paragraphes, et pas 120.

Un paragraphe n'a rien à afficher, son contenu fait donc 0px de haut. Il ne reste que la bordure, 20px en haut et 20px en bas. Elle forme une barre verte pleine de 140 × 40px. De haut en bas, le canevas est rempli : 20 + 60 + 40 + 60 + 40 + 60 + 20 = 300px.

### 4. Une ombre plus grande que sa boîte

`box-shadow:5cm -63q 0 52q` n'a pas de couleur : l'ombre prend celle du texte, le même vert. `1q` est un quart de millimètre, soit 0,945px.

| | Valeur | En px |
| --- | --- | --- |
| Vers la droite | `5cm` | 189 |
| Vers le haut | `-63q` | 59,5 |
| Flou | `0` | 0 |
| Agrandie de chaque côté | `52q` | 49,1 |

L'ombre d'une barre de 140 × 40px est donc un rectangle d'environ 238 × 138px. Pour la barre du haut, de y = 80 à y = 120, elle va de x = 269,8 à x = 508,1, et de y = −28,7 à y = 109,6. Elle commence là où la barre finit, à x = 270. Le canevas coupe le reste.

html a la même ombre, décalée vers la droite et le haut. Mais une ombre n'est jamais peinte sous sa propre boîte, même quand le fond de la boîte est translucide. La boîte de html couvre tout le canevas : cette ombre n'existe donc qu'en dehors. Je l'ai mise en rouge, et pas un seul pixel ne change.

### 5. Deux demi-tours

Sans la dernière règle, les deux ombres partent en haut à droite. Le coin en bas à gauche reste clair.

`scale:-1` retourne une boîte horizontalement et verticalement. Cela revient à un demi-tour autour de son centre, et l'ombre tourne avec la boîte. `+*` vise tout élément placé juste après un autre. Dans la page, deux éléments visibles sont dans ce cas :

- body, car il suit `<head>`. Le navigateur ajoute cet élément même s'il n'est pas dans le code. body tourne avec tout son contenu, autour du centre du canevas, (200 ; 150). Les deux barres échangent leurs places, et les deux ombres partent en bas à gauche.
- Le second paragraphe, car il suit le premier. Il tourne une fois de plus, autour de son propre centre. Sa barre ne change pas, mais son ombre repart en haut à droite.

À la fin, le second paragraphe est en haut, avec son ombre dans le coin en haut à droite. Le premier est en bas, avec son ombre dans le coin en bas à gauche. L'image entière est la même après un demi-tour, comme la lettre S.

## Notes de golf

- `&,p` écrit les déclarations une seule fois pour html et pour les paragraphes. Si chacun ne reçoit que ce qu'il lui faut (le fond pour html, l'ombre pour les paragraphes), la même image prend 120 caractères.
- `+*{scale:-1` envoie une ombre dans l'autre coin. Sans `;+*{scale:-1` (104 caractères), 21 139 pixels changent. Avec une seconde ombre, `+p{box-shadow:-5cm 63q 0 52q`, le code prend 133 caractères.
- `scale:-1` est l'écriture courte d'un demi-tour. Avec `rotate:180deg` ou `rotate:.5turn`, la même image prend 121 caractères.
- `color:48BF7D` colore à la fois la bordure et l'ombre. Avec la couleur écrite dans les deux, `solid 5vw#48BF7D` et `52q#48BF7D`, la même image prend 117 caractères.
- Le `#` n'est pas obligatoire dans `color`, parce que les pages de CSS Battle n'ont pas de doctype. `margin:60 55` marche sans unité pour la même raison. Avec un doctype devant le code, 93 442 pixels changent.
- `border` n'accepte pas un nombre sans unité. Avec `solid 20` (115 caractères), la déclaration est ignorée, et 60 739 pixels changent. `20px` marche, en 117 caractères.
- `#19E1` remplace `#EFF8FE`. Avec la couleur opaque, la même image prend 118 caractères. Avec `#19E` (115 caractères), il n'y a plus d'opacité réduite : le S est bleu vif.
- `5cm`, `-63q` et `52q` sont des écritures courtes pour approcher 190, 60 et 50. Avec `190px -60px 0 50px`, le code prend 120 caractères.
- Le `0` du flou est nécessaire. Sans lui (114 caractères), `52q` devient le flou et les ombres ne sont plus agrandies : 19 920 pixels changent.
- Le `55` règle la largeur des barres. Avec `margin:60` (113 caractères), elles font 120px de large au lieu de 140, et 3 520 pixels changent.
- La fin du code ferme tout. Avec `}}}</style>`, la même image prend 127 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 380 pixels ne sont pas identiques à la cible, dont 40 d'un seul niveau sur 255. Ils sont tous sur les bords des deux ombres, qui ne tombent pas sur des pixels entiers : 109,6 au lieu de 110, par exemple. Avec `190px -60px 0 50px`, tous les pixels sont identiques dans mon Chrome. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
