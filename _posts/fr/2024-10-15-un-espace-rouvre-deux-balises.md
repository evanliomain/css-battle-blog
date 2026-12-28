---
title: "Un espace rouvre deux balises : deux feuilles à trois couleurs en 176 caractères"
ref: 2024-10-15
permalink: /fr/2024/10/15/un-espace-rouvre-deux-balises/
description: "Comment un seul espace pousse le navigateur à rouvrir a et i, et dessine les six boîtes de la cible CSS Battle du 15 octobre 2024 avec quatre balises."
target: /assets/targets/2024-10-15.png
target_url: https://cssbattle.dev/play/Ib0rytKb1MjXK8sOCAc3
colors: ["#0b2429", "#f3ac3a", "#9a8437", "#1a4341"]
player: gabriele19
chars: 176
score: 674.74
match: 100
code: |
  <p><a><i><p> <style>a{--x:#3537}i{--x:#1A4341;padding:60}p{+p{scale:-1;margin:-90 220}--x:#F3AC3A}*{margin:0 0 30 30;border-radius:106q 0;float:right;background:var(--x,#0B2429
---

La cible du 15 octobre montre deux grandes feuilles sur un fond bleu-vert très sombre, l'une dans le coin en haut à droite, l'autre dans le coin en bas à gauche. Chacune est faite de trois feuilles emboîtées : orange, olive, vert foncé. Cela fait six formes, mais Gabriele n'écrit que quatre balises : un p avec un a et un i dedans, puis un p vide. Un seul espace, juste avant `<style>`, pousse le navigateur à rouvrir a et i dans le second p.

Les **Couleurs pédagogiques** permettent de distinguer p, a et i, et la **Vue large** montre html et body, qui dépassent largement du bord gauche du canevas.

{% include animations/2024-10-15.html lang=page.lang %}

## Le code, aéré

```css
<p><a><i><p>                    /* a et i ne sont pas fermés, un espace suit */
<style>
a { --x: #3537 }                /* vert translucide, olive sur l'orange */
i {
  --x: #1A4341;                 /* vert foncé */
  padding: 60                   /* 120 × 120px, la seule taille du code */
}
p {
  + p {                         /* le second p */
    scale: -1;                  /* un demi-tour */
    margin: -90 220             /* de (0 ; 120) à (180 ; 300) */
  }
  --x: #F3AC3A                  /* orange, pour les deux p */
}
* {                             /* html, body, p, a et i */
  margin: 0 0 30 30;            /* 30px en bas et à gauche */
  border-radius: 106q 0;        /* 100,16px, sur deux coins opposés */
  float: right;
  background: var(--x, #0B2429  /* la couleur du canevas quand il n'y a pas de --x */
```

## Comment ça marche

### 1. L'espace rouvre a et i

Un p ne peut pas contenir un autre p. Le second `<p>` ferme donc le premier, avec le a et le i qu'il contient. Mais le code n'a jamais fermé a et i. Ce sont des balises de mise en forme, comme b ou u, et HTML a une règle spéciale pour elles : quand du texte arrive ensuite, le navigateur commence par les rouvrir.

Ici, le texte est un simple espace. J'ai regardé la page que Chrome construit, avec et sans lui :

| | dans le premier p | dans le second p |
| --- | --- | --- |
| avec l'espace | a, et i dedans | a, et i dedans, puis l'espace |
| sans l'espace | a, et i dedans | rien d'autre que `<style>` |

`<style>` seul ne rouvre rien. Avec l'espace, quatre balises donnent six éléments, et le second p est une copie du premier. L'espace lui-même ne prend pas de place : i a la même taille dans les deux p.

### 2. Une taille, puis 30px à chaque niveau

i a 60px de padding de chaque côté : 120 × 120px. C'est la seule taille du code.

Tout flotte, chaque boîte se resserre donc autour de son contenu, marges comprises. `margin:0 0 30 30` ajoute 30px en bas et 30px à gauche :

- a contient i et sa marge : 120 + 30 = 150px ;
- p contient a et sa marge : 150 + 30 = 180px.

Il n'y a pas de marge en haut ni à droite, les trois boîtes partagent donc leur coin en haut à droite. D'habitude, a et i sont en ligne. `float:right` en fait aussi des blocs, et leur taille compte alors dans les deux sens.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, un padding ou une marge sans unité se lit en pixels.

### 3. Deux coins ronds

`106q` font 100,16px, car un `q` est un quart de millimètre. Avec deux valeurs, la première vaut pour les coins en haut à gauche et en bas à droite, la seconde pour les deux autres. `106q 0` dessine donc une feuille : deux coins ronds, deux coins carrés.

Le rayon ne change pas d'un niveau à l'autre. La partie rectiligne de chaque côté est ce qui reste : environ 80px pour p, 50px pour a, 20px pour i.

### 4. Le second p passe dessous, puis remonte

Sur le second p, `margin:-90 220` remplace la marge de `*`. Avec 220px de chaque côté, il lui faut 180 + 2 × 220 = 620px. Il n'y a pas cette place à côté du premier p, il passe donc dessous :

- le premier p s'arrête à y = 180, et sa marge à y = 210 ;
- les -90px remontent le second p à 210 − 90 = 120 ;
- les 220px de droite laissent son bord droit à 400 − 220 = 180.

Il va de 0 à 180 en x et de 120 à 300 en y, juste dans le coin du canevas. Les -90px du bas comptent aussi : body garde 210px de haut, et la page ne défile pas.

### 5. Un demi-tour sur place

À ce stade, a et i sont encore dans le coin en haut à droite du second p. `scale:-1` le retourne dans les deux sens, ce qui fait un demi-tour autour de son centre, (90 ; 210). p ne bouge pas, et ses deux coins ronds échangent leurs places. a et i passent dans le coin en bas à gauche.

| | premier p | second p, avant le demi-tour | second p, après |
| --- | --- | --- | --- |
| p | 220 à 400, 0 à 180 | 0 à 180, 120 à 300 | 0 à 180, 120 à 300 |
| a | 250 à 400, 0 à 150 | 30 à 180, 120 à 270 | 0 à 150, 150 à 300 |
| i | 280 à 400, 0 à 120 | 60 à 180, 120 à 240 | 0 à 120, 180 à 300 |

Ce sont les positions en x, puis en y, mesurées dans mon Chrome.

### 6. Un fond, une variable par niveau

`background` est écrit une seule fois, pour toutes les boîtes. Il lit `--x`, et p, a et i lui donnent chacun une valeur.

html et body n'ont pas de `--x`. Ils prennent la valeur après la virgule, `#0B2429`. Le fond de html va à tout le canevas. html et body flottent aussi, et ils sont plus larges que le canevas : html va de x = -250 à x = 400, body de x = -220 à x = 400. Ils ont aussi des coins ronds, mais ils ont la couleur du canevas, on ne les voit donc pas.

`#3537` a quatre chiffres. Le dernier est l'opacité : 7 sur 15, soit 47 %. Ce vert est peint sur l'orange de p, et le mélange donne `#9a8437` dans mon rendu. Sur la cible, l'olive est `#998235`.

### 7. Face à la cible

| | sur la cible |
| --- | --- |
| première feuille | x de 220 à 400, y de 0 à 180 |
| seconde feuille | x de 0 à 180, y de 120 à 300 |
| bandes orange et olive, le long des bords rectilignes | 30px |

Les positions sont les mêmes dans mon rendu.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Sans l'espace (175 caractères), le second p n'a ni a ni i. Il est vide, sa taille est de 0, et la seconde feuille disparaît : 28 325 pixels changent.
- L'espace ne peut pas être une lettre. Avec un point à sa place (176 caractères aussi), a et i se rouvrent, mais la ligne de texte donne 18px de haut en plus à la seconde feuille, et 5 707 pixels changent. Un retour à la ligne donne la même image.
- Seules les balises de mise en forme se rouvrent. Avec `<c>`, une balise inconnue, à la place de `<a>` (176 caractères aussi), le second p ne reçoit que le i, et 16 692 pixels changent. Avec deux balises inconnues, c et d, il faut écrire les deux dans chaque p : 181 caractères pour la même image.
- Écrire simplement a et i une seconde fois, avec `<p><a><i><p><a><i>` (181 caractères), ajoute un niveau de trop : le second p contient un i, un a et un i, l'un dans l'autre. 18 697 pixels changent.
- Une seule ligne de marge fait les deux pas de 30px. Avec un padding sur p et a, `p,a{padding:0 0 30 30}`, `margin:0` sur `*` et `-60 220` sur le second p, le code prend 190 caractères. 364 pixels changent, d'un seul niveau de couleur.
- La variable évite d'écrire `background` quatre fois. Avec les quatre fonds, la même image prend 189 caractères.
- La valeur après la virgule compte. Avec `var(--x` (168 caractères), html et body n'ont pas de fond, le canevas est blanc, et 64 232 pixels changent.
- `#3537` prend deux caractères de moins qu'un olive opaque. Avec `#9A8437` (178 caractères), 565 pixels changent, de 2 niveaux de couleur au plus, tous sur les courbes.
- Une variable passe aux enfants. Sans le `--x` de i (164 caractères), i prend celui de a. Le vert est peint deux fois, le centre devient `#6a6e35`, et 20 507 pixels changent.
- `--x:#F3AC3A` vient après la règle imbriquée, il n'a donc pas besoin de point-virgule. Placé avant elle, il en demande un, et la même image prend 177 caractères. Avec une règle `p+p` à part, il en faut 177 aussi.
- `*` vient en dernier, et `var(` n'est jamais fermé. Avec cette règle au début, il faut fermer la parenthèse, et la même image prend 177 caractères.
- `scale:-1` est plus court que `rotate:180deg` ou `rotate:.5turn` : avec l'un ou l'autre, la même image prend 181 caractères. Sans le demi-tour (167 caractères), 18 726 pixels changent.
- Sans la marge du second p (161 caractères), il reste sous le premier, à droite, et 42 904 pixels changent.
- `106q` prend un caractère de moins que `100px`, pour 0,16px de plus. Le rayon a besoin de son unité : avec `100` (175 caractères), il est ignoré, tous les coins sont carrés, et 21 759 pixels changent.
- Les marges et le padding n'ont pas d'unité. Avec `px`, la même image prend 186 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>`, la même image prend 186 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 36 955 pixels diffèrent de la cible. Pour 34 821 d'entre eux, l'écart est de 2 niveaux de couleur au plus : l'orange et l'olive ne sont pas exactement les mêmes. Les 2 134 autres sont tous sur les courbes, à moins de 1px. Les bords rectilignes sont à la même place.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, les feuilles disparaissent, et 56 688 pixels changent. Avec `px` en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
