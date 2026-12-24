---
title: "Un point plus haut que sa ligne : deux disques à lobe et deux petits en 148 caractères"
ref: 2025-06-26
permalink: /fr/2025/06/26/un-point-plus-haut-que-sa-ligne/
description: "Comment une seule bordure en pointillés, à trois tailles, et six espaces insécables dessinent les deux formes à lobe et les deux petits disques de la cible CSS Battle du 26 juin 2025."
target: /assets/targets/2025-06-26.png
target_url: https://cssbattle.dev/play/i4qDcCUHlv4Ru78Bq6z9
colors: ["#243d84", "#d9d9d9"]
player: jrojko
chars: 148
score: 697.6
match: 100
code: |
   <p> <p> <p> <p> <p> <style>&{margin:19%30;background:#243D84;*{border-inline:dotted 26vw#D9D9D9;*{margin:21%98;zoom:.2;+*{margin:-54-59%52;zoom:.66
---

La cible du 26 juin montre deux grandes formes grises sur un fond bleu marine, l'une en miroir de l'autre. Chacune est un disque avec un lobe arrondi en bas, du côté intérieur. Deux petits disques gris se trouvent entre elles. Juraj Rojko dessine tout avec une seule bordure en pointillés, donnée à body et à cinq p. Chaque point est un disque. `zoom` donne aux points leurs trois tailles, et un espace insécable, que personne ne voit, donne sa hauteur à chaque p.

Les **Couleurs pédagogiques** permettent de distinguer les points de body, du premier p et des quatre autres p.

{% include animations/2025-06-26.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;<p>&nbsp;<p>&nbsp;<p>&nbsp;<p>&nbsp;<p>&nbsp;    /* une ligne dans body, puis cinq p d'une ligne */
<style>
& {                                    /* html */
  margin: 19%30;                       /* 76px et 30px */
  background: #243D84;                 /* le canevas */
  * {                                  /* body et les p */
    border-inline: dotted 26vw#D9D9D9; /* 104px, à gauche et à droite */
    * {                                /* les cinq p */
      margin: 21%98;
      zoom: .2;                        /* des points de 20px */
      + * {                            /* les quatre derniers p */
        margin: -54-59%52;             /* retour sur les points de body */
        zoom: .66                      /* des points de 68px */
```

## Comment ça marche

### 1. Chaque niveau modifie le précédent

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans le dernier p. head et style ne sont pas affichés.

- `&` vise html ;
- le premier `*` vise tout ce qui est dans html : body et les cinq p. Ils reçoivent tous la bordure ;
- le second `*` vise ce qui est dans l'un de ces éléments. body n'en fait pas partie, il reste donc les cinq p ;
- `+*` vise ceux qui suivent directement un autre. Le premier p n'a aucun élément avant lui, il reste donc les quatre derniers.

### 2. body dessine les grands disques

La marge verticale de html est un pourcentage de la largeur : 19 % de 400 font 76px. body garde sa marge par défaut de 8px. Il commence à x = 30 + 8 = 38 et y = 76 + 8 = 84. La page n'a pas de doctype, elle est donc en mode quirks, et body remplit la hauteur de html. Dans mon Chrome, il fait 324px de large et 105,7px de haut.

`26vw` fait 26 % de 400 : 104px. Dans une bordure en pointillés, un point est aussi large que la bordure est épaisse. Avec 105,7px de haut, body n'a de la place que pour un point de chaque côté. Ce sont les deux grands disques, de 104px de large.

### 3. Le premier p dessine les petits disques

`zoom:.2` divise par cinq les longueurs de p : 104 × 0,2 = 20,8px pour la bordure, que mon Chrome arrondit à 20px. Le texte rétrécit aussi : dans mon Chrome, la ligne fait 3px de haut.

Les pourcentages, eux, ne rétrécissent pas. Ils se calculent toujours sur l'intérieur de body, qui fait 324 − 2 × 104 = 116px de large. Les marges de p font donc 21 % de 116 = 24,4px en haut, et 98 × 0,2 = 19,6px sur les côtés.

Le premier espace insécable, avant le premier `<p>`, fait une ligne de texte dans body, de 18px de haut. p vient après : 84 + 18 + 24,4 = 126,4. Ses points vont de y = 126 à y = 146.

### 4. Les quatre autres p dessinent les lobes

Pour eux, `zoom:.66` remplace `zoom:.2`. Les deux ne se multiplient pas, car les p sont côte à côte dans la page, et non l'un dans l'autre. La bordure fait 104 × 0,66 = 68,64px, et mon Chrome peint des points de 68px.

Les marges sont négatives :

- `-59%` de 116 font -68,44px de chaque côté, à peu près l'épaisseur de la bordure. Les points de p passent par-dessus ceux de body ;
- `-54` fait -35,6px en haut. Cette marge remonte le deuxième p au-dessus du premier ;
- `52` fait 34,3px en bas. Entre deux p, 34,3 − 35,6 laissent -1,3px : les lignes sont presque collées.

### 5. Le point dépasse de sa boîte

Un p n'a que la hauteur de sa ligne : 13px pour les quatre derniers dans mon Chrome. Le point, lui, fait 68px de haut. Le navigateur ne le réduit pas et ne le coupe pas. Le point part du haut de la boîte et dépasse en bas.

Les quatre points se chevauchent donc, chacun un peu plus bas que le précédent. Ensemble, ils ressemblent à un seul point étiré vers le bas. Entre deux points décalés de 12px, le bord ne rentre que d'environ 0,5px, il a donc l'air droit.

Ce bord est à x = 74 + 68 = 142, et le bord droit du grand disque est à 38 + 104 = 142. Les deux sont alignés, et le côté intérieur de la forme descend tout droit.

Sur la cible, je mesure ces disques, dans la moitié gauche :

| | x | y | largeur |
| --- | --- | --- | --- |
| grand disque | 38 à 142 | à partir de 84 | 104px |
| lobe | 74 à 142 | jusqu'à 216 | 68px |
| petit disque | 162 à 182 | 126 à 146 | 20px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les espaces insécables sont le seul contenu. Sans eux (142 caractères), chaque p a une hauteur de 0 et ne dessine rien : il ne reste que les deux grands disques, 9px plus haut, et 9 886 pixels changent. Avec des espaces ordinaires (148 caractères), le résultat est le même que sans rien.
- Sans le tout premier (147 caractères), la marge du premier p sort de body et le pousse vers le bas : les grands disques commencent à y = 100, et 8 080 pixels changent.
- Le nombre de p fixe la longueur du lobe. Avec un `<p>` et son espace insécable en moins (144 caractères), le lobe finit 12px plus haut et 1 875 pixels changent.
- Les règles sont imbriquées, et `+*` suffit pour les quatre derniers p. Avec les règles des p écrites côte à côte dans html, `p{` et `p+p{`, la même image prend 149 caractères.
- Sans la règle `+*` (119 caractères), il y a cinq paires de petits points, l'une sous l'autre, et 7 675 pixels changent.
- `border-inline` ne garde que les bordures gauche et droite. Avec `border` (141 caractères), chaque boîte en a aussi une en haut et une en bas, body passe à 908px de haut, et 14 717 pixels changent.
- `26vw` prend un caractère de moins que `104px` : la même image prend alors 149 caractères.
- Un signe moins et un signe pour cent séparent deux valeurs. Avec un espace dans `-54 -59%52`, la même image prend 149 caractères. Elle en prend 149 aussi avec un espace avant le `#` de la bordure.
- Les longueurs n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 157 caractères, dont un pour l'espace qu'il faut dans `-54px -59%`.
- Rien n'est fermé à la fin. Avec `}}}}</style>` en plus, la même image prend 160 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les lobes sont trop longs : ils finissent à y = 221, et à y = 216 sur la cible. En tout, 1 538 pixels diffèrent de la cible de plus de 5 niveaux sur 255.

Cet écart vient de la hauteur des lignes. Avec `line-height:17px` en plus sur les quatre derniers p, leurs lignes passent de 13px à 11,2px et les lobes finissent à y = 216. Il reste 881 pixels différents, tous sur les bords des formes. L'animation utilise ces lignes de 11,2px.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 44 455 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
