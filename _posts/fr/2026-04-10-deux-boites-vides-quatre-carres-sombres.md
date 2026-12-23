---
title: "Deux boîtes vides, quatre carrés sombres : un soleil brisé en 140 caractères"
ref: 2026-04-10
permalink: /fr/2026/04/10/deux-boites-vides-quatre-carres-sombres/
description: "Comment une seule règle donne à body et à p les deux mêmes ombres carrées, et comment des scale:-1 imbriqués les envoient de deux côtés opposés d'un disque jaune, dans la cible CSS Battle du 10 avril 2026."
target: /assets/targets/2026-04-10.png
target_url: https://cssbattle.dev/play/r0eoY0WsZX6OvG776V08
colors: ["#f0cd48", "#394257"]
player: emohdaziz
chars: 140
score: 705.33
match: 100
code: |
  <p><style>&{*{scale:-1;margin:37.5%50%;color:394257;box-shadow:5vh 5vh 0 37Q,5ch 5ch 0 5vw}background:radial-gradient(1Q,#f0cd48,74Q,#394257
---

La cible du 10 avril montre un disque jaune sur un canevas bleu-gris foncé, coupé en deux par un escalier du même bleu-gris. Mohamed Ali peint le disque avec le fond de html. L'escalier est fait de quatre ombres carrées, portées par deux boîtes vides : body et p. Les deux partagent une même règle, et `scale:-1` envoie leurs ombres de deux côtés opposés.

Avec **Couleurs pédagogiques**, chaque ombre prend sa propre couleur : on voit quel carré vient de body et lequel vient de p.

{% include animations/2026-04-10.html lang=page.lang %}

## Le code, aéré

```css
<p>                        /* une seconde boîte vide, dans body */
<style>
& {                        /* html */
  * {                      /* & * : body et p (head et style ne s'affichent pas) */
    scale: -1;             /* retourne chaque boîte autour de son centre */
    margin: 37.5%50%;      /* body : 150px et 200px, une boîte de 0 × 0 en (200, 150) */
    color: 394257;         /* la couleur des ombres */
    box-shadow:
      5vh 5vh 0 37Q,       /* décalée de 15px, un carré de 69,92px */
      5ch 5ch 0 5vw        /* décalée de 40px, un carré de 40px */
  }
  background: radial-gradient(1Q,  /* un cercle de 0,945px de rayon */
    #f0cd48,
    74Q,                   /* un repère : le dernier arrêt recule à 69,92px */
    #394257
    /* la fin du code ferme le reste */
```

## Comment ça marche

### 1. Deux boîtes, une règle

Au premier niveau, `&` désigne la racine : html. Le `*` imbriqué vaut `& *` : tous les éléments dans html. Ce sont head, body, p et style. head et style ne s'affichent pas. Il reste deux boîtes : body, et p à l'intérieur.

### 2. Le disque

Le fond de html couvre tout le canevas. Son dégradé est centré en (200, 150).

`1Q` est un quart de millimètre, soit 0,945px. Une seule longueur fait du dégradé un cercle, avec ce rayon.

`74Q` se place entre les deux couleurs, sans couleur à lui. C'est un repère de transition. La dernière couleur n'a pas de position : elle irait au bord du cercle, à 0,945px. Mais un arrêt ne peut pas venir avant un repère qui le précède. Il recule donc à 74Q = 69,92px. Le repère et le dernier arrêt sont au même endroit, donc il n'y a pas de mélange : jaune jusqu'à 69,92px, puis bleu-gris, avec un bord net.

### 3. body est un point

Les marges en % comptent sur la largeur du parent, même en haut et en bas. html fait 400px de large :

- `37.5%` en haut et en bas : 150px ;
- `50%` à gauche et à droite : 200px.

Il reste à body 400 − 200 − 200 = 0px de large. Les pages de CSS Battle n'ont pas de doctype : elles sont en mode quirks, où body remplit la hauteur de la fenêtre, moins ses marges : 300 − 150 − 150 = 0. getBoundingClientRect donne 0 × 0 en (200, 150), le centre du disque.

### 4. Deux ombres carrées

Une ombre a la taille de sa boîte, plus son étalement de chaque côté. Ici la boîte fait 0 × 0 : l'étalement seul fait le carré.

- `5vh 5vh 0 37Q` : décalée de 5 % de 300 = 15px vers la droite et vers le bas. 37Q = 34,96px, donc le carré fait 69,92px de large ;
- `5ch 5ch 0 5vw` : décalée de 40px, car `1ch` fait 8px dans mon Chrome. 5vw = 20px, donc le carré fait 40px de large.

Les ombres n'ont pas de couleur à elles : elles prennent celle du texte. `color:394257` n'a pas de `#` : le mode quirks l'accepte.

### 5. Le retournement de body

`scale:-1` retourne une boîte autour de son centre, sur les deux axes. Le centre de body est le point lui-même : body ne bouge pas, seules ses ombres se déplacent. Les décalages (15, 15) et (40, 40) deviennent (−15, −15) et (−40, −40).

Sur le canevas, le grand carré va de x = 150 à 220 et de y = 100 à 170. Le petit va de x = 140 à 180 et de y = 90 à 130. C'est la moitié en haut à gauche de l'escalier.

### 6. p, retourné deux fois

p reçoit la même règle. Ses marges en % comptent sur la largeur de body, qui vaut 0 : elles valent toutes 0. p reste sur le même point, et getBoundingClientRect donne encore 0 × 0 en (200, 150).

p est dans body, donc le retournement de body s'applique aussi à lui. Puis vient le sien : −1 × −1 = 1. Ses ombres finissent en (+15, +15) et (+40, +40), comme écrit dans le code. Le grand carré va de x = 180 à 250 et de y = 130 à 200, le petit de x = 220 à 260 et de y = 170 à 210. C'est la moitié en bas à droite.

L'escalier reste le même quand on tourne l'image de 180°. Une règle écrit une moitié, et l'imbrication donne l'autre.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- `<p>` coûte 3 caractères et apporte deux carrés de plus. Sans lui (137 caractères), la moitié en bas à droite manque : 3 758 pixels changent.
- `scale:-1;` coûte 9 caractères. Sans lui (131 caractères), les ombres de body et de p tombent au même endroit, en bas à droite : 3 759 pixels changent. Écrire les quatre ombres sur body seul, sans p ni scale, prend 160 caractères pour la même image.
- Le % de la marge garde p en place. `margin:150 200` fait un caractère de moins (139 au total), mais p prendrait aussi ces marges : il arrive en (0, 150), ses carrés ratent le disque, et 3 758 pixels changent.
- `37.5%50%` n'a pas besoin d'espace : le `%` termine la première valeur. Avec l'espace (141 caractères), l'image est la même.
- `color` est écrit une fois pour deux ombres. Avec `#394257` dans chaque ombre et sans `color` (141 caractères), l'image est la même.
- `394257` marche sans son `#`. Avec (141 caractères), l'image est la même.
- `5vh`, `5ch`, `5vw` et `37Q` font 3 caractères chacun, les valeurs en px 4. Avec `15px 15px` ou `40px 40px` (142 caractères chacun), ou `20px` (141), l'image est la même.
- `37Q` est le nombre entier de `Q` le plus proche de 35px. Avec `36Q`, 278 pixels changent, avec `38Q`, 286.
- `1Q` fait du dégradé un cercle. Sans taille, un dégradé est une ellipse aux proportions du canevas : avec `radial-gradient(#f0cd48 74Q,#394257 0` (139 caractères), le disque est aplati et 2 854 pixels changent. Avec `circle` à la place (146 caractères), l'image est la même.
- `74Q` peut être un repère ou la fin du jaune : `#f0cd48 74Q,#394257` donne la même image à la même longueur. Sans `74Q` (136 caractères), le disque se réduit à un point caché par les carrés : 6 246 pixels changent.
- `&` est plus court que `html`. Avec `html{` (143 caractères), l'image est la même.
- Le code se termine dans le dégradé : la fin du code ferme tout. Avec `)}` à la fin (142 caractères), l'image est la même.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible. 193 pixels diffèrent de la cible de plus de 8 sur un canal. 189 sont sur le bord du disque, à moins de 0,63px de son cercle : mon rendu y passe directement du jaune au bleu-gris, alors que la cible a quelques nuances entre les deux. Les 4 autres sont des coins des deux grands carrés, un peu plus clairs dans mon rendu : rgb(70, 76, 85) au lieu de rgb(57, 66, 87). Ils viennent de l'étalement de 34,96px : avec `35px` à la place de `37Q`, seuls les 189 pixels du bord du disque diffèrent. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
