---
title: "Six bordures, cinq barres : un burger en 119 caractères"
ref: 2026-02-21
permalink: /fr/2026/02/21/six-bordures-cinq-barres/
description: "Comment html, body et un h6 vide, avec une seule règle de bordure pour les trois, empilent cinq barres brunes : la cible CSS Battle du 21 février 2026."
target: /assets/targets/2026-02-21.png
target_url: https://cssbattle.dev/play/mnsHaKqrtDHd7cphTh0c
colors: ["#f7cb71", "#7c3219"]
player: gunnar
chars: 119
score: 728.67
match: 100
code: |
  <h6><style>*{background:#F7CB71;margin:40 140;border-block:5ch solid#7C3219;*{margin:13 0}+*{border-radius:42q;zoom:.76
---

La cible du 21 février montre cinq barres brunes sur du jaune sable, l'une au-dessus de l'autre. On dirait un burger. La première, la troisième et la cinquième sont de simples rectangles. La deuxième a des coins ronds en haut, et la quatrième a des coins ronds en bas. Gunnar Bittersmann emboîte trois boîtes, html, body et h6, et donne à chacune une bordure en haut et une en bas. Ça fait six bordures, mais seulement cinq barres : les deux bordures du h6 se touchent.

Avec les **Couleurs pédagogiques**, chaque boîte a sa couleur.

{% include animations/2026-02-21.html lang=page.lang %}

## Le code, aéré

```css
<h6>
<style>
* {                               /* html, body et h6 */
  background: #F7CB71;
  margin: 40 140;                 /* html : 120 × 220px, centré */
  border-block: 5ch solid#7C3219; /* en haut et en bas seulement */
  * {                             /* body et h6 */
    margin: 13 0
  }
  + * {                           /* body seulement */
    border-radius: 42q;
    zoom: .76                     /* body, et le h6 qui est dedans */
```

## Comment ça marche

### 1. Trois boîtes, l'une dans l'autre

La balise `<h6>` arrive en premier. Le navigateur ouvre donc body tout seul, et met le h6 dedans. La balise style se retrouve dans le h6. Ça donne trois boîtes sur la page : html, body dans html, et h6 dans body. head et style ne sont pas affichés.

### 2. Trois sélecteurs

- Le premier `*` vise tout.
- Le `*` imbriqué vise ce qui est à l'intérieur d'un autre élément : body et h6, mais pas html.
- `+*` est imbriqué aussi. Il se lit `*+*` : un élément qui vient juste après un autre, avec le même parent. head est vide et caché, mais il compte quand même, et body vient juste après lui. Le h6 est seul dans body, et style est seul dans le h6. Seul body est donc visé.

Tous ces sélecteurs ont une spécificité de zéro, donc la dernière règle l'emporte. Sur body et h6, `margin:13 0` remplace `margin:40 140`.

### 3. html dessine la première barre et la dernière

Les pages de CSS Battle n'ont pas de doctype. Elles sont donc en mode quirks : une longueur comme `40` marche sans unité, et html remplit la hauteur de la page. Avec ses marges, html fait 400 - 280 = 120px de large et 300 - 80 = 220px de haut. Il va de (140 ; 40) à (260 ; 260).

Son fond couvre quand même tout le canevas, comme toujours pour l'élément racine. C'est le jaune de la page.

`ch` est la largeur d'un 0 dans la police. En 16px, ça fait 8px dans mon Chrome, donc `5ch` vaut 40px. Les deux bordures sont les barres de y = 40 à 80 et de y = 220 à 260.

### 4. body fait pareil, en plus petit

`zoom:.76` réduit toutes les longueurs de body, et aussi celles du h6 :

- Les marges : 13 × 0,76 = 9,88px.
- Les bordures : 40 × 0,76 = 30,4px. Chrome arrondit une bordure au pixel entier inférieur, elles font donc 30px d'épaisseur.

La largeur ne rétrécit pas, car body prend la largeur que html lui laisse : 120px. À l'écran, ses deux bordures vont de y = 90 à 120 et de y = 180 à 210.

### 5. Des coins aussi grands que la bordure

`42q` vaut 39,7px, et 30,2px avec le zoom. C'est presque exactement l'épaisseur de la bordure. Chaque coin prend donc toute la hauteur de la barre : l'extérieur est rond, et le bord intérieur reste plat.

Le fond de body est coupé par les coins ronds. Derrière, on voit le canevas, qui est du même jaune.

### 6. Un h6 vide pour la barre du milieu

Le h6 ne contient que la balise style, donc son contenu fait 0px de haut. Sa bordure du haut et sa bordure du bas se touchent, et on dirait une seule barre.

Il faut 20px pour chacune. Le navigateur donne au h6 une police de 0,67em, soit 10,72px ici. Là, `5ch` vaut 26,8px, puis 26,8 × 0,76 = 20,4px avec le zoom, dessinés en 20px. La barre va de y = 130 à 170.

### 7. Quatre fois le même écart

Les écarts extérieurs, au-dessus et en dessous de body, sont ses marges. Les écarts intérieurs sont les marges du h6. Elles ne fusionnent pas avec celles de body, car les bordures de body sont entre les deux. Les quatre font 9,88px, et 10px à l'écran.

De haut en bas, ça donne 40 + 10 + 30 + 10 + 40 + 10 + 30 + 10 + 40 = 220px, la hauteur de html.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Un seul `border-block` dessine les cinq barres. La police et le zoom lui donnent trois épaisseurs : 40, 30 et 20px.
- `5ch` a un caractère de moins que `40px`, et il suit la police. Avec `40px` (120 caractères), les bordures du h6 font 30px d'épaisseur comme celles de body, la barre du milieu fait 60px de haut, et 7 713 pixels changent.
- `<p>` a un caractère de moins que `<h6>`, mais sa police reste à 16px. Ça donne la même barre de 60px, et les mêmes 7 713 pixels changent.
- `border` a 6 caractères de moins que `border-block`, mais il dessine aussi les côtés gauche et droit, et 5 331 pixels changent.
- `+*` a 2 caractères de moins que `body`. Avec `body{`, la même image demande 121 caractères.
- `+*` ne peut pas partir non plus. Avec les coins et le zoom dans le `*` imbriqué (116 caractères), le h6 a des coins ronds et reçoit le zoom deux fois. Sa barre fait 30px de haut, et 2 060 pixels changent.
- Le `0` de `13 0` est nécessaire. Avec `margin:13` (117 caractères), body et h6 ont aussi des marges sur les côtés, et 2 977 pixels changent.
- `.8` a un caractère de moins que `.76`. Mais les bordures de body passent à 32px d'épaisseur, la pile devient plus haute, et 4 730 pixels changent.
- `42q` a un caractère de moins que `40px`. Les deux ne sont pas tout à fait égaux : avec `40px`, 149 pixels changent, tous aux extrémités des deux barres rondes.
- En mode quirks, les marges n'ont pas besoin d'unité. Avec `40px 140px` et `13px 0`, la même image demande 125 caractères.
- Un `#` n'a pas besoin d'espace devant lui. Avec `solid #7C3219`, on passe à 120 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image demande 129 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), les barres sont au bon endroit, mais les coins ronds ne sont pas lissés exactement comme sur la cible. 170 pixels diffèrent de plus de 8 sur un canal. Ils sont tous aux quatre coins ronds, à un pixel au plus du bord. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
