---
title: "Un bloc plein sur des pointillés : un auvent entre deux poteaux en 136 caractères"
ref: 2026-02-07
permalink: /fr/2026/02/07/un-bloc-plein-sur-des-pointilles/
description: "Comment deux paragraphes vides, l'un bordé de pointillés et l'autre d'un trait plein, dessinent l'auvent et les demi-disques de la cible CSS Battle du 7 février 2026."
target: /assets/targets/2026-02-07.png
target_url: https://cssbattle.dev/play/qCoyR1NLG3h7xuH0gz8g
colors: ["#192865", "#8877dd", "#ffe08a"]
player: gabriele19
chars: 136
score: 709.43
match: 100
code: |
  <p><p><style>&,p+p{border:32q solid#192865}&{background:#87D;border-block:0;margin:50 25;p{border-top:64q dotted#FFE08A;margin:30 12-120
---

La cible du 7 février montre un auvent bleu marine entre deux poteaux de la même couleur, sur un fond violet. Trois demi-disques jaune pâle pendent sous l'auvent. Gabriele dessine tout avec des bordures. Les points sont des disques entiers, sur un premier paragraphe. Un deuxième paragraphe, un bloc bleu marine plein, remonte par-dessus et cache leur moitié haute.

Avec les **Couleurs pédagogiques**, les bordures de html et les deux paragraphes ont chacun leur couleur.

{% include animations/2026-02-07.html lang=page.lang %}

## Le code, aéré

```css
<p>                           /* les points */
<p>                           /* l'auvent */
<style>
&, p + p {                    /* html et le deuxième p */
  border: 32q solid #192865   /* 30px */
}
& {
  background: #87D;           /* couvre tout le canevas */
  border-block: 0;            /* il ne reste que les deux poteaux */
  margin: 50 25;
  p {                         /* les deux p */
    border-top: 64q dotted #FFE08A;   /* 60px */
    margin: 30 12 -120
```

## Comment ça marche

### 1. Les deux poteaux

Ici, `&` n'est dans aucune autre règle : il désigne donc html. Les pages de CSS Battle n'ont pas de doctype, elles sont en mode quirks : une marge sans unité est en px, et html remplit la hauteur du canevas.

- Largeur : 400 - 25 - 25 = 350px.
- Hauteur : 300 - 50 - 50 = 200px.

`32q` vaut 30,2px, et le navigateur arrondit une bordure vers le bas : 30px. `border-block:0` enlève ensuite les bordures du haut et du bas. Il reste celles de gauche et de droite : deux barres de 30 × 200px, de x = 25 à x = 55 et de x = 345 à x = 375.

Le fond de html couvre tout le canevas, pas seulement sa boîte.

### 2. Deux paragraphes, deux bordures

Le deuxième `<p>` ferme le premier : les deux se suivent donc dans body. Le `<style>` est dans le deuxième, et il n'est pas affiché. Les deux paragraphes sont vides.

La règle `p` imbriquée les désigne tous les deux. `p+p` désigne seulement un p placé juste après un autre p : le deuxième. Le deuxième p reçoit donc deux bordures, et le navigateur doit choisir :

- `p+p` compte pour deux balises.
- Le `p` imbriqué veut dire `& p`. Ici, `&` ne compte pour rien, il vaut donc une seule balise.

`p+p` l'emporte, même s'il vient en premier dans le code. Le premier p a une bordure du haut en pointillés. Le deuxième p a quatre bordures pleines.

### 3. Trois points entiers

body a sa marge par défaut de 8px, et chaque p a 12px sur les côtés. Un p commence donc 20px après le poteau, à x = 75, et il fait 250px de large.

`64q` vaut 60,5px, arrondis à 60px vers le bas. La bordure du haut du premier p va de y = 80 à y = 140. Une bordure en pointillés dessine des disques aussi larges que son épaisseur. Mon Chrome en met trois ici, et les répartit d'un bout à l'autre : 3 × 60 + 2 × 35 = 250. Il y a 35px entre eux, et leurs centres sont à x = 105, 200 et 295.

### 4. L'auvent

Le deuxième p n'a rien à montrer à l'intérieur, ses quatre bordures de 30px se touchent donc. Celles du haut et du bas font 30 + 30 = 60px. Le résultat est un bloc plein de 250 × 60px.

### 5. La remontée

La marge du bas du premier p est de -120px, et la marge du haut du deuxième est de 30px. Elles fusionnent : 30 - 120 = -90px. Le premier p finit à y = 140, le deuxième commence donc à 140 - 90 = 50. C'est aussi le haut des poteaux.

Le deuxième p vient après dans la page, il est donc peint par-dessus le premier. Il couvre de y = 50 à y = 110, et les centres des points sont à y = 110. Il reste exactement la moitié de chaque disque.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Les poteaux et l'auvent partagent une seule bordure. Avec la bordure écrite deux fois, `&{background:#87D;border-inline:32q solid#192865;…p{…;+p{border:32q solid#192865`, la même image prend 149 caractères.
- `border-block:0` va avec cette bordure partagée. Sans `border-block:0;` (121 caractères), html a quatre bordures, tout ce qu'il contient descend de 30px, et 21 729 pixels changent.
- `border-block:0` est une seule déclaration pour deux côtés. Avec `border-top:0;border-bottom:0`, la même image prend 150 caractères.
- `p+p` l'emporte grâce à son deuxième `p`. Avec `*+p` (136 caractères), il vaut une seule balise, comme le `p` imbriqué, et la règle écrite en dernier gagne. L'auvent reçoit alors une bordure du haut en pointillés, et 20 760 pixels changent.
- `&` est court, et il ne compte pour rien. Avec `html` à la place de chaque `&` (142 caractères), le `p` imbriqué vaut deux balises, il bat `p+p`, et les mêmes 20 760 pixels changent.
- Le `-120` est donné aux deux p, mais c'est celui du premier qui fait remonter le bloc. Sans `-120` (132 caractères), le bloc est sous les points, et 30 600 pixels changent.
- Le signe moins se passe d'espace devant lui. Avec `12 -120`, la même image prend 137 caractères.
- `#` se passe aussi d'espace devant lui. Avec un espace devant les deux couleurs de bordure, la même image prend 138 caractères.
- `32q` et `64q` font un caractère de moins que `30px` et `60px`. Avec des px, la même image prend 138 caractères.
- En mode quirks, les marges se passent d'unité. Avec px sur les cinq valeurs de marge, la même image prend 147 caractères.
- `#87D` est la forme courte de `#8877DD`. Avec la forme longue, la même image prend 139 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 146 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 197 pixels s'écartent de la cible, avec la même règle que dans les notes de golf. Ils sont tous sur les bords ronds des demi-disques, à moins de 1px du bord.

Le violet est à un cran près : `#8877dd` sur mon rendu, `#8877dc` dans la cible. Le bleu marine et le jaune sont égaux.

Mon Chrome compte aussi une page de 362px de haut, plus que le canevas. Si votre navigateur affiche une barre de défilement qui prend de la largeur, le côté droit se déplace : avec une barre de 15px, l'auvent fait 235px de large au lieu de 250, et les points sont plus rapprochés. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
