---
title: "Une découpe de 40, trop grande pour body : un cadre à quatre carrés en 102 caractères"
ref: 2025-03-16
permalink: /fr/2025/03/16/une-decoupe-trop-grande-pour-body/
description: "Comment une seule border-image sur html et body, et un zoom qui compte deux fois, dessinent la cible CSS Battle du 16 mars 2025."
target: /assets/targets/2025-03-16.png
target_url: https://cssbattle.dev/play/NkhAQ3q5hgG6BFMP39Ll
colors: ["#eac049", "#51a499"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 102
score: 751.31
match: 100
code: |
  <style>&{margin:28%81;background:#EAC049}*{border-image:conic-gradient(#51A499 0 0)40/10px/26px;zoom:2
---

La cible du 16 mars montre un cadre carré bleu-vert sur un fond jaune doré, avec un carré plein plus large à chacun de ses quatre coins, comme un outil de sélection. James Whitehead donne la même `border-image` et le même zoom à html et à body. Pour body, le zoom compte deux fois. La découpe de l'image y devient trop grande : les côtés disparaissent, et il ne reste que quatre carrés.

Les **Couleurs pédagogiques** permettent de distinguer html et body.

{% include animations/2025-03-16.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html */
  margin: 28%81;                /* 112px et 162px : un carré de 76px */
  background: #EAC049           /* va au canevas */
}
* {                             /* html, et body à l'intérieur */
  border-image:
    conic-gradient(
      #51A499 0 0               /* une couleur unie */
    )
    40                          /* découpe : 80px sur html, 160px sur body */
    /10px                       /* épaisseur : 20px, puis 40px */
    /26px;                      /* débord : 52px, puis 104px */
  zoom: 2                       /* html à ×2, body à ×4 */
```

## Comment ça marche

### 1. Deux boîtes, deux zooms

Le code n'a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

En dehors de toute autre règle, `&` vise html. `*` vise tous les éléments. html reçoit donc `zoom:2`, et body aussi. Mais body est dans html, qui est déjà zoomé : les deux zooms se multiplient, et body est à ×4.

La même déclaration donne deux séries de tailles :

| | écrit | html, ×2 | body, ×4 |
| --- | --- | --- | --- |
| découpe | `40` | 80px | 160px |
| épaisseur | `10px` | 20px | 40px |
| débord | `26px` | 52px | 104px |

### 2. Deux petits carrés au centre

Les marges haute et basse de html sont à `28%`. Un pourcentage se compte sur la largeur, même pour ces deux-là : 28 % de 400px font 112px. Le zoom n'y change rien. Les marges des côtés, `81`, sont doublées : 162px.

La page n'a pas de doctype, elle est donc en mode quirks. Le `81` sans unité est lu en pixels, et html remplit la hauteur de la fenêtre, moins ses marges. Il reste 400 − 2 × 162 = 76px dans un sens, et 300 − 2 × 112 = 76px dans l'autre.

body n'a pas de marge dans le code. Il garde les 8px que lui donne le navigateur, et le zoom en fait 32px. En mode quirks, body remplit aussi la hauteur de html : un carré de 76 − 2 × 32 = 12px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 162 à 238 | 112 à 188 | 76 × 76px |
| body | 194 à 206 | 144 à 156 | 12 × 12px |

### 3. Une image de bordure sans bordure

Aucune des deux boîtes n'a de bordure. L'image s'affiche quand même, car `border-image` donne sa propre épaisseur, `10px`. Une épaisseur sans unité serait un multiple de la bordure, donc un multiple de zéro.

Le débord pousse ensuite l'image hors de la boîte. Autour de html, elle couvre 76 + 2 × 52 = 180px. Autour de body, 12 + 2 × 104 = 220px. La plus petite boîte a donc la plus grande image.

### 4. Sur html, la découpe laisse de la place aux côtés

Le dégradé n'a qu'une couleur, avec deux positions, `0 0` : l'image est d'un bleu-vert uni. Elle n'a pas de taille à elle, elle est donc aussi grande que la zone à couvrir.

Une image de bordure est découpée en neuf morceaux : quatre coins, quatre côtés et un milieu. La découpe dit à quelle distance des bords il faut couper. Sur html, l'image fait 180px de large, et les coupes sont à 80px des bords. Entre deux coins, il reste 180 − 2 × 80 = 20px.

C'est assez pour les côtés. Chaque bande est étirée de 20px à 140px, entre deux coins de 20 × 20px. Le milieu n'est pas peint : il faudrait le mot `fill`. On obtient un cadre complet, de 20px d'épaisseur.

### 5. Sur body, la découpe prend tout

L'image de body fait 220px de large, et les coupes sont à 160px des bords. Deux fois 160 font 320px, plus que l'image entière. Les coins se chevauchent, et il ne reste rien pour les côtés. Un côté sans image n'est pas peint.

Les coins sont toujours là, chacun dans un carré de 40 × 40px. body donne quatre carrés, et rien entre eux.

J'ai vérifié la limite en changeant la découpe. De `28` à `44` compris, je vois la même image. Avec `27`, les côtés de body apparaissent : 2 × 108 = 216px, moins que 220. Avec `45`, ce sont les côtés de html qui disparaissent : 2 × 90 = 180px, toute l'image.

### 6. Les deux formes ensemble

body est peint après html, ses carrés passent donc sur les coins du cadre. Tout a la même couleur, le chevauchement ne se voit donc pas. Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| cadre | 110 à 290 | 60 à 240 | 180 × 180px, 20px d'épaisseur |
| carrés de gauche | 90 à 130 | 40 à 80, 220 à 260 | 40 × 40px chacun |
| carrés de droite | 270 à 310 | 40 à 80, 220 à 260 | 40 × 40px chacun |

Le jaune est le fond de html. Il va à tout le canevas.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les quatre carrés coûtent deux caractères. Avec la `border-image` et le zoom dans `&{…}`, et sans règle `*` (100 caractères), il ne reste que le cadre, et 4 800 pixels changent.
- `zoom:2` sur `*` donne la seconde série de tailles. Sans zoom, avec une `border-image` pour html, une pour body et les vraies tailles écrites, la même image prend 161 caractères.
- Avec `zoom:2` dans la première règle (102 caractères aussi), body n'est qu'à ×2. Son image fait 148px de large, moins que celle de html. Les carrés ne dépassent plus, et 5 824 pixels changent.
- La découpe n'a pas d'unité, le zoom compte donc pour elle. Un pourcentage est la même part des deux images. Avec `40%` (103 caractères), body a aussi ses côtés. Avec `50%` (103 caractères), html perd les siens. Dans les deux cas, 11 200 pixels changent.
- L'épaisseur a besoin de son unité. Avec `10` (100 caractères), rien n'est peint : les 17 600 pixels bleu-vert disparaissent. Le débord aussi a besoin de la sienne. Avec `26` (100 caractères), il vaut zéro, et 19 344 pixels changent.
- Pas besoin de `border-style`, puisque l'épaisseur est dans `border-image`.
- La marge de body n'est pas écrite. Avec `body{margin:0}` en plus (116 caractères), ses carrés s'écartent de 32px, et 10 688 pixels changent.
- `28%81` se passe d'espace après le `%`. Avec un espace, la même image prend 103 caractères.
- `&` a trois caractères de moins que `html`, et donne la même image.
- `0 0` fait un dégradé avec une seule couleur. Avec la couleur écrite deux fois, `#51A499,#51A499`, la même image prend 106 caractères.
- `conic-gradient` a un caractère de moins que `linear-gradient`. Avec une couleur unie, l'image est la même.
- Pas d'espace entre le `)` et le `40`. Avec un espace, la même image prend 103 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 111 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est identique à la cible : pas un seul pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, la marge et son `81` sans unité sont ignorés, et 31 040 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, html ne fait que 32px de haut, et 11 360 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
