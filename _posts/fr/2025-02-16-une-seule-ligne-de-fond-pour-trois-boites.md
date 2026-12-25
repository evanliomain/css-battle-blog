---
title: "Une seule ligne de fond pour trois boîtes : un 6, un disque et un anneau en 204 caractères"
ref: 2025-02-16
permalink: /fr/2025/02/16/une-seule-ligne-de-fond-pour-trois-boites/
description: "Comment une seule déclaration background, avec deux variables, peint html, body et un lien pour dessiner la cible CSS Battle du 16 février 2025."
target: /assets/targets/2025-02-16.png
target_url: https://cssbattle.dev/play/xB7hCEdOEGdG2o1rdZla
colors: ["#668884", "#eed9d9"]
player: selenit
chars: 204
score: 657.23
match: 100
code: |
  <a><style>a{padding:60 46;--p:0 0/200%207%;box-shadow:1q 1in 0-33q#668884}*{--g:#0000 30px,#668884;+*{--g:#668884 0 32q,#EED9D9;--p:}background:radial-gradient(1q,var(--g)0 60px,#0000)var(--p,0/50%#EED9D9
---

La cible du 16 février montre un dessin gris-vert sur un fond rose pâle. Il ressemble à un 6, un gros point et un « o ». Les deux anneaux sont coupés, du côté du point, par un cercle rose. Ilya Streltsyn n'écrit `background` qu'une fois, pour trois boîtes : html, body et un lien vide. Deux variables changent ce que peint chaque boîte : deux anneaux sur html, un disque et un cercle rose sur body, un quart d'anneau sur le lien. L'ombre du lien dessine la barre du 6.

Les **Couleurs pédagogiques** montrent quelle boîte peint quoi, et la **Vue large** montre la boîte du lien, qui commence au-dessus du canevas.

{% include animations/2025-02-16.html lang=page.lang %}

## Le code, aéré

```css
<a>                                /* un lien vide, dans body */
<style>
a {
  padding: 60 46;                  /* 92px de large, 120px de haut plus une ligne */
  --p: 0 0/200%207%;               /* une tuile, plus grande que la boîte */
  box-shadow: 1q 1in 0-33q#668884; /* 96px plus bas, 31,2px de moins par côté */
}
* {                                /* html, body et a */
  --g: #0000 30px,#668884;         /* un trou, puis du gris-vert : un anneau */
  + * {                            /* body seulement */
    --g: #668884 0 32q,#EED9D9;    /* un disque gris-vert, puis du rose */
    --p:;                          /* vide */
  }
  background:
    radial-gradient(
      1q,
      var(--g)0 60px,              /* la dernière couleur de --g s'arrête à 60px */
      #0000                        /* plus rien ensuite */
    )
    /* html seulement : des tuiles larges de 200px, sur du rose */
    var(--p,0/50%#EED9D9
```

## Comment ça marche

Les tailles du lien dépendent de la police par défaut. Celles qui suivent sont avec Times New Roman, qui met le 6 au même endroit que la cible. Dans mon Chrome, la police par défaut est Times, et une partie du 6 se décale de 1px : voir la fin de l'article.

### 1. Trois boîtes, une déclaration

Le navigateur ajoute html et body. `<a>` va dans body. Il n'est jamais fermé, `<style>` se retrouve donc à l'intérieur. Trois boîtes sont affichées : html, body et `a`.

Le `*` les vise toutes les trois. Il leur donne le même `background` et le même `--g`. Le `+*` écrit à l'intérieur veut dire `*+*` : un élément qui suit un frère. C'est le cas de body seulement, qui vient après head. `a` est le premier enfant de body, et `<style>` est le premier enfant de `a`.

Voici ce que je lis dans chaque boîte :

| | taille | `--g` | `--p` |
| --- | --- | --- | --- |
| html | 400 × 300px | `#0000 30px,#668884` | absente : la valeur de secours `0/50%#EED9D9` |
| body | 384 × 284px | `#668884 0 32q,#EED9D9` | vide |
| `a` | 92 × 137px | `#0000 30px,#668884` | `0 0/200%207%` |

Une variable s'hérite, mais seulement si aucune règle ne la fixe. `a` est dans body, et pourtant il ne reçoit pas le disque : le `*` le vise aussi, et lui redonne l'anneau. Pour `--p`, c'est différent. Le `*` ne la fixe pas. Sans son propre `--p`, `a` hériterait donc de celui de body, qui est vide.

### 2. Un dégradé coupé en deux

`1q` est le rayon du dégradé, moins de 1px. Une autre longueur irait aussi : les positions des couleurs sont toutes en px ou en q, elles n'en dépendent donc pas. Il est là pour que le dégradé soit un cercle.

`--g` ne contient que le début de la liste des couleurs. Sa dernière couleur n'a pas de position. La position vient après la variable, dans `0 60px`. Avec l'anneau, le navigateur lit :

`#0000 30px, #668884 0 60px, #0000`

Une couleur avec deux positions remplit tout ce qu'il y a entre les deux. Le `0` est plus petit que les 30px d'avant, il est donc remonté à 30px. Le résultat est transparent jusqu'à 30px, gris-vert de 30 à 60px, puis de nouveau transparent, sans flou entre les deux.

### 3. html : deux anneaux

Sur html, `--p` n'existe pas. `var(--p,0/50%#EED9D9` prend ce qui suit la virgule : la position `0`, la taille `50%`, et le rose comme couleur de fond.

Les tuiles font 200px de large et 300px de haut. Il y en a deux côte à côte, donc deux anneaux, centrés en (100 ; 150) et (300 ; 150).

### 4. body : le disque et la coupe

Sur body, `--p:` n'a rien après les deux-points. C'est une valeur valide, et elle est vide. La valeur de secours ne sert pas : pas de 50 %, et pas de rose qui cacherait html.

Le dégradé est alors centré dans la boîte de body. Avec sa marge de 8px, cette boîte fait 384 × 284px, et son centre est en (200 ; 150). En mode quirks, body remplit la hauteur de la fenêtre.

`--g` donne un disque gris-vert d'un rayon de `32q`, soit 30,24px, puis du rose jusqu'à 60px. body est peint par-dessus html. Son cercle rose va de x = 140 à x = 260, et les deux anneaux vont jusqu'à x = 160 et x = 240. Il mord donc dans chacun d'eux.

### 5. a : un quart d'anneau

Le lien n'a pas de texte. C'est son padding qui fait la boîte : 2 × 46 = 92px de large. En hauteur, il y a 60px au-dessus et en dessous d'une ligne vide, et cette ligne fait 17px de haut en Times New Roman : 137px. La ligne commence à y = 8. La boîte va donc de y = −52 à y = 85, et de x = 8 à x = 100.

`200%207%` donne une tuile de 184 × 283,6px, plus du double de la boîte. L'anneau est au milieu de la tuile :

- 200 % met le centre sur le bord droit de la boîte, à x = 100 ;
- 207 % le met 4,8px sous le bord du bas, à y = 89,8.

Seule la partie en haut à gauche de la tuile est dans la boîte. On y voit un quart de l'anneau, sans ses 4,8 derniers pixels. C'est le haut du 6.

### 6. L'ombre : la barre

Le quart s'arrête à y = 85, et l'anneau de html est plus bas. L'ombre de `a` les relie. C'est une copie de la boîte, décalée de `1in`, soit 96px, vers le bas, et de `1q` vers la droite. Le `-33q` lui enlève 31,2px de chaque côté.

Ce qui reste va de x = 40,1 à x = 69,8, et de y = 75,2 à y = 149,8. Une ombre n'est pas peinte dans sa propre boîte. La barre se voit donc à partir de y = 85, là où le quart s'arrête. Elle finit au milieu de l'anneau, là où il va le plus à gauche.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| anneaux, bord extérieur | 40 à 160 et 240 à 360, avant la coupe | 90 à 210 |
| anneaux, trous | 70 à 130 et 270 à 330 | 120 à 180 |
| disque | 170 à 230 | 120 à 180 |
| cercle rose | 140 à 260 | |
| haut du 6 | jusqu'à 100 | bord extérieur 30, bord intérieur 60 |
| barre du 6 | 40 à 70 | |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Sans variables, il faut écrire le dégradé deux fois. La façon la plus courte que j'ai trouvée prend 250 caractères pour la même image.
- Le `--p:` vide prend 5 caractères avec son point-virgule. Sans lui (199 caractères), body reçoit aussi le rose et les tuiles de 50 %. Il cache html, et 21 680 pixels changent.
- Sans le `--p` de `a` (187 caractères), `a` hérite de la valeur vide. Son anneau se place au milieu de sa boîte, qui le coupe des deux côtés, et 2 858 pixels changent.
- `0 0` a besoin de ses deux zéros. Avec un seul (202 caractères), la tuile est centrée en hauteur, et 2 629 pixels changent.
- Avec `200%200%` (204 caractères aussi), le centre est sur le bord du bas de la boîte. Le haut du 6 remonte, et 435 pixels changent.
- `+*{` est écrit dans le `*`. Avec une règle `body` à part, la même image prend 206 caractères.
- `background` vient en dernier, après la règle imbriquée. Le code peut alors s'arrêter au milieu de `var()`. Avec `)}</style>`, la même image prend 214 caractères.
- Le `0` devant `60px` garde un bord net. Sans lui (202 caractères), les couleurs se fondent l'une dans l'autre, et 24 435 pixels changent.
- Sans `1q,` (201 caractères), le dégradé est une ellipse aussi grande que sa tuile, et 103 132 pixels changent.
- Le `1q` de l'ombre décale la barre de presque 1px. Avec `0` (203 caractères), la barre commence à x = 39,2, et 259 pixels changent. Avec `1px` (205 caractères), 130 pixels changent, de 8 niveaux de couleur au plus.
- `1in` prend un caractère de moins que `96px`, pour la même image.
- `32q` prend un caractère de moins que `30px`. Avec `30px` (205 caractères), 48 pixels changent autour du disque.
- `#0000` est plus court que `transparent`. Avec le mot écrit deux fois, la même image prend 216 caractères.
- Le padding n'a pas d'unité : le mode quirks le lit en pixels. Avec `px` deux fois, la même image prend 208 caractères.
- `200%207%`, `0-33q`, `33q#668884`, `50%#EED9D9` et `)0 60px` se passent tous d'un espace. Chaque espace ajouterait un caractère pour la même image.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 950 pixels diffèrent de la cible. Les formes sont les bonnes, avec un décalage : le haut du 6 est à y = 31 au lieu de 30.

Cela vient de la police. Par défaut, mon Chrome prend Times, où la ligne vide de `a` fait 18px de haut au lieu de 17. La boîte fait alors 138px de haut, et le centre de son anneau est 1px plus bas. Avec `font-family:times new roman` sur `a`, les bords sont à y = 30 et y = 60, comme sur la cible. Un Chrome headless plus ancien (version 134), où la police par défaut est Times New Roman, donne exactement cette image avec le code officiel.

Même ainsi, 867 pixels diffèrent. 839 d'entre eux sont à moins de 1px du bord d'une forme. Les 28 autres sont en bas de la barre, et ils sont décalés d'un seul niveau de couleur. Dans mon Chrome, les dégradés n'ont aucun lissage : sans l'ombre, mon rendu n'a que deux couleurs. La cible a des pixels lissés sur ses courbes.

La page ne doit pas avoir de doctype. Avec un doctype, le padding est ignoré, et 39 359 pixels changent. Avec `padding:60px 46px`, 38 296 pixels changent encore : body ne fait que 18px de haut, et html 34px, les dégradés ne sont donc pas centrés au même endroit. Le juge de CSS Battle donne 100 % au code officiel.
