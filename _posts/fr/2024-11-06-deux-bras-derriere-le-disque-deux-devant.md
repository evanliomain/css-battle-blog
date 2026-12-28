---
title: "Deux bras derrière le disque, deux devant : une croix orange en 161 caractères"
ref: 2024-11-06
permalink: /fr/2024/11/06/deux-bras-derriere-le-disque-deux-devant/
description: "Comment une seule liste de deux ombres, donnée à html et à p, et une bordure d'un seul point sur body dessinent la croix orange et son disque de la cible CSS Battle du 6 novembre 2024."
target: /assets/targets/2024-11-06.png
target_url: https://cssbattle.dev/play/t1mlQLfpRbbX36577CdY
colors: ["#0b2429", "#998235", "#f3ac3c"]
player: h_blierzt
chars: 161
score: 686.23
match: 100
code: |
  <p><stylE>*{width:100;height:70}&,p{color:F3AC3C;box-shadow:50vh 53q,74q 122q;>*{background:#0B2429;border-top:dotted 70px#998235;margin:115 165;p{margin:-120-85
---

La cible du 6 novembre montre une croix orange sur un fond bleu très sombre, avec un disque olive dans un trou carré, au centre. Le disque passe devant le bras du haut et celui de gauche, mais derrière celui de droite et celui du bas. H_Bliertz dessine les quatre bras avec une seule liste de deux ombres, donnée à html et à p. Le disque est la bordure de body, qui vient entre les deux : elle est peinte après les ombres de html, et avant celles de p.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de html de celles de p. Dans les vraies couleurs, elles sont du même orange.

{% include animations/2024-11-06.html lang=page.lang %}

## Le code, aéré

```css
<p>                                 /* body > p, vide */
<stylE>
* {
  width: 100;                       /* la taille d'un bras */
  height: 70
}
&, p {                              /* html et p */
  color: F3AC3C;                    /* l'orange des ombres */
  box-shadow:
    50vh 53q,                       /* 150px à droite, 50,08px vers le bas */
    74q 122q;                       /* 69,92px à droite, 115,28px vers le bas */
  > * {                             /* body */
    background: #0B2429;            /* part sur tout le canevas */
    border-top: dotted 70px#998235; /* un seul point : le disque */
    margin: 115 165;                /* le disque au centre */
    p {
      margin: -120-85               /* 120px plus haut, 85px à gauche */
```

## Comment ça marche

### 1. Quatre bras et un disque

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| bras du haut | 150 à 250 | 50 à 120 | 100 × 70px |
| bras de gauche | 70 à 170 | 115 à 185 | 100 × 70px |
| bras de droite | 230 à 330 | 115 à 185 | 100 × 70px |
| bras du bas | 150 à 250 | 180 à 250 | 100 × 70px |
| disque | 165 à 235 | 115 à 185 | 70 × 70px |

Les quatre bras ont la même taille. Chacun chevauche ses deux voisins sur 20 × 5px, et ils laissent au milieu un trou de 60 × 60px. Le disque fait 70px de large, il dépasse donc du trou de 5px de chaque côté. Les deux bras peints avant lui sont couverts par ces 5px. Les deux bras peints après lui coupent le disque.

### 2. Trois boîtes de la même taille

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p, et les noms de balises ignorent la casse : `<stylE>` marche aussi. head et style ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre : html, body et p.

`*` leur donne à toutes 100px de large et 70px de haut. La page n'a pas de doctype, elle est donc en mode quirks, où ces nombres se passent d'unité.

Je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 100 | 0 à 70 | 100 × 70px |
| body | 165 à 265 | 115 à 255 | 100 × 140px, bordure comprise |
| p | 80 à 180 | 65 à 135 | 100 × 70px |

html et p n'ont pas de fond, leurs boîtes ne se voient donc pas.

### 3. html fait les deux premiers bras

En dehors de toute autre règle, `&` vise html. `&,p` donne donc la même couleur et les deux mêmes ombres à html et à p.

Une ombre sans flou est une copie de sa boîte. `50vh` fait la moitié de 300 : 150px. `q` est un quart de millimètre, 0,945px. Depuis html, en haut à gauche :

- `50vh 53q` place une copie en (150 ; 50,08) : le bras du haut ;
- `74q 122q` place une copie en (69,92 ; 115,28) : le bras de gauche.

Les ombres n'ont pas de couleur à elles, elles prennent donc celle du texte, `F3AC3C`.

### 4. Une bordure d'un seul point

`>*`, à l'intérieur de `&,p`, vise les enfants de html et de p. body est le seul à être affiché. Ses marges le placent en (165 ; 115).

Sa bordure du haut fait 70px d'épaisseur et 100px de long. Un point est aussi large que la bordure est épaisse, donc 70px. Après lui, il reste 30px, pas assez pour un autre. Dans mon Chrome, une bordure de 139px n'a encore qu'un point, et le deuxième arrive à 140px. Le seul point se place au début de la bordure, à gauche : de x = 165 à x = 235, juste au centre du canevas.

html n'a pas de fond, celui de body part donc sur tout le canevas, derrière tout le reste. Il n'est plus peint dans la boîte de body. C'est important ici : si je donne le même fond à html, body garde le sien, il couvre un bout des deux premiers bras, et 486 pixels changent.

### 5. p fait les deux derniers bras

p est dans body, sous la bordure. Sans marges, il serait en (165 ; 185). `-120-85` le fait monter de 120px et le décale de 85px vers la gauche, en (80 ; 65).

Il a les mêmes ombres que html, il suffit donc d'ajouter ce décalage aux deux premiers bras :

| ombre | de html | de p |
| --- | --- | --- |
| `50vh 53q` | (150 ; 50,08) : haut | (230 ; 115,08) : droite |
| `74q 122q` | (69,92 ; 115,28) : gauche | (149,92 ; 180,28) : bas |

Cela marche parce que la croix est symétrique. Pour aller du bras du haut à celui de droite, ou du bras de gauche à celui du bas, le chemin est le même : 80px vers la droite et 65px vers le bas.

### 6. Le disque passe entre les deux

Un élément est peint avant ce qu'il contient. html vient en premier, puis body, puis p :

1. les ombres de html : haut et gauche ;
2. la bordure de body : le disque, par-dessus ;
3. les ombres de p : droite et bas, par-dessus le disque.

Pour le vérifier, j'ai envoyé p derrière body, avec `position:relative` et `z-index:-1`. Le disque est alors entier, devant les quatre bras, et 270 pixels changent.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les ombres sont écrites une fois pour deux boîtes. Écrites une deuxième fois dans la règle de p, la même image prend 188 caractères.
- Sans `,p` (159 caractères), les bras de droite et du bas manquent, et 13 995 pixels changent.
- Sans la marge de p (144 caractères), ses deux ombres tombent trop à droite et trop bas, et 19 520 pixels changent.
- `color` est écrit une seule fois pour les deux ombres. Avec la couleur sur chacune d'elles à la place, la même image prend 162 caractères.
- `color` se passe de son `#` : le mode quirks l'accepte. Avec lui, la même image prend 162 caractères. Cela ne marche pas pour `background` : sans son `#` (160 caractères), le canevas est blanc, et 89 474 pixels changent. Ni pour la bordure : avec un espace à la place du `#` (161 caractères aussi), il n'y a plus de bordure, p remonte avec ses ombres, et 22 641 pixels changent.
- `dotted` fait le disque. Avec `solid` (160 caractères), c'est une barre de 100 × 70px, en partie cachée par les deux derniers bras, et 795 pixels changent.
- Le fond doit être sur body seulement. Dans la règle `*` (161 caractères aussi), les boîtes de body et de p sont peintes aussi. Elles couvrent une partie des deux premiers bras, celle de p aussi un bout du disque, et 3 786 pixels changent.
- `50vh` prend un caractère de moins que `150px`, pour la même image. Les trois longueurs en `q` en économisent aussi un chacune. En px, avec `150px 50px,70px 115px`, le code prend 165 caractères.
- La règle de body est imbriquée dans `&,p`, `>*` suffit donc. Placée après, avec `}&>*{`, la même image prend 162 caractères. Avec `}body{`, elle en prend 163.
- `-120-85` n'a pas besoin d'espace : un signe moins commence un nouveau nombre. Avec un espace, la même image prend 162 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 162 caractères.
- Les tailles et les marges n'ont pas d'unité. Avec `px`, l'espace de `-120px -85px` doit revenir, et la même image prend 174 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 172 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 084 pixels diffèrent de la cible. Ils sont tous sur les bords des formes. Les longueurs en `q` ne tombent pas sur des pixels entiers, les bras sont donc décalés de 0,28px au plus par rapport à la cible. Avec des pixels entiers, `150px 50px,70px 115px`, les quatre bras sont identiques. Il reste 176 pixels, tous sur le bord du disque, à moins de 0,8px du cercle.

La page ne doit pas avoir de doctype. Avec un doctype, les tailles, les marges et la couleur du texte sont ignorées, les ombres sont noires, et 55 571 pixels changent. Avec en plus les `px`, l'espace et le `#` de la couleur, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
