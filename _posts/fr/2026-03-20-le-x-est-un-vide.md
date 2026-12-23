---
title: "Le X est un vide : quatre pièces violettes en 181 caractères"
ref: 2026-03-20
permalink: /fr/2026/03/20/le-x-est-un-vide/
description: "Comment un seul dégradé, coupé en morceaux par border-image sur trois boîtes de taille nulle, donne la cible CSS Battle du 20 mars 2026 : quatre pièces violettes arrondies autour d'un X jaune."
target: /assets/targets/2026-03-20.png
target_url: https://cssbattle.dev/play/EUTCCc7nMttLoXXdSs9B
colors: ["#fade8b", "#a76dff", "#352939"]
player: gabriele19
chars: 181
score: 671.26
match: 100
code: |
  <p><style>*{+*{box-shadow:0 0 0 25vw#FADE8B}*{p{--x:.1%/42q/122q}rotate:45deg;font:257%a}margin:37.5%50%;border-image:radial-gradient(#A76DFF 1.231em,#352939 0)var(--x,316/265q/270q
---

La cible du 20 mars montre quatre pièces violettes, chacune arrondie d'un côté, autour d'un fin X jaune. Gabriele utilise trois boîtes sans aucune taille, et un seul `border-image` qui peint autour d'elles. Sur body, l'image est coupée en quatre coins qui ne se touchent pas tout à fait. Le vide entre eux, avec une ombre jaune derrière, est le X.

Les **Couleurs pédagogiques** distinguent les trois boîtes, et la **Vue large** montre jusqu'où l'image dépasse du canevas.

{% include animations/2026-03-20.html lang=page.lang %}

## Le code, aéré

```css
<p>
<style>
* {                                  /* html, body et p */
  + * {                              /* body, qui vient après head */
    box-shadow: 0 0 0 25vw #FADE8B;  /* un carré jaune de 200px */
  }
  * {                                /* body et p, mais pas html */
    p {
      --x: .1% / 42q / 122q;         /* une autre façon de couper l'image */
    }
    rotate: 45deg;                   /* les tours s'additionnent */
    font: 257% a;                    /* body : 41,12px, p : 105,7px */
  }
  margin: 37.5% 50%;                 /* plus rien pour la boîte */
  border-image:
    radial-gradient(#A76DFF 1.231em, #352939 0)  /* un disque sur fond sombre */
    var(--x, 316 / 265q / 270q       /* html et body : découpe / largeur / débord */
```

## Comment ça marche

Quand je dis qu'un pixel change, l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

### 1. Trois boîtes sur un point

Le navigateur ajoute html, head et body tout seul. Le p va dans body, et le `<style>` dans le p. head et `<style>` ne s'affichent pas, il reste donc trois boîtes : html, body et p.

Une marge en % est une part de la largeur du parent, même en haut et en bas. Pour html, 50 % de 400 font 200px à gauche et à droite, et 37,5 % de 400 font 150px en haut et en bas. Le canevas fait 400 × 300px, il ne reste donc rien : html est une boîte de 0 × 0px en (200 ; 150), le centre.

Pour body, le parent fait 0px de large. Ses marges valent 0, et celles du p aussi. Les trois boîtes font toutes 0 × 0px, sur le même point.

### 2. Une image autour d'un point

`border-image` prend une image, puis trois valeurs séparées par des `/` : la découpe, la largeur et le débord. Il n'a pas besoin de bordure ici, car la largeur est donnée.

Le débord pousse l'image hors de la boîte. Avec `270q`, soit 255,1px, de chaque côté d'un point, l'image est un carré de 510,2px. Le dégradé est dessiné dans ce carré : un disque au milieu, de `1.231em` de rayon, et la couleur sombre à partir de là. Une position de `0` ne peut pas venir avant la précédente, le sombre commence donc juste au bord du disque.

### 3. Quatre coins qui ne se touchent pas

La découpe dit où l'image est coupée, depuis chaque côté. `316` vaut 316px, plus de la moitié de l'image. Il ne reste donc rien pour les bords et le milieu, et seuls les quatre coins sont peints. Chaque coin prend 316 × 316px de l'image, et le disque entier est dedans. Le disque apparaît quatre fois.

La largeur dit quelle taille font les morceaux sur la page. `265q` vaut 250,4px. Chaque coin est réduit de 316 à 250,4px, à 79,2 % de sa taille, et le disque avec lui.

Deux morceaux de 250,4px font 500,8px, dans un carré de 510,2px. Il reste un vide de 9,4px entre les morceaux, en forme de signe plus. Rien n'y est peint.

### 4. Deux rayons pour un dégradé

Le rayon est en `em`, il suit donc la taille de la police.

- **html** garde la police par défaut, 16px. Le rayon fait 19,7px dans l'image, et 15,6px une fois réduit.
- **body** a `font:257%a`, donc 41,12px. Le rayon fait 50,6px dans l'image, et 40,1px une fois réduit.

Les centres des quatre disques sont à 53px du centre du canevas, dans les deux directions. En diagonale, cela fait 75px.

### 5. Le vide devient un X jaune

body a aussi une ombre, `0 0 0 25vw`, sans décalage ni flou. Elle s'étend de 100px de chaque côté du point : un carré jaune de 200px. Une ombre se peint avant le border-image de sa propre boîte. Les quatre morceaux sombres, avec leurs disques, recouvrent donc le carré jaune, sauf dans le vide. Il y reste un signe plus jaune, avec deux barres de 200 × 9,4px.

body tourne de 45°. Le signe plus devient un X, et les quatre disques passent en haut, à droite, en bas et à gauche, à 75px du centre.

html ne tourne pas. Il est derrière body, et sa couleur sombre remplit le reste du vide, au-delà du jaune. Ses quatre disques à lui sont derrière les barres jaunes et les morceaux de body, ils ne se voient donc jamais. Sans l'ombre (149 caractères), une partie apparaît dans le vide sous la forme de quatre tirets violets, avec un trou blanc au centre : 4 164 pixels changent.

### 6. Le p coupe la même image autrement

Pour le p, la police fait 257 % de celle de body : 105,7px. Le rayon du disque est de 130,1px. Le débord est de `122q`, soit 115,3px, l'image est donc un carré de 230,6px. Le disque est plus large que l'image, mais il n'atteint pas ses coins.

La découpe est de `.1%`, environ un quart de pixel. Seul un bord très fin de l'image est utilisé. De chaque côté, ce bord est violet au milieu et sombre aux deux bouts. La largeur, `42q`, l'étire à 39,7px.

- Les quatre coins sont sombres.
- Sur chaque bord, il y a un rectangle violet, de 80px de large et 39,7px de profondeur, avec du sombre des deux côtés.
- Le milieu n'est pas peint, car le code ne demande pas `fill`. Le X et les moitiés intérieures des disques restent visibles.

Le p tourne de 45° lui aussi, dans body, qui a déjà tourné : 90° en tout, son carré est donc droit. Chaque rectangle violet recouvre la moitié extérieure d'un disque de body. Le disque fait lui aussi 80px de large, les deux forment donc une seule pièce, de 80px de large et 80px de long, arrondie vers le centre.

## Notes de golf

- La variable évite d'écrire le dégradé deux fois. Avec `316/265q/270q` dans `*`, et un `border-image` entier dans une règle `p` à part, la même image prend 224 caractères.
- `border-image` vient en dernier, son `)`, le `}` et le `</style>` peuvent donc être omis. Avec eux, la même image prend 191 caractères. Avec `border-image` en premier dans `*`, elle en prend 182.
- Les marges sont en %, elles valent donc 0 pour body et le p. `margin:150 200` fait un caractère de moins (180), mais body et le p reçoivent aussi ces marges et s'éloignent : 32 490 pixels changent.
- `font:257%a` règle une taille avec un nom de police d'une lettre. `font-size:257%` donne la même image en 185 caractères. Sans aucune taille de police (170 caractères), les trois disques ont le même rayon de 19,7px dans l'image : 21 208 pixels changent.
- `+*` fait deux caractères de moins que `body`, qui en prend 183 pour la même image. Avec l'ombre directement dans le `*` imbriqué (178 caractères), le p en a une aussi, par-dessus le X : 19 536 pixels changent.
- Les deux images sont des carrés, car les boîtes n'ont pas de taille et le débord est le même de tous les côtés. L'ellipse par défaut est donc un cercle. Avec `circle,` écrit dans le dégradé, la même image prend 188 caractères.
- Le `0` après `#352939` donne au disque son bord net. Sans lui (179 caractères), le violet s'estompe lentement vers la couleur sombre : 87 212 pixels changent.
- `.1%` est là pour des côtés droits. Avec `1`, un bord de 1px (179 caractères), la courbe du disque se voit dans le bord étiré : 216 pixels changent.
- `25vw` fait un caractère de moins que `100px`, et `265q` que `250px`. Chacun de ces deux échanges donne la même image en 182 caractères.
- Pas besoin d'espace après un `%`, ni avant un `#`. Avec `37.5% 50%`, `257% a` ou `25vw #FADE8B`, la même image prend 182 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), les quatre pièces et le X sont là où la cible les place, mais leurs bords ne sont pas lissés de la même façon. 848 pixels diffèrent de la cible de plus de 8 sur un canal, jusqu'à 198. Ils sont tous à moins de 1px d'un bord : 596 le long des barres jaunes et 252 le long des côtés arrondis. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
