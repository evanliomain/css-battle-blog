---
title: "7cm suffisent à body, pas à html : deux triangles orange en 88 caractères"
ref: 2024-12-18
permalink: /fr/2024/12/18/7cm-suffisent-a-body-pas-a-html/
description: "Comment un border-image peint html tout en jaune, et comment le même border-image, sur un body un peu plus petit, peint les deux triangles de la cible CSS Battle du 18 décembre 2024."
target: /assets/targets/2024-12-18.png
target_url: https://cssbattle.dev/play/x9geaUWT0UyazQpMh9ki
colors: ["#fae29e", "#ea9a52"]
player: selenit
chars: 88
score: 772.9
match: 100
code: |
  <style>*{border-image:radial-gradient(#EA9A52 7cm,#FAE29E 0)1.7%/50%min(146% - 4in)space
---

La cible du 18 décembre montre deux triangles orange sur un fond jaune pâle. Ils sont dos à dos, avec un vide vertical entre eux. Ilya Streltsyn dessine tout avec une seule déclaration, un `border-image` donné à html et à body. Il ne garde que le bout des quatre coins d'un dégradé, et l'étire. L'orange de ce dégradé s'arrête à 7cm du centre. Sur html, cela ne suffit pas pour atteindre les morceaux des coins : ils sont tout jaunes, et ils font le fond. body fait 8px de moins de chaque côté, et l'orange y entre : cela fait les triangles.

Les **Couleurs pédagogiques** permettent de distinguer le jaune de html de celui de body, et la **Vue large** montre les ellipses entières.

{% include animations/2024-12-18.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  border-image:
    radial-gradient(
      #EA9A52 7cm,           /* orange jusqu'à 264,6px, en largeur */
      #FAE29E 0              /* jaune ensuite, avec un bord net */
    )
    1.7% /                   /* découpe : des coins minuscules */
    50%                      /* haut et bas : la moitié de la hauteur */
    min(146% - 4in)          /* côtés : 200px sur html, 176,6px sur body */
    space                    /* seulement des morceaux entiers */
```

## Comment ça marche

### 1. Deux boîtes, à 8px près

Il n'y a qu'une balise `<style>`. Le navigateur la met dans head, et ajoute html et body. head et style ne sont pas affichés, il reste donc deux boîtes.

La page n'a pas de doctype, elle est donc en mode quirks, où html et body remplissent la hauteur de la fenêtre. body garde sa marge par défaut, 8px dans Chrome.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 8 à 392 | 8 à 292 | 384 × 284px |

Aucune des deux n'a de bordure : le style calculé est `none`, et l'épaisseur est de 0px. L'image de bordure est peinte quand même, car le code lui donne ses propres épaisseurs.

### 2. Les mêmes 7cm dans deux boîtes

Un dégradé radial est une ellipse par défaut, et sa taille est celle qui passe par les coins de la boîte. Son rayon horizontal est la moitié de la largeur fois √2 : 282,8px sur html, 271,5px sur body.

`7cm` se mesure sur ce rayon. Cela fait 264,6px dans les deux boîtes, car une longueur ne suit pas la boîte. En allant du centre vers un coin, l'orange s'arrête donc à :

- 264,6 ÷ 282,8 = 93,5 % sur html ;
- 264,6 ÷ 271,5 = 97,4 % sur body.

### 3. Une découpe entre les deux

`1.7%` coupe l'image à 1,7 % de chaque bord. Les morceaux des coins sont minuscules : 6,8 × 5,1px sur html, 6,5 × 4,8px sur body. Le coin intérieur d'un morceau est à 100 − 2 × 1,7 = 96,6 % du chemin vers le coin de la boîte, sur les deux.

- Sur html, l'orange s'arrête avant, à 93,5 %. Les quatre morceaux sont tout jaunes.
- Sur body, il va un peu plus loin, à 97,4 %. Un triangle orange entre dans chaque morceau, sur environ la moitié de sa largeur et la moitié de sa hauteur.

### 4. html peint le fond

`50%` est la hauteur des bordures du haut et du bas : la moitié de la boîte. L'épaisseur des côtés est `min(146% - 4in)`. Un pouce fait 96px, donc 4in font 384px. Sur html, 1,46 × 400 − 384 = 200px, la moitié de la largeur.

Chaque coin est étiré sur 200 × 150px. Les quatre se touchent au milieu, et couvrent le canevas en jaune. Avec html seul, les 120 000 pixels sont en `#fae29e`.

### 5. body peint les triangles

Sur body, la même formule donne 1,46 × 384 − 384 = 176,6px. C'est moins que la moitié de 384. Chaque coin est étiré sur 176,6 × 142px, soit 27 fois plus large et 29 fois plus haut.

Les deux coins de gauche se rejoignent à y = 150, et leurs parties orange font un triangle. Les deux de droite font l'autre. Le côté vertical d'un triangle est simplement l'endroit où le morceau s'arrête.

La pente est un bout d'ellipse, elle n'est donc pas tout à fait droite. Mais le morceau est si petit qu'une fois étiré, il ne s'écarte d'une ligne droite que de 0,23px, d'après mon calcul.

### 6. Le vide

Entre les coins de gauche et ceux de droite, il reste 384 − 2 × 176,6 = 30,7px. Mon Chrome peint les coins sur 176px de large, le vide fait donc 32px, de x = 184 à x = 216.

C'est la place du bord du haut et du bord du bas. Leur morceau fait 370,9 × 4,8px. Étiré à 142px de haut, il fait 10 910px de large. `space` répète un morceau autant de fois qu'il tient en entier. Ici, il tient zéro fois, donc rien n'est peint.

Les côtés n'ont plus de hauteur, puisque le haut et le bas prennent 50 % chacun. Le centre n'est peint qu'avec le mot `fill`. Le vide reste donc transparent, et il montre le jaune de html. Le cadre de 8px autour de body aussi.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| triangle de gauche | 98 à 184 | 80 à 219 |
| triangle de droite | 216 à 301 | 80 à 219 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change par rapport à mon rendu du code officiel.

- La règle n'a pas de `background`. Avec la simple épaisseur `46%` (76 caractères), body reçoit les mêmes 176,6px, mais html seulement 184px. Il reste une bande blanche au milieu, de 32px de large, sur toute la hauteur. La remplir avec `background:#FAE29E;` donne la même image en 95 caractères. La formule qui convient aux deux boîtes en prend 88.
- `min()` avec une seule valeur se contente de la calculer, comme `calc()`, avec une lettre de moins. Avec `calc()`, la même image prend 89 caractères.
- Les espaces autour du signe moins sont obligatoires. Avec `146% -4in` (87 caractères), la déclaration n'est pas valide, et le canevas est blanc.
- `4in` a deux caractères de moins que `384px`, qui donne la même image en 90 caractères.
- `7cm` a un caractère de moins que `70mm`, qui donne la même image en 89 caractères. La marge d'erreur est faible : avec `6.9cm`, il n'y a plus d'orange du tout. Avec `7.1cm`, il y a 76 128 pixels orange, au lieu de 12 068.
- `1.7%` doit être précis aussi. Avec `2%` (86 caractères), les triangles sont bien plus grands, et 13 684 pixels changent. Avec `1%` (86 caractères), il n'y a pas d'orange.
- `space` coûte 5 caractères. Sans lui (83 caractères), les morceaux du haut et du bas sont serrés dans le vide. Ils sont orange, et 9 088 pixels changent.
- Sans `50%` (85 caractères), la formule sert aussi pour les hauteurs. Elle ne donne que 54px sur html, et 79 348 pixels changent.
- Le `*` est nécessaire pour html. Avec `body` à la place (91 caractères), 20 032 pixels deviennent blancs : le vide et le cadre.
- La marge par défaut de body fait une partie du travail. Avec `margin:0;` en plus, body a la taille de html, et les triangles disparaissent.
- La seconde couleur a la position `0`, qui veut dire « juste après la première ». Sans elle (86 caractères), l'orange fond dans le jaune, et 107 875 pixels changent.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 97 caractères.

## Si vous l'essayez chez vous

La cible est un JPEG, et ses couleurs sont un peu décalées : son fond est surtout en `#fae19e` au lieu de `#fae29e`, et son orange surtout en `#ea9a53` au lieu de `#ea9a52`. Dans mon Chrome (version 159 au moment d'écrire), tous les pixels du canevas en diffèrent, de 72 niveaux sur 255 au plus, le long des pentes, qui ne sont pas lissées dans mon rendu. Quand je donne à chaque pixel de la cible la plus proche des deux couleurs, 123 pixels diffèrent. Ils sont tous sur les pentes, à 1px au plus.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 8px de haut et body 0px. Il reste une bande jaune de 8px en haut, et le reste est blanc. Le juge de CSS Battle donne 100 % au code officiel.
