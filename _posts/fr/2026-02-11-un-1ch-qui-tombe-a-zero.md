---
title: "Un 1ch qui tombe à zéro : deux anneaux coupés en 142 caractères"
ref: 2026-02-11
permalink: /fr/2026/02/11/un-1ch-qui-tombe-a-zero/
description: "Comment un seul dégradé sur tous les éléments, avec un rayon qui dépend de la police, dessine deux anneaux et leurs fentes : la cible CSS Battle du 11 février 2026."
target: /assets/targets/2026-02-11.png
target_url: https://cssbattle.dev/play/J1qyZi2qKqGTVFz0TIm7
colors: ["#49c85b", "#30230a", "#ffffff"]
player: emohdaziz
chars: 142
score: 703.34
match: 100
code: |
  <p> <style>*{background:radial-gradient(1ch,#49c85b 32Q,#fff 0 53Q,#49c85b 0 74Q,#30230a 0 5lh,#49c85b);+*{margin:140;*{scale:16%9}font:0/5vw"
---

La cible du 11 février montre un anneau marron et un anneau blanc plus petit, sur un fond vert. Une fente verticale coupe les deux anneaux, et une fente horizontale ne coupe que le blanc. Mohamed Ali donne le même dégradé à tous les éléments. Sur html, il dessine les deux anneaux. Sur body et sur un p, son rayon tombe à zéro : il devient tout vert. Ces deux boîtes vertes sont les fentes.

Avec les **Couleurs pédagogiques**, body et le p ont chacun leur couleur : on voit lequel fait chaque fente.

{% include animations/2026-02-11.html lang=page.lang %}

## Le code, aéré

```css
<p>
&nbsp;                    /* un vrai espace insécable : 1 caractère */
<style>
* {                       /* html, body, p */
  background:
    radial-gradient(
      1ch,                /* 8px sur html, 0 sur body et p */
      #49c85b 32Q,        /* vert jusqu'à 30px */
      #fff 0 53Q,         /* blanc jusqu'à 50px */
      #49c85b 0 74Q,      /* vert jusqu'à 70px */
      #30230a 0 5lh,      /* marron jusqu'à 90px */
      #49c85b             /* vert partout ailleurs */
    );
  + * {                   /* body */
    margin: 140;          /* il reste une boîte de 120 × 20px */
    * {                   /* p */
      scale: 16% 9;       /* 19,2 × 180px */
    }
    /* taille 0, lignes de 20px, et un nom de police vide */
    font: 0/5vw"
```

## Comment ça marche

### 1. Deux anneaux sur html

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, et html remplit tout le canevas. Le centre de son dégradé est en (200 ; 150). Les arrêts donnent les rayons :

- `#49c85b 32Q` est vert jusqu'à 30,24px (`1Q` vaut 0,945px).
- `#fff 0 53Q` est blanc jusqu'à 50,08px. Son `0` ne peut pas revenir avant 30,24px : le blanc commence donc là, d'un coup.
- `#49c85b 0 74Q` est vert jusqu'à 69,92px.
- `#30230a 0 5lh` est marron jusqu'à 90px. `1lh` est la hauteur de ligne de html, 18px dans mon Chrome.

Le dernier `#49c85b` n'a pas de position, il est donc au bout du rayon. `1ch` ne fait que 8px. C'est avant 90px, alors cet arrêt passe lui aussi à 90px, et le reste du canevas est vert.

### 2. Une petite boîte au milieu

`+*` dans `*` veut dire `*+*` : un élément placé juste après un autre, avec le même parent. Ici, c'est seulement body, qui vient après head. Le p est seul dans body, et `<style>` est seul dans le p.

body reçoit une marge de 140px de chaque côté. En mode quirks, il remplit la hauteur qui reste. Il fait donc 400 - 2 × 140 = 120px de large et 300 - 2 × 140 = 20px de haut, de (140 ; 140) à (260 ; 160). Son centre est aussi en (200 ; 150).

### 3. Le rayon tombe à zéro

body a le même dégradé que html, autour du même centre. Si `1ch` valait encore 8px, body redessinerait les mêmes anneaux, et on ne le verrait pas.

Mais `font:0/5vw"` met la taille de police de body à 0. Dans une police de taille 0, `1ch` vaut 0 aussi. Avec un rayon de 0, Chrome peint toute la boîte dans la dernière couleur, et les autres arrêts ne servent pas. J'ai vérifié avec une boîte à part : un rayon de `.01px` donne encore des anneaux, `0px` donne une couleur unie.

body est donc une barre toute verte, de 120 × 20px. L'anneau blanc fait 100px de diamètre : la barre le coupe des deux côtés. L'anneau marron commence à 70px du centre, et body s'arrête à 60px. L'anneau reste donc entier à cet endroit.

### 4. À quoi sert l'espace insécable

Le p hérite de la police de body : une taille de 0, et des lignes de `5vw`, soit 5 % de 400px, donc 20px. Une ligne garde cette hauteur même quand son texte n'a pas de taille.

Mais il faut une ligne. Pour l'analyseur HTML, un espace insécable n'est pas un blanc, et CSS ne le supprime pas. Il reste dans le p comme une ligne de texte, et le p fait 120 × 20px, exactement comme body. Ce texte ne se voit pas : à la taille 0, même une lettre n'apparaît pas.

Sans l'espace insécable, ou avec un espace simple, le p fait 0px de haut. On a beau l'agrandir, il reste à 0.

Les marges par défaut d'un p sont de `1em`, elles valent donc 0 ici aussi. Le p est posé pile sur body.

### 5. Une fente verticale

Le `*` placé dans `+*` désigne tout élément placé dans body : le p, et `<style>`, qui n'est pas affiché.

`scale:16%9` réduit la largeur à 16 % et multiplie la hauteur par 9, autour du centre. Le p fait maintenant 19,2 × 180px. Il va de y = 60 à y = 240, le diamètre de l'anneau marron. Son `1ch` vaut 0 lui aussi : il est donc tout vert, et il coupe les deux anneaux de haut en bas.

### 6. Un guillemet sans rien après

`font` a besoin d'un nom de police. Le `"` en ouvre un, et le code s'arrête là. À la fin d'un fichier, CSS ferme le guillemet tout seul. Le nom est un texte vide, et la déclaration est valide.

Cette ligne vient après le `}` de la règle intérieure, elle appartient donc encore à body.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Un seul dégradé pour trois éléments. Le vert des fentes est la dernière couleur du dégradé : body et le p n'ont pas besoin d'un fond à eux.
- C'est `1ch` qui éteint les anneaux. `1q` fait un caractère de moins (141 caractères), mais il ne suit pas la police : body et le p dessinent eux aussi des anneaux, et 1 884 pixels changent.
- `font` fait trois choses en une déclaration : le rayon de 0, la hauteur du p et ses marges de 0. Avec `font-size:0;line-height:5vw`, la même image prend 158 caractères.
- Le `"` final est le nom de police le plus court. Sans lui (141 caractères), toute la ligne `font` est ignorée, et 2 132 pixels changent. Avec un nom d'une lettre, `font:0/5vw a`, la même image prend 143 caractères.
- `font` vient en dernier pour que le guillemet puisse rester ouvert. Avec `font:0/5vw"";margin:140;*{scale:16%9`, la même image prend 143 caractères.
- L'espace insécable coûte un caractère. Sans lui (141 caractères), la fente verticale disparaît, et 1 608 pixels changent. Un espace simple (142 caractères) donne le même résultat. Écrit `&nbsp;`, la même image prend 147 caractères.
- `+*` désigne body et laisse le p de côté. Avec `;*{` à la place de `;+*{` (141 caractères), le p reçoit aussi les marges. Sa largeur tombe à 0, et 1 608 pixels changent. Avec `}body{`, la même image prend 144 caractères.
- Un arrêt à `0` commence là où le précédent finit. Avec les positions écrites deux fois, comme dans `#fff 32Q 53Q`, la même image prend 148 caractères.
- `5vw` fait un caractère de moins que `20px`, et `5lh` un de moins que `90px`. Chacun de ces deux changements donne la même image en 143 caractères.
- Un `%` n'a pas besoin d'espace après lui. Avec `.16 9`, la même image prend 143 caractères.
- En mode quirks, la marge se passe d'unité. Avec `140px`, la même image prend 144 caractères.
- Rien n'est fermé à la fin. Avec `"}}</style>`, la même image prend 153 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 859 pixels s'écartent de la cible, avec la même règle que dans les notes de golf.

- 160 d'entre eux sont sur les bords de la fente verticale. Elle fait 19,2px de large dans le code et 20px dans la cible. Sur mon rendu, les colonnes x = 190 et x = 209 mélangent le vert et la couleur des anneaux. Avec `scale:calc(1/6)9`, le p fait exactement 20px de large, et ces 160 pixels sont justes.
- Les 699 autres sont à moins de 1px du bord courbe d'un anneau. Sur mon rendu, la couleur y change d'un coup, alors que la cible a des couleurs mélangées.

Les bords droits de la fente horizontale sont exacts. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
