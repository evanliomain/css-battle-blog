---
title: "Deux coins à des millions de pixels : une arche sur une route en 186 caractères"
ref: 2025-11-26
permalink: /fr/2025/11/26/deux-coins-a-des-millions-de-pixels/
description: "Comment un dégradé et deux contours géants, découpés par un polygone aux deux coins très lointains, dessinent l'arche et la route de la cible CSS Battle du 26 novembre 2025."
target: /assets/targets/2025-11-26.png
target_url: https://cssbattle.dev/play/GSB0VAgRom9AAxiI2x5i
colors: ["#62306d", "#fff"]
player: gunnar
chars: 186
score: 667.94
match: 100
code: |
  <p><p><style>*+*{background:radial-gradient(1q at bottom,#62306D 5ch,#FFF 0 35vw,#62306D)0-7em/100%94%;scale:-1 1}p{outline:9in solid#FFF;clip-path:polygon(81%171q,1e8%0,92%193q,7e6%1e8q
---

La cible du 26 novembre montre une arche blanche sur un fond violet foncé, avec un petit demi-disque violet dedans. En dessous, une route violette s'élargit vers le bas, avec une ligne blanche coudée de chaque côté. Gunnar Bittersmann dessine l'arche avec un dégradé sur body. Les lignes sont les contours de deux p vides, si grands qu'ils couvrent le canevas. Un polygone réduit chacun à une ligne coudée, et deux de ses quatre coins sont à des millions de pixels.

Les **Couleurs pédagogiques** permettent de distinguer les deux p, et la **Vue large** montre le carreau suivant du dégradé, sous le canevas.

{% include animations/2025-11-26.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                            /* deux boîtes vides, 384 × 0px */
<style>
*+* {                             /* body et le second p */
  background:
    radial-gradient(1q at bottom, /* un cercle, centré en bas */
      #62306D 5ch,                /* violet jusqu'à 40px dans mon Chrome */
      #FFF 0 35vw,                /* blanc jusqu'à 140px */
      #62306D)                    /* violet de nouveau, bord net */
    0 -7em /                      /* 112px plus haut */
    100% 94%;                     /* un carreau de 400 × 282px */
  scale: -1 1                     /* un miroir, de gauche à droite */
}
p {                               /* les deux p */
  outline: 9in solid#FFF;         /* 864px de blanc de chaque côté */
  clip-path: polygon(             /* garde une ligne coudée */
    81% 171q,                     /* coin proche */
    1e8% 0,                       /* loin à droite */
    92% 193q,                     /* coin proche */
    7e6% 1e8q                     /* très loin, en bas à droite */
```

## Comment ça marche

### 1. Deux règles, trois boîtes

Le navigateur ajoute html, head et body. Les deux p sont dans body, et la balise `<style>` se retrouve dans le second p. head et style ne sont pas affichés.

`*+*` vise tout élément placé juste après un élément frère. Ici, c'est body, qui vient après head, et le second p, qui vient après le premier. Le premier p ne reçoit que la règle `p`.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de la fenêtre, et la marge du haut du premier p est ignorée. Les deux p sont vides. Ils font 384px de large et 0px de haut, au même endroit : x = 8, y = 8.

### 2. Un dégradé à bords nets

html n'a pas de fond, celui de body va donc à tout le canevas. La taille `100% 94%` se calcule alors sur les 400 × 300px de la page : un carreau de 400 × 282px.

`at bottom` place le centre du cercle au milieu du bord bas du carreau. Le cercle lui-même a un rayon de `1q`, moins de 1px, mais ses arrêts de couleur vont plus loin :

- `#62306D 5ch` : violet jusqu'à 40px. `5ch` fait cinq fois la largeur d'un 0, soit 8px dans mon Chrome.
- `#FFF 0 35vw` : blanc jusqu'à 35 % de 400, donc 140px. Un arrêt ne peut pas être avant le précédent, le 0 devient donc 40px, et le bord est net.
- `#62306D` : le dernier arrêt n'a pas de position. Par défaut, c'est le rayon du cercle, `1q`. C'est avant 140px, il est donc ramené à 140px. Là aussi, le bord est net.

### 3. Le carreau coupe le cercle en deux

La police fait 16px, `-7em` remonte donc le carreau de 112px. Son bas est maintenant à 282 − 112 = 170. Le centre du cercle est sur cette ligne. Seule la moitié haute du cercle est dans le carreau : c'est l'arche, avec le demi-disque dedans.

Le fond se répète. Le carreau suivant va de y = 170 à y = 452, et son arche commence à 452 − 140 = 312, sous le canevas. Dans le canevas, ce carreau est tout violet.

### 4. 864px de blanc

`9in` fait 9 × 96 = 864px. Le contour dépasse la boîte de 864px de chaque côté : un p de 0px de haut peint donc tout le canevas en blanc. Le second p a aussi le dégradé, mais il n'y a rien à voir : sa boîte n'a pas de hauteur.

### 5. Un polygone aux deux coins lointains

`clip-path` découpe aussi le contour. Les pourcentages se calculent sur la boîte du p : 384px pour x. Depuis le coin de la boîte, en (8 ; 8), les deux coins proches du polygone sont à :

- 8 + 81 % × 384 = 319,04 et 8 + 171q = 169,57 ;
- 8 + 92 % × 384 = 361,28 et 8 + 193q = 190,36.

`q` est un quart de millimètre, 0,945px. Les deux autres coins sont très loin :

- `1e8% 0` est si loin à droite que les deux côtés qui y vont paraissent horizontaux. Ils font la branche horizontale, de 20,8px d'épaisseur.
- `7e6% 1e8q` est loin en bas à droite. Les deux côtés qui y vont paraissent parallèles. Ils font la branche oblique, de 20px d'épaisseur.

La branche oblique avance de 0,8px vers la droite pour chaque pixel vers le bas. Sur le papier, elle ne devrait pas. `7e6%` fait 26 880 000px et `1e8q` environ 94 488 000px, ce qui donne 0,28px. Mon Chrome se comporte comme si le second nombre s'arrêtait à 33 554 432px, ce qui donne 0,8 :

- avec `33554432px` ou `1e9q` à la place de `1e8q`, aucun pixel ne change ;
- avec `3.3e7px`, juste en dessous, 558 pixels changent ;
- avec les deux nombres mille fois plus petits, `7e3%1e5q`, les lignes obliques sont bien plus raides, et 9 406 pixels changent.

### 6. Un retournement, puis deux

`scale:-1 1` est un miroir, de gauche à droite. body et les deux p ont tous leur centre à x = 200.

- body est retourné, et ses deux p avec lui. Le premier p passe à gauche.
- Le second p a aussi son propre `scale`. Il est retourné deux fois, il reste donc à droite.

Le fond de body est peint sur le canevas, et il n'est pas retourné. J'ai vérifié avec le centre du cercle déplacé à 30 % : l'arche est au même endroit avec et sans le `scale`.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| arche | 60 à 340 | 30 à 170 | rayon de 140px |
| demi-disque | 160 à 240 | 130 à 170 | rayon de 40px |
| branches horizontales | depuis chaque côté du canevas | 170 à 190 | 20px d'épaisseur |
| branches obliques | de x = 80 et x = 320 jusqu'aux côtés | 170 à 270 | 20px d'épaisseur |

La route fait 240px de large à y = 170, et elle prend toute la largeur du canevas à partir de y = 270.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `*+*` prend un caractère de moins que `body`, et retourne aussi le second p. Avec `body` (187 caractères), les deux lignes sont à gauche, et 3 607 pixels changent.
- Avec `body,p+p` à la place de `*+*`, la même image prend 191 caractères.
- Avec `*` (184 caractères), html reçoit aussi le dégradé et le miroir. body peint alors son propre dégradé, l'arche est 7px plus haut, les deux lignes sont à gauche, et 8 211 pixels changent.
- Sans le `scale` (175 caractères), les deux lignes sont à droite, et 3 607 pixels changent.
- `scale:-1 1` est plus court qu'un demi-tour autour de l'axe vertical. Avec `rotate:y.5turn`, la même image prend 190 caractères.
- `1q` est plus court que `circle`, et permet au dernier arrêt de se passer de position. Avec `circle` (190 caractères), le blanc fond lentement vers le violet, et 83 200 pixels changent. Avec `circle` et un `0` au dernier arrêt, la même image prend 192 caractères.
- `5ch` prend un caractère de moins que `40px`, et `35vw` un de moins que `140px`. Chacune de ces deux valeurs donne la même image en 187 caractères.
- `-7em` prend deux caractères de moins que `-112px`, et `94%` deux de moins que `282px`. Chacune de ces deux valeurs donne la même image en 188 caractères.
- Le contour est plus court qu'une ombre. Avec `box-shadow:0 0 0 9in#FFF`, la même image prend 189 caractères.
- `9in` n'a que trois caractères. Avec `1in`, tout aussi long, le contour s'arrête à y = 104, au-dessus du polygone. Il ne reste aucune ligne, et 6 614 pixels changent.
- Un seul coin lointain fait le travail de deux. Avec `9in 171q,9in 193q` à la place de `1e8%0`, le code prend 198 caractères.
- `171q` et `193q` prennent chacun un caractère de moins que `162px` et `182px`. Ces deux valeurs placent les bords horizontaux juste à y = 170 et y = 190, en 188 caractères, et 698 pixels changent.
- Pas d'espace après un `%`, ni avant le `#` du contour. Avec un seul de ces espaces, la même image prend 187 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 196 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 999 pixels diffèrent de la cible. Ils sont tous sur les bords des formes, à moins de 1px :

- 288 sur les courbes de l'arche et du demi-disque ;
- 202 sur les rangées y = 169 et y = 190, parce que les branches horizontales vont de 169,57 à 190,36 au lieu de 170 à 190 ;
- 509 sur les bords des branches obliques.

La page ne doit pas avoir de doctype. Avec un doctype, body n'a pas de hauteur et html ne fait que 16px de haut. Le carreau fait alors 15px de haut, il se répète sur tout le canevas, et 52 040 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
