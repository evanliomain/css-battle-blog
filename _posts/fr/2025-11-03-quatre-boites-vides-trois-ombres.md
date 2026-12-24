---
title: "Quatre boîtes vides, une liste de trois ombres : une montre en 157 caractères"
ref: 2025-11-03
permalink: /fr/2025/11/03/quatre-boites-vides-trois-ombres/
description: "Comment body et trois images vides partagent une liste de trois ombres pour dessiner le disque et les deux colonnes de la cible CSS Battle du 3 novembre 2025."
target: /assets/targets/2025-11-03.png
target_url: https://cssbattle.dev/play/eGXPg2QDiu0FBm8AqJFj
colors: ["#62306d", "#e38f66"]
player: selenit
chars: 157
score: 689.58
match: 100
code: |
  <img><img><img><style>&{background:#62306D;*{color:E38F66;border-radius:2in;margin:226 125;box-shadow:0-4cm,0 32q,0 136q;*{padding:35 13;margin:-91-44 171 40
---

La cible du 3 novembre ressemble à une montre : un grand disque orange clair au centre d'un fond violet, avec une colonne orange au-dessus et une autre en dessous. Chaque colonne se termine par trois petites bosses rondes, et trois autres dépassent du bas du disque. Ilya Streltsyn ne peint rien dans les boîtes elles-mêmes. body et trois images vides partagent une seule liste de trois ombres, et ce sont les ombres qui dessinent tout.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres, et la **Vue large** montre celles qui finissent sous le canevas.

{% include animations/2025-11-03.html lang=page.lang %}

## Le code, aéré

```css
<img><img><img>              /* trois images sans source */
<style>
& {                          /* html */
  background: #62306D;       /* le canevas */
  * {                        /* body, et aussi les images */
    color: E38F66;           /* la couleur des ombres */
    border-radius: 2in;      /* 192px, plus que nécessaire */
    margin: 226 125;         /* body : 150px de large, dès y = 226 */
    box-shadow:
      0-4cm,                 /* 151,18px vers le haut */
      0 32q,                 /* 30,24px vers le bas */
      0 136q;                /* 128,5px vers le bas */
    * {                      /* les images */
      padding: 35 13;        /* 26 × 70px chacune */
      margin: -91-44 171 40  /* tous les 22px, dès y = 135 */
```

## Comment ça marche

### 1. Quatre boîtes vides

`&` vise html, le `*` placé dedans vise tout ce que html contient, et le second `*` vise ce qui est dans body. Les images reçoivent donc la couleur, l'arrondi et les ombres du premier `*`, comme body. Leur propre règle vient après et remplace la marge.

| | x | y | taille |
| --- | --- | --- | --- |
| body | 125 à 275 | 226 à 376 | 150 × 150px |
| image 1 | 165 à 191 | 135 à 205 | 26 × 70px |
| image 2 | 187 à 213 | 135 à 205 | 26 × 70px |
| image 3 | 209 à 235 | 135 à 205 | 26 × 70px |

Aucune n'a de fond. Une image sans source n'a rien à montrer non plus. Il ne reste que les ombres.

### 2. Les images donnent sa hauteur à body

Les images n'ont pas de taille à elles : c'est le padding qui la fait, 2 × 13 = 26px de large et 2 × 35 = 70px de haut.

Elles sont côte à côte sur une ligne. Chacune prend 40 + 26 − 44 = 22px en largeur, la suivante commence donc 22px plus loin et recouvre les 4 derniers pixels de la précédente. En hauteur, la ligne prend 70 − 91 + 171 = 150px. C'est la hauteur de body.

Les -91px font aussi sortir les images de body, vers le haut : 226 − 91 = 135.

### 3. Un seul arrondi, un cercle et trois pilules

`2in` fait 192px. C'est trop pour les quatre boîtes, le navigateur réduit donc l'arrondi jusqu'à ce que les coins tiennent : 75px pour body, 13px pour les images. body devient un cercle, et chaque image une pilule.

### 4. Trois ombres pour body, une seule sur le canevas

Les ombres n'ont pas de couleur, elles prennent donc celle de `color`. Voici où vont celles de body :

| ombre | déplacement | y |
| --- | --- | --- |
| `0-4cm` | 151,18px vers le haut | 74,82 à 224,82 |
| `0 32q` | 30,24px vers le bas | 256,24 à 406,24 |
| `0 136q` | 128,5px vers le bas | 354,5 à 504,5 |

La première est le grand disque. La troisième est sous le canevas.

La deuxième devrait se voir à partir de y = 256. Mais une ombre n'est jamais peinte sous sa propre boîte, même quand la boîte est vide. Le cercle de body la découpe, et il n'en reste qu'un croissant, sous le canevas. Avec `0 32q` seul sur body, et aucune ombre sur les images, le canevas reste violet.

### 5. Les trois mêmes ombres pour les images

Les images partent de plus haut, leurs trois ombres se voient donc toutes :

| ombre | y | ce qu'elle dessine |
| --- | --- | --- |
| `0-4cm` | -16,18 à 53,82 | la colonne du haut |
| `0 32q` | 165,24 à 235,24 | les bosses du disque |
| `0 136q` | 263,5 à 333,5 | la colonne du bas |

Les trois pilules se chevauchent de 4px. Elles forment donc une seule colonne de 70px de large, avec trois bouts ronds. Les images découpent aussi leur deuxième ombre, mais le disque est derrière elles et remplit cette partie.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| disque | 125 à 275 | à partir de 75 |
| colonne du haut | 165 à 235 | jusqu'à 54 |
| bosses | 165 à 235 | jusqu'à 235 |
| colonne du bas | 165 à 235 | à partir de 263 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une liste pour quatre boîtes. body n'a besoin que de sa première ombre. Avec `box-shadow:0-4cm` sur body et la liste complète sur les images, la même image prend 174 caractères.
- Chaque ombre a son rôle. Sans la première (151 caractères), 20 219 pixels changent. Sans `0 32q` (151 caractères), les bosses du disque disparaissent et 966 pixels changent. Sans `0 136q` (150 caractères), la colonne du bas disparaît et 2 455 pixels changent.
- `color` donne sa couleur aux trois ombres. Avec la couleur écrite dans chaque ombre et sans `color`, la même image prend 165 caractères.
- `color:E38F66` n'a pas de `#` : le mode quirks l'accepte. Avec le `#`, la même image prend 158 caractères. Le fond a besoin du sien : sans lui (156 caractères), le canevas n'est plus violet et 95 965 pixels changent.
- `2in` prend un caractère de moins que `75px`, qui donne la même image en 158 caractères. `50%` est aussi court que `2in`, mais les pilules deviennent des ellipses et 1 642 pixels changent.
- `4cm`, `32q` et `136q` évitent les `px`. `30px` à la place de `32q`, ou `128px` à la place de `136q`, donne 158 caractères. `0-151px` à la place de `0-4cm` en donne 159.
- C'est `padding` qui donne leur taille aux images. Avec `width:26;height:70` (162 caractères), mon Chrome dessine un cadre fin autour de chaque image, et 384 pixels changent.
- `<img>` vaut ses lettres. Avec trois `<a>` (151 caractères), les marges verticales ne comptent plus : body ne fait que 18px de haut, et 23 931 pixels changent.
- La troisième marge des images tient body ouvert. Avec `0` à la place de `171` (155 caractères), body n'a plus de hauteur, le disque disparaît, et 16 591 pixels changent.
- Les -44px gardent les images sur une seule ligne. Avec `-91 0 171 40` (156 caractères), la troisième image passe à la ligne, et 10 813 pixels changent.
- Pas d'espace avant un signe moins, dans `0-4cm` et dans `-91-44`. Chaque espace ajouterait un caractère pour la même image.
- Les règles sont imbriquées. Avec `&{background:#62306D}& *{` au début, la même image prend 159 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 174 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 168 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 944 pixels diffèrent de la cible. Pour 162 d'entre eux, l'écart est d'un seul niveau sur 255. Les 782 autres sont tous sur les bords des formes, à 1,5px au plus du contour. Les côtés des colonnes sont identiques.

La page fait 602px de haut, elle défile donc. Si la barre de défilement prend de la place, body rétrécit : avec une barre de 15px, je mesure 135px au lieu de 150px.

La page ne doit pas avoir de doctype. Avec un doctype, les valeurs sans unité et la couleur sans `#` sont ignorées, et 35 446 pixels changent. Ajouter les `px` et le `#` ne suffit pas : body fait alors 154px de haut, et 520 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
