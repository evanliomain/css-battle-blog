---
title: "Descendre de 230, remonter de 350 : trois ellipses sur un poteau en 155 caractères"
ref: 2026-03-24
permalink: /fr/2026/03/24/descendre-de-230-remonter-de-350/
description: "Comment des boîtes vides, des bordures épaisses et une grande marge négative dessinent la cible CSS Battle du 24 mars 2026, trois ellipses sombres sur un poteau jaune."
target: /assets/targets/2026-03-24.png
target_url: https://cssbattle.dev/play/Hfy7O0bLIeEFMTduivnE
colors: ["#50a8c1", "#f4da64", "#2b2a4a"]
player: jrojko
chars: 155
score: 691.3
match: 100
code: |
  <dt><p><dt><p><dt><p><dt><style>&{background:#18AB;dt{margin:230 167-350;border:solid 27q#F4DA64;*{margin:-75-110;border:solid 32q#2B2A4A;border-radius:50%
---

La cible du 24 mars montre trois ellipses sombres empilées sur un canevas bleu, avec un poteau jaune qui passe devant et derrière. Juraj Rojko la construit avec sept boîtes vides, faites uniquement de bordures. Une grande marge négative pose chaque bloc jaune au-dessus du précédent : la pile se monte de bas en haut.

La **Vue large** montre les marges qui dépassent en haut du canevas, et les **Couleurs pédagogiques** distinguent les boîtes.

{% include animations/2026-03-24.html lang=page.lang %}

## Le code, aéré

```css
<dt><p>                         /* bloc du bas et son ellipse */
<dt><p>
<dt><p>
<dt>                            /* bloc du haut, sans ellipse */
<style>
& {                             /* html */
  background: #18AB;            /* bleu translucide */
  dt {
    margin: 230 167 -350;       /* haut, côtés, bas */
    border: solid 27q #F4DA64;  /* 25px : un bloc de 50 × 50 */
    * {                         /* les p */
      margin: -75 -110;
      border: solid 32q #2B2A4A;  /* 30px : 60px de haut */
      border-radius: 50%
```

## Comment ça marche

### 1. Des balises qui se ferment toutes seules

Rien n'est fermé dans le HTML. Quand le navigateur lit un nouveau `<dt>`, il ferme le précédent, et le `<p>` qu'il contient. La page a donc quatre dt côte à côte dans body. Les trois premiers contiennent chacun un p. Le dernier n'en a pas : il contient la balise `<style>`.

### 2. Un bleu translucide

Ici, `&` n'est imbriqué dans rien, il désigne donc l'élément racine, html. Son fond peint tout le canevas.

`#18AB` a quatre chiffres, et le quatrième est l'opacité : `B` vaut 187 sur 255, soit 73,3 %. La page est blanche en dessous, `#1188aa` s'éclaircit donc. Dans mon rendu, le canevas est `#50a8c1`.

### 3. Un bloc fait de bordures

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où une marge sans unité est en px. `230 167-350` contient trois valeurs, car le signe moins commence un nouveau nombre : 230 en haut, 167 de chaque côté, −350 en bas.

body a sa marge par défaut de 8px, il fait donc 384px de large. Avec 167px de chaque côté, il reste 50px pour un dt, de x = 175 à 225.

`27q` fait 25,51px, et le navigateur arrondit une bordure au nombre entier de px inférieur : 25px. Les bordures gauche et droite prennent les 50px, le contenu fait donc 0px de large. Il fait aussi 0px de haut. Les quatre bordures se touchent, et forment un bloc plein de 50 × 50px.

### 4. Une ellipse faite de bordures

Le p marche de la même façon. `32q` fait 30,24px, la bordure fait donc 30px, et la boîte vide 60px de haut.

Le contenu de son parent fait 0px de large. Les marges de −110px de chaque côté laissent le p s'étirer de 110px à gauche et à droite : 220px en tout. La marge de −75px le remonte. Le contenu du premier dt commence à y = 255, le p commence donc à y = 180.

Avec `border-radius:50%`, la boîte devient une ellipse de 220 × 60px. Elle n'a pas de trou, car son contenu fait 0px de haut.

### 5. Une pile qui monte

Le haut du premier dt est à y = 230. La marge de body et celle du dt se touchent, seule la plus grande compte donc : 230px, et pas 238.

Entre deux dt, les marges se touchent aussi. Mais l'une d'elles est négative, elles s'additionnent donc : 230 − 350 = −120px. Le premier bloc finit à y = 280, le deuxième commence donc à y = 160. Un bloc fait 50px de haut, chacun se pose donc 70px au-dessus du précédent : y = 230, 160, 90 et 20.

Le p ne dérange pas ce calcul. Les bordures du dt gardent ses marges à l'intérieur, et elles sont si négatives que le contenu du dt reste à 0px de haut.

### 6. Devant, puis derrière

Les boîtes se chevauchent, et le navigateur les peint dans l'ordre du code. On croit voir un poteau qui traverse des disques :

- Un p vient après son propre dt, il couvre donc les 10px du haut du bloc.
- Le dt suivant vient après ce p, il couvre donc l'ellipse, sur ses 30px du haut.

Le dernier dt n'a pas de p, ses 50px se voient donc en entier.

### 7. La balise style est visée aussi

Le `*` placé dans `dt{` désigne « tout élément dans un dt ». Il vise donc aussi la balise `<style>` du dernier dt, qui reçoit les marges, la bordure et le rayon. Mais une balise style n'est pas affichée, rien ne se voit donc. J'ai vérifié en ajoutant `display:block` : un anneau sombre apparaît en haut, avec le texte du code.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Aucune balise fermante n'est nécessaire dans le HTML. Avec `</p></dt>` après chaque `<p>`, la même image prend 182 caractères.
- Le choix de la balise compte. Un `<div>` ne ferme pas le précédent, il faut donc écrire les balises fermantes. Avec `<div><p></p></div>` trois fois, puis `<div>`, la même image prend 190 caractères.
- Le dernier `<dt>` coûte 4 caractères. Sans lui (151), le bloc du haut disparaît, et 2 500 pixels changent : exactement 50 × 50.
- Une bordure donne la taille et la couleur d'un coup. Pour les blocs, `background:#F4DA64;padding:25` dessine la même image en 161 caractères. Pour les ellipses, `background:#2B2A4A;padding:30` en prend aussi 161.
- `27q` et `32q` font chacun un caractère de moins que `25px` et `30px`, qui donnent la même image en 156. Ce sont les seules valeurs entières en `q` qui marchent : `26q` ou `28q` change 5 876 ou 6 212 pixels, `31q` ou `33q` en change 2 115 ou 2 226.
- `#18AB` contient l'opacité, et reste court. Avec `#50A8C1`, l'image prend 157 caractères, et aucun canal ne bouge de plus de 1. Avec `#18A` (154), le bleu est opaque et trop foncé, et 85 211 pixels changent.
- `&` est plus court que `html`, qui prend 158 caractères pour la même image. `*` est aussi court que `&`, mais il donne aussi le bleu à body. La couleur translucide y est peinte deux fois, et 23 765 pixels changent.
- C'est le `-350` qui construit la pile. Sans lui (151 caractères), seuls le premier bloc et son ellipse sont sur le canevas, et 24 630 pixels changent.
- `50%` ne peut pas devenir une grande longueur. Avec `9in`, tout aussi court, les coins sont des arcs de cercle, les ellipses deviennent des pilules, et 6 822 pixels changent.
- Pas besoin d'espace avant un signe moins ou un `#`. Avec `167 -350`, `-75 -110`, `27q #` ou `32q #`, la même image prend 156 caractères à chaque fois.
- Rien n'est fermé à la fin. Avec `}}}</style>`, la même image prend 166 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible, aux mêmes endroits. Le canevas est `#50a8c1`, et `#4fa9c0` dans l'image de la cible : 1 d'écart dans chaque canal. 1 062 pixels diffèrent de la cible de plus de 8 dans un canal, jusqu'à 120, et tous sont à 0,53px au plus du bord d'une ellipse. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
