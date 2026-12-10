---
title: "Un dégradé, deux sens : neuf quarts de disque en 215 caractères"
lang: fr
ref: 2026-12-09
permalink: /fr/2026/12/09/un-degrade-deux-sens/
description: "Comment un seul dégradé radial, écrit une fois avec une variable vide, dessine le disque orange et les neuf quarts de disque de la cible CSS Battle du 9 décembre 2026."
target: /assets/targets/2026-12-09.png
target_url: https://cssbattle.dev/play/OqTtnB4HnzJQqI19AMe5
colors: ["#f7ec7d", "#aa445f", "#e38f66", "#62306d"]
player: gabriele19
chars: 215
score: 651.54
match: 100
code: |
  <p><h2><h1><h3><h4><h3><h1><h2><h1><style>h2,h3{--a:at 98%0,#F7EC7D}h3,h4{scale:-1}*{padding:15;*{margin:45 95;*{margin:10;--a:at 2%0,#AA445F;float:left}background:radial-gradient(var(--a,)31q,#E38F66 0 393%,#62306D
---

La cible du 9 décembre est un grand disque orange sur fond violet. Sur le disque, une grille de 3 × 3 petits quarts de disque, roses et jaunes, chacun tourné à sa façon. Gabriele écrit un seul `radial-gradient`, une seule fois, et s'en sert sur le `body` et sur neuf balises vides. Une variable vide décide du sens de son `31q` : dans le `body`, c'est la taille d'un cercle ; dans les cases, c'est la fin du rose.

Cochez **Couleurs pédagogiques** pour voir quelle partie de chaque case est son propre fond orange.

{% include animations/2026-12-09.html lang=page.lang %}

## Le code, aéré

```css
<p><h2><h1><h3><h4><h3><h1><h2><h1>  <!-- neuf frères vides dans le body -->
<style>
h2, h3 { --a: at 98%0, #F7EC7D }     /* jaune, centré sur le coin haut droit */
h3, h4 { scale: -1 }                 /* demi-tour : la rangée du milieu */
* {
  padding: 15;                       /* tout le monde : cases de 30 × 30 */
  * {                                /* éléments dans un autre : le body, les cases */
    margin: 45 95;                   /* body : 110..290 × 60..240 */
    * {                              /* les cases */
      margin: 10;                    /* 50 × 50 avec les marges */
      --a: at 2%0, #AA445F;          /* rose, centré sur le coin haut gauche */
      float: left;                   /* trois par rangée */
    }
    background: radial-gradient(var(--a,) 31q, #E38F66 0 393%, #62306D
```

## Comment ça marche

### 1. Neuf balises vides, côte à côte

Le code n'a pas de doctype : la page tourne en mode quirks, et une longueur peut être un simple nombre. Il commence par `<p>`, puis huit titres. Une balise de titre ferme un `<p>` ouvert, et elle ferme aussi un titre encore ouvert. Rien ne s'emboîte donc : le `body` reçoit neuf enfants, dans cet ordre : `p`, `h2`, `h1`, `h3`, `h4`, `h3`, `h1`, `h2`, `h1`. Ils sont tous vides.

### 2. Les boîtes

Le premier `*` donne 15 de padding à tous les éléments. Le `*` imbriqué veut dire `* *` : un élément dans un autre, donc le `body` et les cases. Le `*` le plus profond veut dire `* * *` : seulement les cases (l'élément `style` est là aussi, mais il n'est pas affiché).

En mode quirks, `html` remplit le cadre de 400 × 300, et le `body` remplit `html` moins ses marges. J'ai mesuré dans mon Chrome : avec les 15 de padding de `html` et sa propre marge de 45 95, le `body` va de x = 110 à 290 et de y = 60 à 240. Il fait 180 × 180, et son contenu, à l'intérieur de ses 15 de padding, fait 150 × 150, de 125 à 275 et de 75 à 225.

### 3. Trois flottants par rangée

Les cases sont aussi des `* *` : elles reçoivent elles aussi `margin:45 95`. Mais `* * *` vient plus loin dans le code, avec la même spécificité, et son `margin:10` gagne. Une case vide avec 15 de padding fait 30 × 30, et prend 50 × 50 avec ses marges. `float:left` range les cases de gauche à droite, et 3 × 50 = 150, c'est pile la largeur du contenu du `body`. Il y en a donc trois par rangée, à x = 135, 185, 235 et y = 85, 135, 185 : la grille de la cible.

### 4. Le disque, c'est le fond du body

La ligne `background` vient après la règle imbriquée : elle appartient à `* *`, donc au `body` et aux cases. Le `body` n'a pas de `--a`. `var(--a,)` a un repli vide : elle ne donne rien, et le `body` reçoit :

`radial-gradient(31q, #E38F66 0 393%, #62306D)`

Ici, `31q` est la taille : un cercle de 31q = 29,29px de rayon (1q = 0,945px). Les pourcentages des arrêts de couleur se comptent sur ce rayon. L'orange va de 0 à 393 %, soit 393 % × 29,29 = 115,1px. Le violet n'a pas de position : il serait à 100 %, mais un arrêt ne peut pas revenir en arrière, il commence donc pile à 115,1px, avec un bord net.

`html` n'a pas de fond à lui. Le fond du `body` passe donc à tout le canevas, et il se place sur la boîte de `html`, pas sur celle du `body`. Je l'ai vérifié en décentrant le `body` : le disque reste centré en (200, 150). Son rayon de 115,1 donne le disque de 230px de large de la cible.

### 5. Le même dégradé dans les cases

Dans les cases, `--a` vaut `at 2%0,#AA445F`. Le dégradé devient :

`radial-gradient(at 2%0, #AA445F 31q, #E38F66 0 393%, #62306D)`

Maintenant, `31q` suit une couleur : ce n'est plus une taille, c'est l'endroit où le rose s'arrête. Le centre est à 2 % de la largeur, sur le bord haut : (0,6 ; 0) dans une case de 30 × 30. Sans taille donnée, mon Chrome dessine un cercle autour de ce point. Je l'ai vérifié sur une grande boîte : un arrêt à 100px va à 100px en largeur et à 101px en hauteur. Chaque case montre donc un quart de disque rose de 29,29 de rayon dans son coin haut gauche. L'orange vient ensuite, avec un bord net, et remplit le reste de la case : la case se fond dans le grand disque derrière elle.

### 6. Du jaune pour h2 et h3

`h2,h3{--a:at 98%0,#F7EC7D}` utilise des noms de balises : la règle est plus spécifique que les `*`, et son `--a` gagne sur ces balises. Leur centre passe à 98 % de la largeur, (29,4 ; 0), près du coin haut droit, et la couleur devient jaune. Sur la première et la dernière rangée, ça donne rose, jaune, rose, avec le côté rond de chaque quart tourné vers le bas.

### 7. Un demi-tour pour la rangée du milieu

La rangée du milieu, c'est `h3`, `h4`, `h3`. `h3,h4{scale:-1}` les retourne dans les deux sens, ce qui revient à un demi-tour autour de leur centre. Les quarts jaunes des deux `h3` finissent en bas à gauche, et le quart rose du `h4` en bas à droite. Les neuf quarts sont maintenant tournés comme dans la cible.

## Notes de golf

- Un dégradé pour deux usages : `var(--a,)` est vide dans le `body` et ajoute une position et une couleur dans les cases. Ça change `31q` : une taille d'un côté, un arrêt de couleur de l'autre.
- `393%` se compte sur le rayon de 31q : 115,1px en 4 caractères, un de moins que `115px`.
- Le dernier arrêt `#62306D` n'a pas de position : il commence là où l'orange s'arrête.
- Neuf balises différentes, choisies seulement pour être stylées par groupes : `h2,h3` pour la couleur, `h3,h4` pour le demi-tour. Les titres se ferment entre eux et ferment le `<p>` : rien ne s'emboîte.
- `scale:-1` fait un demi-tour en 8 caractères.
- `at 2%0` est aussi long que `at 0 0`, et `at 98%0` a un caractère de moins que `at 100%0`. Pas besoin d'espace après `%`.
- Le padding du `body` vient de la même règle `*` que celui des cases.
- Les règles et le dégradé ne sont pas fermés.
