---
title: "La barre est la partie laissée vide : un anneau sur un trait en 82 caractères"
ref: 2025-03-15
permalink: /fr/2025/03/15/la-barre-est-la-partie-laissee-vide/
description: "Comment une seule border-image sur html, au milieu jamais peint, dessine la cible CSS Battle du 15 mars 2025."
target: /assets/targets/2025-03-15.png
target_url: https://cssbattle.dev/play/r3VAqE9bFgqKDzqcdl5K
colors: ["#4e77ff", "#ffffff"]
player: selenit
chars: 82
score: 783.08
match: 100
code: |
  <style>&{border-image:radial-gradient(1q,#25fc 4em,#fff 0 1in,#25fc)214 72 54/auto
---

La cible du 15 mars montre un grand anneau blanc sur un fond bleu vif. Son bas se fond dans une barre blanche plus large, un peu comme un oméga. Ilya Streltsyn n'écrit aucun élément, seulement une balise `<style>`. Une seule `border-image` sur html peint le bleu et l'anneau. Elle laisse un rectangle vide au milieu : la page blanche apparaît, et c'est la barre.

Les **Couleurs pédagogiques** permettent de distinguer le blanc de l'anneau et le blanc de la page.

{% include animations/2025-03-15.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html : 400 × 300px */
  border-image:
    radial-gradient(
      1q,                       /* un cercle minuscule, 0,945px */
      #25fc 4em,                /* bleu à 80 %, jusqu'à 64px */
      #fff 0 1in,               /* blanc, de 64px à 96px */
      #25fc                     /* bleu à nouveau, dès 96px */
    )
    214 72 54                   /* coupes : haut, côtés, bas */
    /auto                       /* chaque morceau à sa vraie taille */
```

## Comment ça marche

### 1. Une boîte, tout le canevas

Le navigateur ajoute html, head et body. head et style ne sont pas affichés. body est bien là, mais il est vide et sans couleur : il ne peint rien.

En dehors de toute autre règle, `&` vise html. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit la fenêtre : 400 × 300px. Il n'a pas de fond, le canevas reste donc blanc.

### 2. Un disque et un anneau

Le dégradé part du centre de html, en (200 ; 150). Ici, 1em fait 16px et 1in fait 96px :

| | de | à |
| --- | --- | --- |
| disque bleu | 0 | `4em`, 64px |
| anneau blanc | 64px | `1in`, 96px |
| bleu | 96px | les bords |

Le `0` de `#fff 0 1in` est un raccourci. Une couleur ne peut pas commencer avant la fin de la précédente, le `0` est donc repoussé à 64px. Le bleu s'arrête et le blanc commence au même endroit : le bord est net.

### 3. Un cercle trop petit, exprès

`1q` vaut un quart de millimètre, 0,945px. C'est la taille du dégradé, et elle sert à deux choses :

- une seule longueur donne un cercle. Sans elle, le dégradé est une ellipse, plus large que haute ;
- elle rend net le bord extérieur de l'anneau. Le dernier `#25fc` n'a pas de position, il est donc au bord du cercle, à 0,945px. C'est avant 96px, il est donc repoussé à 96px, là où le blanc s'arrête.

Avec `circle` à la place de `1q`, le bord du cercle est loin, dans les coins du canevas. Le blanc passe alors lentement au bleu.

### 4. Un bleu à 80 %

`#25fc` a quatre chiffres. Le dernier est l'opacité : `c` vaut 80 %. C'est `#2255ff`, avec le blanc du canevas qui passe à travers :

| | `#2255ff` | sur du blanc, à 80 % | cible |
| --- | --- | --- | --- |
| rouge | 34 | 34 × 0,8 + 255 × 0,2 = 78,2 | 79 |
| vert | 85 | 85 × 0,8 + 255 × 0,2 = 119 | 119 |
| bleu | 255 | 255 | 255 |

Dans mon rendu, le rouge vaut 78 sur la plupart des pixels bleus et 79 sur les autres.

### 5. Neuf morceaux, huit peints

Une image de bordure est découpée en neuf morceaux : quatre coins, quatre côtés et un milieu. `214 72 54` donne la distance des coupes : 214px depuis le haut, 72px depuis la gauche et la droite, 54px depuis le bas.

`auto` donne à chaque bande de la bordure la taille de sa découpe. J'obtiens la même image en écrivant `214px 72px 54px`. Le dégradé est aussi grand que html, chaque morceau retombe donc là où il a été coupé, à la même taille. Rien n'est étiré. En dehors du milieu, l'image est la même qu'avec ce dégradé en simple fond.

html n'a pas de bordure, et il n'en a pas besoin : `border-image` apporte sa propre épaisseur.

### 6. Le milieu est la barre

Le morceau du milieu n'est pas peint : il faudrait le mot `fill`. Il mesure 400 − 2 × 72 = 256px de large et 300 − 214 − 54 = 32px de haut. On y voit le canevas blanc.

Pour vérifier, j'ai donné un fond rouge à html. L'anneau reste blanc, et toute la barre devient rouge.

La barre a l'épaisseur de l'anneau, 32px, et elle est alignée avec lui. Le disque bleu finit à y = 150 + 64 = 214, le haut de la barre. L'anneau finit à y = 150 + 96 = 246, le bas de la barre. Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| anneau | 104 à 296 | 54 à 246 | 192px de large, 32px d'épaisseur |
| barre | 72 à 328 | 214 à 246 | 256 × 32px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La barre coûte 16 caractères. Avec le même dégradé en `background`, et rien après (66 caractères), la barre disparaît, il ne reste que l'anneau, et 5 018 pixels changent.
- `#25fc` a deux caractères de moins que `#4f77ff`, le bleu de la cible, et il est écrit deux fois. Avec `#4f77ff`, le code prend 86 caractères. Avec trois chiffres seulement, le bleu le plus proche est `#57f` (80 caractères), mais son rouge vaut 85 au lieu de 79.
- `1q` remplace un mot et une position. Avec `circle`, et un `0` après le dernier bleu, la même image prend 88 caractères. Sans ce `0` (86 caractères), l'anneau devient flou, et 86 014 pixels changent. Sans aucune taille (79 caractères), 93 634 pixels changent.
- `#fff 0` a deux caractères de moins que `#fff 4em`, où la position est écrite une seconde fois.
- `4em` a un caractère de moins que `64px`, et `1in` un de moins que `96px`. Chacune de ces deux valeurs donne la même image en 83 caractères.
- La coupe de gauche n'est pas écrite : elle copie celle de droite. Avec `214 72 54 72`, la même image prend 85 caractères. Avec `214 72` (79 caractères), le bas copie le haut. Les deux bandes ne tiennent plus dans 300px, elles sont écrasées, et 24 450 pixels changent.
- Les coupes n'ont pas d'unité. Avec `px` (88 caractères), la déclaration n'est pas valide, et la page reste blanche.
- `/auto` est nécessaire. Sans lui (77 caractères), l'image prend l'épaisseur de la bordure, qui est nulle, et la page reste blanche.
- `/auto` est aussi plus court que les vraies tailles. Avec `/214px 72px 54px`, la même image prend 93 caractères.
- `&` a trois caractères de moins que `html`. Le `*` est aussi court, mais il vise aussi body. body peint alors sa propre image par-dessus la première, et 90 818 pixels changent.
- Pas d'espace entre le `)` et le `214`. Avec un espace, la même image prend 83 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 91 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les bords rectilignes sont au même endroit que sur la cible. 420 pixels diffèrent sur les deux cercles de l'anneau, à moins de 1px de la courbe : le dégradé a des bords durs, la cible a des bords lissés. Sur le bleu uni, 78 682 pixels ont un rouge à 78 au lieu de 79, ce qui ne se voit pas.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 8px de haut, l'image est écrasée dans cette bande, et 96 362 pixels changent. Avec `;height:300px` ajouté à la fin, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
