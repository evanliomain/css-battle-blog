---
title: "Un seul orange pour la page et le croissant : trois disques en 115 caractères"
lang: fr
ref: 2026-12-23
permalink: /fr/2026/12/23/un-seul-orange-pour-la-page-et-le-croissant/
description: "Comment une ombre en em, partagée par html et le body, remplit la page sur l'un et creuse un croissant sur l'autre, dans la cible CSS Battle du 23 décembre 2026."
target: /assets/targets/2026-12-23.png
target_url: https://cssbattle.dev/play/9l2L69oWGAtfQHVcms9f
colors: ["#e38f66", "#ffffff", "#2f2f2f"]
player: evanliomain
chars: 115
score: 733.67
match: 100
code: |
  <style>*{background:#2f2f2f;scale:-1;font:9%a;box-shadow:63Q 0 0 8mm#fff,0 0 0 233em#e38f66;border-shape:circle(21Q
---

La cible du 23 décembre montre un croissant blanc, un disque blanc et un petit disque sombre entre les deux, sur fond orange. Je la dessine avec une seule règle et aucune balise ajoutée. `html` et le `body` reçoivent les deux mêmes ombres, une blanche et une orange. L'orange est mesurée en `em`, et `1em` ne vaut pas la même chose sur les deux : sur `html` elle remplit la page, sur le `body` elle est juste assez grande pour creuser le croissant.

Les **couleurs pédagogiques** montrent quelle ombre vient de quelle boîte : en vraies couleurs, les deux oranges se confondent.

{% include animations/2026-12-23.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et le body */
  background: #2f2f2f;           /* gris foncé : tout le canevas */
  scale: -1;                     /* un demi-tour : html une fois, le body deux fois */
  font: 9% a;                    /* 1em = 1,44px sur html, 0,13px sur le body */
  box-shadow:
    63Q 0 0 8mm #fff,            /* disque blanc, rayon 50, à 60px sur le côté */
    0 0 0 233em #e38f66;         /* 335px sur html, 30px sur le body */
  border-shape: circle(21Q);     /* un disque de rayon 20, au centre */
}
```

## Comment ça marche

### 1. Deux boîtes, une forme

La page n'a pas de doctype : elle tourne en mode quirks, et `html` remplit la fenêtre. J'ai mesuré 400 × 300. Le `body` garde sa marge par défaut de 8 : il fait 384 × 284. Cette marge est la même de tous les côtés, les deux boîtes sont donc centrées en (200, 150).

`border-shape:circle(21Q)` remplace le rectangle de chaque boîte par un disque. 1Q vaut 0,945px, le rayon fait donc 19,84px. Sans position donnée, le disque est au centre de la boîte. C'est là que se trouve le petit disque sombre de la cible.

Le fond de `html` peint quand même tout le canevas : à ce stade, tout est gris foncé.

### 2. L'ombre blanche

Une ombre copie la forme, pas le rectangle. `63Q 0 0 8mm#fff` décale la copie de 59,53px vers la droite et l'agrandit de 30,24px tout autour. Cela donne un disque blanc de rayon 19,84 + 30,24 = 50,08.

Une ombre extérieure n'est jamais peinte sous la forme qui la projette. Le disque du centre reste vide, et il entame le disque blanc.

### 3. L'ombre orange, sur html

`0 0 0 233em#e38f66` ne bouge pas. Elle s'étale seulement, de 233em.

`font:9%a` met la taille de police à 9 % de celle du parent. Pour `html`, c'est 9 % de 16px : 1em vaut 1,44px, et l'ombre s'étale de 335,52px. Les coins du canevas sont à 250px du centre, l'orange couvre donc tout, sauf le trou.

La première ombre de la liste est peinte par-dessus. Le disque blanc reste au-dessus de l'orange.

### 4. scale:-1

`scale:-1` retourne une boîte dans les deux sens autour de son centre : c'est un demi-tour. Sur `html`, le disque blanc passe de la droite à la gauche : son centre va de x = 259,53 à x = 140,47. Le trou et l'orange sont centrés, ils ne changent pas.

### 5. L'ombre orange, sur le body

Le `body` est dans `html` : ses 9 % se comptent donc sur 1,44px. 1em ne vaut plus que 0,13px, et les mêmes 233em font 30,2px.

L'ombre orange est maintenant un disque de rayon 19,84 + 30,2 = 50,04. Le `body` est peint après `html` : ce disque recouvre donc le côté droit du disque blanc. Ce qui reste, c'est le croissant.

J'ai vérifié les deux tailles. Avec `335px` sur les deux boîtes, le `body` cache tout le disque blanc. Avec `30px` sur les deux, la page reste gris foncé autour des disques.

### 6. L'ombre blanche, sur le body

L'ombre blanche est en `Q` et en `mm`, qui ne dépendent pas de la police : elle est la même sur les deux boîtes. Le `body` tourne avec sa propre règle, et encore une fois avec `html`, qui le contient. Deux demi-tours s'annulent : son disque blanc est à droite.

Il est peint au-dessus de tout le reste, mais pas sous la forme du `body`. Le fond sombre se voit dans le trou, comme si un petit disque était posé dessus.

### 7. Moins d'un demi-pixel

Les disques ne tombent pas exactement sur les pixels de la cible : le croissant commence en x = 90,39 au lieu de 90, et le disque de droite finit en 309,61 au lieu de 310. Le site donne 100 %.

## Notes de golf

- L'orange est écrit une seule fois, pour la page et pour le croissant.
- Le disque sombre n'a pas de boîte à lui : c'est le trou dans les ombres.
- `border-shape:circle(21Q` n'a besoin ni de `margin`, ni de `width`, ni de `border-radius` : la forme se centre toute seule.
- `font` demande une taille et une famille. `a` est un nom de famille qui n'existe pas, et une lettre suffit.
- `8mm`, `63Q` et `21Q` sont chacun plus courts que la même taille en `px`.
- `circle(` vient en dernier : la parenthèse et la règle ne sont pas fermées.
