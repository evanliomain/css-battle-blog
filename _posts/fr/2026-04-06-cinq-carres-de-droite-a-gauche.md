---
title: "Cinq carrés de droite à gauche : trois rangées en 244 caractères"
ref: 2026-04-06
permalink: /fr/2026/04/06/cinq-carres-de-droite-a-gauche/
description: "Comment une bordure et un clip-path partagés dessinent trois rangées, et comment une marge négative pose cinq images de droite à gauche, dans la cible CSS Battle du 6 avril 2026."
target: /assets/targets/2026-04-06.png
target_url: https://cssbattle.dev/play/QLe0Kvi38Z20upzDCEiK
colors: ["#1f1446", "#ffca00", "#4a9a88"]
player: jrojko
chars: 244
score: 639.09
match: 100
code: |
  <p a><p><a><a><a></a><p><img><img><img><img><img><style>&{background:#1F1446}[a],p *{border:var(--b,5vw#FFCA00)solid;border-radius:9q}p{margin:20 52 70;*{margin:0-340 0 240}a{margin:0 50 0 0;--b:32q#5B9C}+*{height:40}clip-path:inset(0 round 1in
---

La cible du 6 avril montre trois rangées sur un canevas bleu nuit : une longue pilule jaune, trois blocs verts et cinq petits carrés jaunes. Chaque rangée a des bouts ronds. Juraj Rojko dessine chaque rangée avec un paragraphe. Les formes ne sont que des bordures, et un seul `clip-path` arrondit les bouts des trois rangées. Les cinq carrés sont posés de droite à gauche, avec une grande marge négative.

Avec **Couleurs pédagogiques**, chaque type d'élément prend sa propre couleur.

{% include animations/2026-04-06.html lang=page.lang %}

## Le code, aéré

```css
<p a>                       <!-- rangée 1 : la longue pilule -->
<p><a><a><a></a>            <!-- rangée 2 : trois liens -->
<p><img><img><img><img><img> <!-- rangée 3 : cinq images -->
<style>
& { background: #1F1446 }   /* html : le canevas */
[a], p * {                  /* le premier p, les liens, les images */
  border: var(--b, 5vw #FFCA00) solid; /* 20px de jaune, sauf si --b existe */
  border-radius: 9q;        /* 8,5px */
}
p {
  margin: 20 52 70;         /* 280px de large, 70px entre les rangées */
  * { margin: 0 -340 0 240 } /* images : de droite à gauche */
  a {
    margin: 0 50 0 0;       /* liens : 50px entre eux */
    --b: 32q #5B9C;         /* 30px de vert une fois peints */
  }
  + * { height: 40 }        /* le deuxième et le troisième p */
  clip-path: inset(0 round 1in /* les bouts ronds */
  /* la fin du code ferme le reste */
```

## Comment ça marche

### 1. Trois paragraphes, presque sans balise fermante

Un `<p>` ne peut pas contenir un autre `<p>`. Quand un nouveau s'ouvre, le navigateur ferme donc le précédent. De la même façon, un nouveau `<a>` ferme celui qui est ouvert. J'ai lu le DOM dans mon Chrome : body a trois `<p>`. Le premier est vide, le deuxième contient trois `<a>` côte à côte, et le troisième contient cinq `<img>` et le `<style>`, qui ne s'affiche pas.

Les marges n'ont pas d'unité : les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px. body garde sa marge par défaut de 8px. Avec `52` de plus de chaque côté, un paragraphe commence à x = 60 et fait 400 − 2 × 60 = 280px de large.

Les marges verticales fusionnent : entre deux paragraphes, seule la plus grande de 70 et 20 compte. Les trois boîtes font 40px de haut et commencent à y = 20, 130 et 240.

### 2. La première rangée est une bordure

Le premier paragraphe n'a pas de contenu, sa hauteur est donc 0. Sa bordure fait `5vw`, soit 5 % de 400px : 20px. 20 en haut et 20 en bas donnent une barre de 40px de haut. L'attribut `a` sert à viser ce paragraphe tout seul, avec `[a]`.

L'épaisseur et la couleur de la bordure viennent de `var(--b,5vw#FFCA00)`. Quand `--b` n'existe pas, le navigateur prend ce qui suit la virgule. C'est le cas ici, et pour les images aussi.

### 3. Une découpe pour les trois rangées

`clip-path:inset(0 round 1in)` ne garde que l'intérieur de la boîte du paragraphe, avec des coins arrondis. `1in` fait 96px, mais deux coins de 96px ne tiennent pas dans 40px de haut. Le navigateur réduit le rayon jusqu'à ce qu'ils tiennent : 20px. Chaque bout est un demi-cercle, et la barre devient une pilule.

Cette règle est sur `p` : les deux autres rangées sont donc coupées de la même façon.

### 4. Des liens trop hauts

Pour les liens, `--b` existe : `32q#5B9C`. `32q`, c'est 32 quarts de millimètre, soit 30,24px, et mon Chrome calcule une bordure de 30px. Un lien est en ligne et vide : 30 + 0 + 30 = 60px de large. En hauteur s'ajoute la ligne de texte qu'il pourrait contenir, 18px dans mon Chrome : 30 + 18 + 30 = 78px.

getBoundingClientRect donne trois boîtes de 60 × 78 en x = 60, 170 et 280, de y = 100 à y = 178. Le deuxième paragraphe va de y = 130 à y = 170, grâce à `height:40`. Sa découpe enlève le haut et le bas des liens, y compris leurs petits coins ronds. Il reste les côtés droits, et seuls les bouts de la rangée sont ronds.

`#5B9C` est une écriture courte avec de la transparence : `#55BB99` à 80 %. Sur le bleu nuit, cela donne `#4a9a88`.

### 5. Cinq images, de droite à gauche

Une `<img>` sans source est vide : on ne voit que sa bordure, un carré de 40 × 40 avec des coins de 8,5px. Ses marges sont de 240px à gauche et de −340px à droite.

La marge gauche place la première image à 60 + 240 = 300, tout à droite de la rangée. La ligne a alors avancé de 240 + 40 − 340 = −60px. La deuxième image est donc 60px plus à gauche, à 240, et les suivantes sont à 180, 120 et 60. Il y a 20px entre deux carrés.

Pourquoi à reculons ? De gauche à droite, cinq carrés et leurs marges de 20px prennent 5 × 60 = 300px, plus que les 280px du paragraphe. Le cinquième passe à la ligne suivante, et la découpe le cache. Avec une ligne qui recule, il y a toujours de la place.

### 6. Les deux bouts de la rangée

La découpe s'applique aussi au troisième paragraphe. Elle arrondit le côté droit de la première image et le côté gauche de la dernière, avec un rayon de 20px. Tous les autres coins gardent leurs 8,5px.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- La valeur de repli de `var()` économise un caractère. Avec `border:5vw solid#FFCA00` dans la règle commune et `border:32q solid#5B9C` dans celle des liens, le code fait 245 caractères, et l'image est la même.
- `</a>` est la seule balise fermante. Sans elle (240 caractères), le navigateur ouvre un quatrième lien dans le troisième paragraphe, avec les images dedans. Elles héritent de `--b` et deviennent des carrés verts de 60 × 60 : 9 632 pixels changent. Avec les balises fermantes des autres liens et des deux premiers paragraphes (260 caractères), l'image est la même.
- La marge à reculons coûte trois caractères. Avec `margin:0 20 0 0` (241 caractères), le cinquième carré disparaît : 1 433 pixels changent. Ajouter `text-wrap:nowrap;` aux paragraphes le fait revenir, mais le code passe à 258 caractères.
- L'attribut est nécessaire. Sans lui et sans `[a],` (238 caractères), le premier paragraphe n'a pas de bordure : la pilule jaune disparaît, les autres rangées remontent, et 39 792 pixels changent.
- `height:40` ne vise que les paragraphes qui en suivent un autre. Avec `height:40` directement dans `p` (241 caractères), la première rangée devient un cadre de 80px de haut : 36 431 pixels changent. Sans aucune hauteur (231 caractères), la deuxième rangée ne fait que 18px de haut : 13 018 pixels changent.
- `clip-path` fait deux choses, la coupe et les bouts ronds. Avec `border-radius:1in;overflow:hidden` à sa place (250 caractères), la première rangée garde les coins de `9q` de `[a]`, qui pèse plus que `p` : 362 pixels changent.
- `1in` est plus court que `20px`. Avec `20px` (245 caractères), l'image est la même.
- `5vw` fait un caractère de moins que `20px`, et `32q` un de moins que `30px`. Chaque écriture longue donne 245 caractères et la même image. Les valeurs voisines de `32q` ne vont pas : 610 pixels changent avec `31q`, 480 avec `33q`.
- `#5B9C` fait deux caractères de moins que la couleur opaque `#4A9A88`. Avec la couleur opaque (246 caractères), aucun pixel ne change de plus de 8.
- L'imbrication évite de répéter `p`. Avec des règles séparées, `p{…}`, `p *{…}`, `a{…}` et `p+*{…}`, le code fait 248 caractères et l'image est la même.
- `&` fait trois caractères de moins que `html`. Avec `html` (247 caractères), l'image est la même.
- Pas d'espace avant un `#` ou un signe moins, ni après une parenthèse. Avec une espace dans `5vw #`, `) solid`, `0 -340` et `32q #` (248 caractères), l'image est la même.
- La fin du code ferme tout. Avec `)}</style>` (254 caractères), l'image est la même.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible. 573 pixels diffèrent de la cible de plus de 8 sur un canal. Tous sont sur les coins arrondis, à moins de 0,94px des courbes. Le vert est aussi un peu différent : `#4a9a88` dans mon rendu, `#4a9a86` dans la cible. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
