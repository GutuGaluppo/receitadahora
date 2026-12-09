# Prompts das fotos das receitas

Um prompt pronto por receita que ainda não tem foto (33 de 35). Todos seguem o **prompt oficial** de [RECIPE_PHOTOGRAPHY_SYSTEM_v0.1.md](RECIPE_PHOTOGRAPHY_SYSTEM_v0.1.md) (§15). Mudam só o prato, a descrição, os ingredientes visíveis, a apresentação e o clima.

## Como usar

1. Copie o bloco da receita e gere a imagem (o mesmo gerador das fotos atuais).
2. Confira antes de aprovar:
   - aparece **só** o que está em "Main visible ingredients" (regra §9; nada de manjericão, tomate ou ovo "de enfeite");
   - prato no centro, com folga para cortar em 4:3, 16:10, 4:5 e 1:1;
   - parece comida feita em casa, não de restaurante.
3. Salve o original como `recipe-master` (2048 × 1536).
4. Suba a imagem como **hero** da receita no Studio e aprove. É de lá que o site publicado lê as fotos.
5. Para o catálogo local de exemplo: gere um WebP leve (fundo transparente é opcional, o app já dissolve as bordas no fundo) e registre no mapa `IMAGES` de `src/data/recipes.ts`:

```bash
cwebp -q 82 -resize 980 0 recipe-master.png -o public/recipes/<slug>.webp
```

Os ingredientes invisíveis no prato (água, sal, óleo de fritura, caldo) ficaram de fora de propósito.

## Lista

| # | Receita | Arquivo |
|---|---|---|
| 1 | [Panqueca de Banana e Aveia](#panqueca-banana-aveia) | `public/recipes/panqueca-banana-aveia.webp` |
| 2 | [Tapioca de Queijo e Coco](#tapioca-queijo-coco) | `public/recipes/tapioca-queijo-coco.webp` |
| 3 | [Omelete de Ervas Frescas](#omelete-ervas) | `public/recipes/omelete-ervas.webp` |
| 4 | [Mingau de Aveia com Maçã e Canela](#mingau-aveia-maca) | `public/recipes/mingau-aveia-maca.webp` |
| 5 | [Iogurte com Frutas e Granola](#iogurte-frutas-granola) | `public/recipes/iogurte-frutas-granola.webp` |
| 6 | [Smoothie Bowl de Banana e Cacau](#smoothie-bowl-cacau) | `public/recipes/smoothie-bowl-cacau.webp` |
| 7 | [Cuscuz com Ovo e Manteiga](#cuscuz-ovo) | `public/recipes/cuscuz-ovo.webp` |
| 8 | [Salada Fresca de Grão-de-bico](#salada-grao-de-bico) | `public/recipes/salada-grao-de-bico.webp` |
| 9 | [Frango Grelhado com Legumes Assados](#frango-grelhado-legumes) | `public/recipes/frango-grelhado-legumes.webp` |
| 10 | [Arroz, Feijão e Ovo Frito](#arroz-feijao-ovo) | `public/recipes/arroz-feijao-ovo.webp` |
| 11 | [Curry de Grão-de-bico e Leite de Coco](#curry-grao-de-bico-coco) | `public/recipes/curry-grao-de-bico-coco.webp` |
| 12 | [Risoto de Cogumelos](#risoto-cogumelos) | `public/recipes/risoto-cogumelos.webp` |
| 13 | [Wrap de Frango e Abacate](#wrap-frango-abacate) | `public/recipes/wrap-frango-abacate.webp` |
| 14 | [Bowl de Quinoa e Legumes Assados](#bowl-quinoa-legumes) | `public/recipes/bowl-quinoa-legumes.webp` |
| 15 | [Macarrão de Alho e Óleo](#macarrao-alho-oleo) | `public/recipes/macarrao-alho-oleo.webp` |
| 16 | [Tilápia Assada com Limão e Batatas](#tilapia-limao-batata) | `public/recipes/tilapia-limao-batata.webp` |
| 17 | [Sopa de Lentilha com Legumes](#sopa-lentilha) | `public/recipes/sopa-lentilha.webp` |
| 18 | [Caldo Verde](#caldo-verde) | `public/recipes/caldo-verde.webp` |
| 19 | [Strogonoff de Cogumelos](#strogonoff-cogumelos) | `public/recipes/strogonoff-cogumelos.webp` |
| 20 | [Sopa de Abóbora com Gengibre](#sopa-abobora-gengibre) | `public/recipes/sopa-abobora-gengibre.webp` |
| 21 | [Escondidinho de Carne Seca](#escondidinho-carne-seca) | `public/recipes/escondidinho-carne-seca.webp` |
| 22 | [Tacos de Feijão-preto e Abacate](#tacos-feijao-preto) | `public/recipes/tacos-feijao-preto.webp` |
| 23 | [Lasanha de Berinjela](#lasanha-berinjela) | `public/recipes/lasanha-berinjela.webp` |
| 24 | [Espaguete com Camarão e Alho](#espaguete-camarao-alho) | `public/recipes/espaguete-camarao-alho.webp` |
| 25 | [Moqueca de Peixe](#moqueca-peixe) | `public/recipes/moqueca-peixe.webp` |
| 26 | [Panqueca de Espinafre e Ricota](#panqueca-espinafre-ricota) | `public/recipes/panqueca-espinafre-ricota.webp` |
| 27 | [Ensopado de Carne com Legumes](#ensopado-carne-legumes) | `public/recipes/ensopado-carne-legumes.webp` |
| 28 | [Yakisoba de Legumes](#yakisoba-legumes) | `public/recipes/yakisoba-legumes.webp` |
| 29 | [Frango ao Curry com Arroz](#frango-curry-arroz) | `public/recipes/frango-curry-arroz.webp` |
| 30 | [Bolo de Caneca de Chocolate](#bolo-caneca-chocolate) | `public/recipes/bolo-caneca-chocolate.webp` |
| 31 | [Homus com Palitos de Legumes](#homus-crudites) | `public/recipes/homus-crudites.webp` |
| 32 | [Queijo Coalho Grelhado com Mel](#queijo-coalho-mel) | `public/recipes/queijo-coalho-mel.webp` |
| 33 | [Cookie de Aveia e Banana](#cookie-aveia-banana) | `public/recipes/cookie-aveia-banana.webp` |

## Panqueca de Banana e Aveia
<a id="panqueca-banana-aveia"></a>

`panqueca-banana-aveia` · breakfast · paleta `morning`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Banana and oat pancakes

Description:
A small stack of thick, golden homemade banana-oat pancakes, slightly uneven edges, a few banana slices on top and a light dusting of cinnamon.

Main visible ingredients:
ripe banana slices, rolled oats, cinnamon

Presentation:
Small stack on a shallow cream ceramic plate, 3/4 angle; a few loose oat flakes and one banana slice on the surface.

Seasonal mood:
Morning, bright and warm

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Tapioca de Queijo e Coco
<a id="tapioca-queijo-coco"></a>

`tapioca-queijo-coco` · breakfast, snack · paleta `morning`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Brazilian tapioca crepe with cheese and coconut

Description:
A Brazilian tapioca (white, slightly translucent cassava-starch crepe) folded in half, with melted soft white Minas cheese peeking out and grated coconut sprinkled on top.

Main visible ingredients:
tapioca crepe, Minas cheese (soft white cheese), grated coconut

Presentation:
Folded tapioca on a flat off-white plate, 3/4 angle; a few coconut flakes on the surface.

Seasonal mood:
Morning, light and fresh

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Omelete de Ervas Frescas
<a id="omelete-ervas"></a>

`omelete-ervas` · breakfast, lunch · paleta `fresh`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Fresh herb omelette

Description:
A soft, folded French-style omelette, pale yellow, barely browned, with chopped chives and parsley visible inside and on top.

Main visible ingredients:
eggs, chives, parsley, a drizzle of olive oil

Presentation:
Folded omelette on a shallow cream plate, 3/4 angle; a few chive pieces on the surface.

Seasonal mood:
Spring, fresh greens

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Mingau de Aveia com Maçã e Canela
<a id="mingau-aveia-maca"></a>

`mingau-aveia-maca` · breakfast · paleta `warm`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Oat porridge with apple and cinnamon

Description:
A creamy bowl of oat porridge topped with small sautéed apple cubes, a sprinkle of cinnamon and a thin drizzle of honey.

Main visible ingredients:
oat porridge, apple cubes, ground cinnamon, honey

Presentation:
Deep cream ceramic bowl, 3/4 angle; a few apple cubes and a pinch of cinnamon on the surface.

Seasonal mood:
Winter morning, cozy amber

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Iogurte com Frutas e Granola
<a id="iogurte-frutas-granola"></a>

`iogurte-frutas-granola` · breakfast, snack · paleta `berry`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Yogurt with fruit and granola

Description:
A bowl of thick natural yogurt topped with fresh strawberry slices, crunchy granola and a thin honey drizzle.

Main visible ingredients:
natural yogurt, strawberries, granola, honey

Presentation:
Wide shallow ceramic bowl, 3/4 angle; a couple of granola clusters and one strawberry on the surface.

Seasonal mood:
Summer, bright and fresh

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Smoothie Bowl de Banana e Cacau
<a id="smoothie-bowl-cacau"></a>

`smoothie-bowl-cacau` · breakfast, snack · paleta `berry`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Banana and cocoa smoothie bowl

Description:
A thick, spoonable chocolate-banana smoothie bowl with a glossy swirl of peanut butter and cacao nibs on top.

Main visible ingredients:
chocolate banana smoothie, banana slices, peanut butter, cacao nibs

Presentation:
Wide cream ceramic bowl, slightly top-down 3/4 angle; a few cacao nibs on the surface.

Seasonal mood:
Morning, rich but light

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Cuscuz com Ovo e Manteiga
<a id="cuscuz-ovo"></a>

`cuscuz-ovo` · breakfast, dinner · paleta `earth`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Brazilian cuscuz with egg and butter

Description:
Brazilian northeastern cuscuz: a fluffy dome of steamed yellow corn flakes (flocão), with a melting pat of butter on top and a fried egg with runny yolk beside it.

Main visible ingredients:
steamed yellow corn cuscuz, fried egg, butter

Presentation:
Cuscuz dome and egg on a shallow off-white plate, 3/4 angle.

Seasonal mood:
Warm and homely

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Salada Fresca de Grão-de-bico
<a id="salada-grao-de-bico"></a>

`salada-grao-de-bico` · lunch · paleta `fresh`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Fresh chickpea salad

Description:
A colorful chickpea salad with diced cucumber, tomato and thin red onion slices, glossy with olive oil and lemon.

Main visible ingredients:
chickpeas, cucumber, tomato, red onion, lemon, olive oil

Presentation:
Wide ceramic bowl, 3/4 angle; a lemon wedge and a few chickpeas on the surface.

Seasonal mood:
Summer, fresh and light

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Frango Grelhado com Legumes Assados
<a id="frango-grelhado-legumes"></a>

`frango-grelhado-legumes` · lunch, dinner · paleta `earth`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Grilled chicken with roasted vegetables

Description:
Sliced grilled chicken breast with grill marks next to roasted zucchini and carrot pieces, a lemon wedge and a few roasted garlic cloves.

Main visible ingredients:
grilled chicken breast, zucchini, carrot, garlic cloves, lemon

Presentation:
Shallow cream plate, 3/4 angle; a lemon wedge and one garlic clove on the surface.

Seasonal mood:
Neutral, warm daylight

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Arroz, Feijão e Ovo Frito
<a id="arroz-feijao-ovo"></a>

`arroz-feijao-ovo` · lunch, dinner · paleta `earth`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Rice, beans and fried egg

Description:
The classic Brazilian plate: white rice, brown beans in their broth, a fried egg with crispy edges and runny yolk, and sautéed shredded collard greens.

Main visible ingredients:
white rice, brown beans with broth, fried egg, sautéed collard greens, garlic

Presentation:
Shallow off-white plate, 3/4 angle, homely and generous.

Seasonal mood:
Everyday comfort, warm

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Curry de Grão-de-bico e Leite de Coco
<a id="curry-grao-de-bico-coco"></a>

`curry-grao-de-bico-coco` · lunch, dinner · paleta `saffron`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Chickpea and coconut curry

Description:
A golden-orange chickpea curry in creamy coconut-milk sauce with bits of tomato, abundant sauce, chickpeas emerging from the surface.

Main visible ingredients:
chickpeas, coconut milk sauce, tomato, onion, curry powder, fresh ginger

Presentation:
Deep ceramic bowl, 3/4 angle; a few chickpeas and a small piece of ginger on the surface.

Seasonal mood:
Rich and warm, saffron tones

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Risoto de Cogumelos
<a id="risoto-cogumelos"></a>

`risoto-cogumelos` · lunch, dinner · paleta `cozy`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Mushroom risotto

Description:
A creamy risotto with sautéed sliced mushrooms on top and grated parmesan, glossy and loose.

Main visible ingredients:
arborio rice, sliced mushrooms, grated parmesan, butter

Presentation:
Shallow wide cream bowl, 3/4 angle; a few mushroom slices and parmesan shavings on the surface.

Seasonal mood:
Autumn, cozy and earthy

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Wrap de Frango e Abacate
<a id="wrap-frango-abacate"></a>

`wrap-frango-abacate` · lunch, snack · paleta `fresh`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Chicken and avocado wrap

Description:
A wheat tortilla wrap cut in half, showing layers of shredded chicken, avocado slices and crisp lettuce.

Main visible ingredients:
wheat tortilla, shredded chicken, avocado, lettuce, lemon

Presentation:
Two halves on a flat off-white plate, 3/4 side angle focused on the layers; a lemon wedge beside.

Seasonal mood:
Light and fresh

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Bowl de Quinoa e Legumes Assados
<a id="bowl-quinoa-legumes"></a>

`bowl-quinoa-legumes` · lunch, dinner · paleta `fresh`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Quinoa and roasted vegetable bowl

Description:
A nourishing bowl with fluffy quinoa, roasted sweet-potato cubes, roasted broccoli and chickpeas, drizzled with tahini.

Main visible ingredients:
quinoa, roasted sweet potato, roasted broccoli, chickpeas, tahini drizzle

Presentation:
Wide ceramic bowl, slightly top-down 3/4 angle, ingredients in loose sections.

Seasonal mood:
Fresh greens, bright

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Macarrão de Alho e Óleo
<a id="macarrao-alho-oleo"></a>

`macarrao-alho-oleo` · lunch, dinner · paleta `tomato`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Spaghetti aglio e olio

Description:
Glossy spaghetti twirled with golden sliced garlic, red chili flakes and chopped parsley, coated in olive oil.

Main visible ingredients:
spaghetti, sliced garlic, olive oil, red chili flakes, parsley

Presentation:
Shallow cream bowl, 3/4 angle; a few garlic slices and chili flakes on the surface.

Seasonal mood:
Warm, simple, evening

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Tilápia Assada com Limão e Batatas
<a id="tilapia-limao-batata"></a>

`tilapia-limao-batata` · lunch, dinner · paleta `sea`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Baked tilapia with lemon and potatoes

Description:
A baked white tilapia fillet with lemon slices and rosemary on top, next to golden roasted potato pieces.

Main visible ingredients:
tilapia fillet, potatoes, lemon slices, rosemary, olive oil

Presentation:
Shallow cream plate or small baking dish, 3/4 angle; a rosemary sprig on the surface.

Seasonal mood:
Light and clean, soft daylight

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Sopa de Lentilha com Legumes
<a id="sopa-lentilha"></a>

`sopa-lentilha` · dinner, lunch · paleta `cozy`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Lentil and vegetable soup

Description:
A thick brown lentil soup with small carrot cubes, a light sprinkle of cumin on top.

Main visible ingredients:
lentils, carrot, onion, garlic, ground cumin

Presentation:
Deep ceramic bowl, 3/4 angle, soup surface partly visible; a few lentils on the surface.

Seasonal mood:
Winter, cozy and earthy

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Caldo Verde
<a id="caldo-verde"></a>

`caldo-verde` · dinner · paleta `cozy`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Caldo verde (Portuguese-Brazilian kale soup)

Description:
A creamy pale potato soup with thin ribbons of dark green collard greens and a few slices of smoked calabresa sausage on top.

Main visible ingredients:
creamy potato soup, thin collard green ribbons, calabresa sausage slices

Presentation:
Deep ceramic bowl, 3/4 angle; a couple of collard ribbons on the surface.

Seasonal mood:
Winter night, warm amber

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Strogonoff de Cogumelos
<a id="strogonoff-cogumelos"></a>

`strogonoff-cogumelos` · dinner, lunch · paleta `tomato`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Mushroom stroganoff

Description:
Brazilian-style stroganoff: mixed mushrooms in a creamy pink tomato-and-cream sauce, served next to white rice.

Main visible ingredients:
mixed mushrooms, creamy tomato sauce, white rice, onion

Presentation:
Shallow cream plate, 3/4 angle; a few mushrooms on the surface.

Seasonal mood:
Comforting, evening

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Sopa de Abóbora com Gengibre
<a id="sopa-abobora-gengibre"></a>

`sopa-abobora-gengibre` · dinner · paleta `warm`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Pumpkin and ginger soup

Description:
A velvety bright-orange pumpkin soup with a swirl of coconut milk on top.

Main visible ingredients:
pumpkin soup, coconut milk swirl, fresh ginger

Presentation:
Deep cream ceramic bowl, 3/4 angle; a few pumpkin cubes and a small piece of ginger on the surface.

Seasonal mood:
Autumn, warm orange

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Escondidinho de Carne Seca
<a id="escondidinho-carne-seca"></a>

`escondidinho-carne-seca` · lunch, dinner · paleta `earth`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Escondidinho with shredded dried beef

Description:
Brazilian escondidinho: a baked dish with a golden, bubbling crust of grated coalho cheese over creamy cassava purée, a spoonful removed to reveal the shredded dried beef underneath.

Main visible ingredients:
cassava purée, shredded dried beef (carne seca), grated coalho cheese, browned

Presentation:
Individual ceramic baking dish, 3/4 angle.

Seasonal mood:
Comfort, warm earthy tones

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Tacos de Feijão-preto e Abacate
<a id="tacos-feijao-preto"></a>

`tacos-feijao-preto` · dinner, lunch · paleta `tomato`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Black bean and avocado tacos

Description:
Three soft corn tortilla tacos filled with black beans, avocado cubes, diced tomato and fresh cilantro.

Main visible ingredients:
corn tortillas, black beans, avocado, tomato, cilantro, lime

Presentation:
Tacos side by side on a flat off-white plate, 3/4 side angle; a lime wedge beside.

Seasonal mood:
Bright and fresh

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Lasanha de Berinjela
<a id="lasanha-berinjela"></a>

`lasanha-berinjela` · dinner · paleta `tomato`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Eggplant lasagna

Description:
A square slice of eggplant lasagna showing layers of eggplant, tomato sauce, ricotta and melted golden mozzarella, a basil leaf on top.

Main visible ingredients:
eggplant, tomato sauce, ricotta, melted mozzarella, basil

Presentation:
Slice on a shallow cream plate, 3/4 side angle focused on the layers; one basil leaf on the surface.

Seasonal mood:
Warm, Mediterranean evening

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Espaguete com Camarão e Alho
<a id="espaguete-camarao-alho"></a>

`espaguete-camarao-alho` · dinner, lunch · paleta `sea`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Shrimp and garlic spaghetti

Description:
Spaghetti with pink sautéed shrimp, sliced garlic, chopped parsley and a squeeze of lemon, glossy with olive oil.

Main visible ingredients:
spaghetti, shrimp, garlic, olive oil, lemon, parsley

Presentation:
Shallow cream bowl, 3/4 angle; a lemon wedge on the surface.

Seasonal mood:
Light, coastal, fresh

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Moqueca de Peixe
<a id="moqueca-peixe"></a>

`moqueca-peixe` · lunch, dinner · paleta `saffron`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Brazilian fish moqueca

Description:
Brazilian moqueca: white fish steaks in a golden-orange coconut-milk and tomato stew with bell pepper and onion rings, fresh cilantro on top.

Main visible ingredients:
white fish steaks, coconut milk stew, tomato, bell pepper, onion, cilantro

Presentation:
Shallow clay or ceramic pot, 3/4 angle, abundant sauce.

Seasonal mood:
Warm saffron, sunny

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Panqueca de Espinafre e Ricota
<a id="panqueca-espinafre-ricota"></a>

`panqueca-espinafre-ricota` · dinner, lunch · paleta `fresh`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Spinach and ricotta pancakes (crepes)

Description:
Brazilian-style rolled crepes filled with spinach and ricotta, covered with tomato sauce.

Main visible ingredients:
thin crepes, spinach, ricotta, tomato sauce

Presentation:
Two rolled crepes on a shallow cream plate, 3/4 angle, one cut to show the filling.

Seasonal mood:
Homely, evening

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Ensopado de Carne com Legumes
<a id="ensopado-carne-legumes"></a>

`ensopado-carne-legumes` · dinner, lunch · paleta `cozy`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Beef and vegetable stew

Description:
A hearty beef stew with tender beef chunks, potato and carrot pieces in a thick reddish-brown sauce.

Main visible ingredients:
beef chunks, potato, carrot, onion, tomato paste sauce

Presentation:
Deep ceramic bowl, 3/4 angle; abundant sauce, ingredients emerging.

Seasonal mood:
Winter, deep cozy tones

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Yakisoba de Legumes
<a id="yakisoba-legumes"></a>

`yakisoba-legumes` · dinner, lunch · paleta `night`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Vegetable yakisoba

Description:
Stir-fried yakisoba noodles with cabbage, carrot strips and broccoli florets, glossy with soy sauce and sesame oil.

Main visible ingredients:
yakisoba noodles, cabbage, carrot, broccoli, soy sauce glaze

Presentation:
Wide shallow ceramic bowl, 3/4 angle; no chopsticks.

Seasonal mood:
Evening, rich but fresh

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Frango ao Curry com Arroz
<a id="frango-curry-arroz"></a>

`frango-curry-arroz` · dinner, lunch · paleta `saffron`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Chicken curry with rice

Description:
Chicken cubes in a creamy golden curry and coconut-milk sauce served next to white rice.

Main visible ingredients:
chicken cubes, golden coconut curry sauce, white rice, onion

Presentation:
Shallow cream plate or wide bowl, 3/4 angle.

Seasonal mood:
Warm saffron tones

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Bolo de Caneca de Chocolate
<a id="bolo-caneca-chocolate"></a>

`bolo-caneca-chocolate` · snack · paleta `earth`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Chocolate mug cake

Description:
A fluffy chocolate cake baked in a mug, slightly risen and cracked on top, a light dusting of cocoa powder.

Main visible ingredients:
chocolate mug cake, cocoa powder

Presentation:
A single cream ceramic mug, 3/4 side angle; a little cocoa powder on the surface.

Seasonal mood:
Soft and delicate, warm

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Homus com Palitos de Legumes
<a id="homus-crudites"></a>

`homus-crudites` · snack · paleta `fresh`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Hummus with vegetable sticks

Description:
A swirl of creamy hummus with a drizzle of tahini, served with carrot and cucumber sticks.

Main visible ingredients:
hummus, tahini, carrot sticks, cucumber sticks, lemon

Presentation:
Hummus in a shallow ceramic bowl with sticks beside it, 3/4 angle.

Seasonal mood:
Fresh, bright greens

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Queijo Coalho Grelhado com Mel
<a id="queijo-coalho-mel"></a>

`queijo-coalho-mel` · snack · paleta `morning`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Grilled coalho cheese with honey

Description:
Brazilian grilled coalho cheese on skewers, golden-brown grill marks, drizzled with honey and sprinkled with dried oregano.

Main visible ingredients:
grilled coalho cheese skewers, honey, dried oregano

Presentation:
Skewers on a flat off-white plate, 3/4 angle; a honey drizzle visible.

Seasonal mood:
Warm, golden afternoon

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

## Cookie de Aveia e Banana
<a id="cookie-aveia-banana"></a>

`cookie-aveia-banana` · snack, breakfast · paleta `morning`

```text
Premium editorial food photography for the Receita da Hora recipe app.

Dish:
Banana oat cookies

Description:
A few rustic, chewy oat-and-banana cookies with dark chocolate chips, slightly irregular shapes.

Main visible ingredients:
oat banana cookies, chocolate chips, rolled oats

Presentation:
Small pile on a flat cream plate, 3/4 angle; a few oat flakes and chocolate chips on the surface.

Seasonal mood:
Cozy afternoon

Create a realistic homemade dish presented beautifully but naturally.

Visual identity:
warm cream and beige background,
soft natural side lighting,
subtle shallow depth of field,
premium editorial food photography,
minimal composition,
natural ceramic tableware,
warm earthy color palette,
highly appetizing but believable,
clean background,
soft shadows.

The dish must be the visual protagonist, inside the central 70% of the image.

Include only ingredients that are part of the recipe.

A few of the listed ingredients may appear naturally around the dish or subtly suspended in the scene (at most 3–6 floating elements).

Avoid excessive styling.

The food should look achievable in a normal home kitchen.

No people.
No hands.
No text.
No kitchen environment.
No table clutter.
No cutlery unless necessary.
No ingredients not listed in the recipe.
No unrealistic garnishes.
No excessive CGI appearance.
No stock photography look.

Composition must support cropping to:
4:3,
16:10,
4:5,
1:1.

Format: 2048 × 1536 px (4:3).
```

