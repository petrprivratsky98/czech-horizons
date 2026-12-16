// English translation of recepty-zahradka.js.
// Same keys and the same recipe order as the Czech file. The recipe type (druh) is taken from the Czech file.

const r = (nazev, cas, porce, kolik, suroviny, postup, tip) => ({
  nazev,
  cas,
  porce,
  kolik,
  suroviny,
  postup,
  ...(tip ? { tip } : {}),
});

export const RECEPTY_EN = {
  // ───────────── Planter 1: Fragrant Mediterranean ─────────────

  honey: {
    jakTrhat: 'Pick young leaves and the red flowers.',
    vZime: 'It does not survive frost, so we bring it indoors for the winter.',
    recepty: [
      r('Melon with sage and lime', '10 minutes', '4 servings', '8 leaves',
        ['1/4 watermelon', '8 honey melon sage leaves', '1 lime', 'a pinch of salt'],
        ['Cut the melon into cubes.', 'Tear the leaves finely and scatter them over the melon.', 'Squeeze over the lime and season lightly with salt.'],
        'Salt brings out both the sweetness of the melon and the scent of the sage.'),
      r('Water infused with melon sage', '5 minutes + 1 hour in the fridge', '1 litre', '6 leaves',
        ['6 honey melon sage leaves', '1/2 cucumber', '1 l cold water', 'ice'],
        ['Slice the cucumber thinly.', 'Rub the leaves between your palms and put them in a jug with the cucumber.', 'Top up with water and leave in the fridge for an hour.']),
      r('Yoghurt with fruit and red flowers', '5 minutes', '2 servings', 'a handful of flowers and 4 leaves',
        ['300 g plain yoghurt', 'a handful of berries or sliced peach', '1 tbsp honey', 'a handful of honey melon sage flowers', '4 leaves'],
        ['Divide the yoghurt into bowls and add the fruit.', 'Chop the leaves and stir them into the honey.', 'Drizzle with the honey and decorate with the flowers.'],
        'The flowers only appear in autumn and taste as sweet as nectar.'),
    ],
  },

  salvej: {
    jakTrhat: 'Take single larger leaves from the bottom and let the tips keep growing.',
    vZime: 'Dried sage is stronger, a third of the amount is enough.',
    upozorneni:
      'Sage contains thujone. Drink the tea only for a few days in a row, not long term. Do not drink it when pregnant or breastfeeding (sage reduces milk production).',
    recepty: [
      r('Pasta with sage butter', '15 minutes', '2 servings', '12 leaves',
        ['200 g pasta', '50 g butter', '12 sage leaves', 'parmesan or another hard cheese', 'salt, pepper'],
        ['Cook the pasta in salted water.', 'Melt the butter and fry the leaves until crisp and the butter turns nutty brown.', 'Toss the pasta in the butter with a splash of cooking water and sprinkle with cheese.']),
      r('Crispy sage leaves', '10 minutes', 'a bowl to snack on or for soup', '20 leaves',
        ['20 large sage leaves', '3 tbsp plain flour', '4 tbsp sparkling water', 'oil for frying', 'salt'],
        ['Mix the flour and sparkling water into a thin batter.', 'Dip the leaves and fry them in batches until golden.', 'Drain on paper and sprinkle with salt.']),
      r('Sage tea with honey', '10 minutes', '1 mug', '4 leaves',
        ['4 sage leaves', '250 ml water', '1 tsp honey', 'a slice of lemon'],
        ['Pour hot water over the leaves and cover.', 'Strain after 7 minutes.', 'Once the tea has cooled a little, add the honey and lemon.']),
      r('Sage gargle for a sore throat', '15 minutes', '2 gargles', '6 leaves',
        ['6 sage leaves (or 1 tsp dried)', '250 ml water', 'a pinch of salt'],
        ['Pour boiling water over the leaves and leave covered for 10 minutes.', 'Strain, add the salt and let it cool until lukewarm.', 'Gargle 2–3 times a day. Do not swallow it.'],
        'If a sore throat lasts more than 3 days or you have a fever, see a doctor.'),
    ],
  },

  tymian: {
    jakTrhat: 'Snip the thin green tips, about 5 cm long.',
    vZime: 'Half a teaspoon of dried thyme replaces 3 sprigs.',
    recepty: [
      r('Roast vegetables with thyme', '45 minutes', '4 servings', '6 sprigs',
        ['1 kg root vegetables (carrot, parsnip, beetroot)', '1 onion', '6 sprigs of thyme', '3 tbsp olive oil', 'salt, pepper'],
        ['Heat the oven to 200 °C.', 'Cut the vegetables into even pieces and toss with the oil, salt and thyme.', 'Roast for 35–40 minutes, turning halfway.']),
      r('Buttered mushrooms with thyme', '15 minutes', '2 servings', '4 sprigs',
        ['400 g button or oyster mushrooms', '30 g butter', '1 clove of garlic', '4 sprigs of thyme', 'salt'],
        ['Slice the mushrooms and fry them in a hot dry pan.', 'When they brown, add the butter, garlic and thyme.', 'Season and serve with bread or eggs.']),
      r('Thyme and honey tea for a cough', '10 minutes', '1 mug', '3 sprigs',
        ['3 sprigs of thyme (or 1 tsp dried)', '250 ml water', '1 tsp honey'],
        ['Pour boiling water over the thyme and cover.', 'Strain after 10 minutes.', 'Sweeten with honey once it has cooled a little.'],
        'Thyme is a traditional helper for coughs with a cold. Drink it 2–3 times a day for a week at most.'),
      r('Lemon salt with thyme', '10 minutes + 2 days drying', '1 jar', '10 sprigs',
        ['100 g coarse salt', 'leaves from 10 sprigs of thyme', 'zest of 1 lemon'],
        ['Strip the leaves from the stems.', 'Blend them with the salt and lemon zest.', 'Spread on a plate, let it dry for 2 days and pour into a jar.']),
    ],
  },

  rozmaryn: {
    jakTrhat: 'Cut the young green tip, do not cut into the wood.',
    vZime: 'Dried rosemary works great, use half the amount.',
    recepty: [
      r('Roast potatoes with rosemary', '45 minutes', '4 servings', '3 sprigs',
        ['1 kg potatoes', '3 sprigs of rosemary', '4 unpeeled cloves of garlic', '3 tbsp oil', 'coarse salt'],
        ['Heat the oven to 220 °C.', 'Cut the potatoes into wedges and toss with the oil, salt, garlic and needles.', 'Roast for 35 minutes until golden.']),
      r('Rosemary salt', '10 minutes + 2 days drying', '1 jar', '4 sprigs',
        ['100 g coarse salt', 'needles from 4 sprigs of rosemary', 'zest of 1/2 lemon'],
        ['Blend the needles with the salt and zest into green sand.', 'Let it dry on a plate for 2 days.', 'Pour into a jar. Great on potatoes, meat and focaccia.']),
      r('Rosemary focaccia', '30 minutes + 2 hours rising', '1 baking tray', '2 sprigs',
        ['500 g plain flour', '7 g dried yeast', '400 ml lukewarm water', '6 tbsp olive oil', '2 tsp salt', '2 sprigs of rosemary', 'coarse salt to sprinkle'],
        ['Mix the flour, yeast, salt and water into a loose dough and let it rise for 1.5 hours.', 'Oil a tray, tip the dough onto it and stretch it out with your fingers.', 'Press dimples into it, drizzle with oil and sprinkle with needles and salt.', 'Bake for 20–25 minutes at 230 °C.']),
      r('Rosemary lemonade', '10 minutes + 30 minutes infusing', '1 litre', '1 sprig',
        ['1 sprig of rosemary', '2 lemons', '3 tbsp sugar or honey', '1 l water'],
        ['Pour 200 ml hot water over the rosemary and sugar and leave for 30 minutes.', 'Strain and add the lemon juice.', 'Top up with cold water and serve with ice.']),
    ],
  },

  santolina: {
    jakTrhat: 'Cut sprigs with yellow flowers once they are fully open.',
    vZime: 'Dried sprigs keep their colour and scent all winter.',
    upozorneni:
      'Cotton lavender is not for eating or drinking. It can irritate sensitive skin, so feel free to wear gloves when cutting it.',
    recepty: [
      r('Anti-moth sachet for the wardrobe', '10 minutes + a week of drying', '2 sachets', '6 sprigs',
        ['6 sprigs of cotton lavender', 'a handful of dried lavender (optional)', '2 cotton bags or old socks'],
        ['Tie the sprigs together and hang them upside down in the shade for a week.', 'Crumble them, mix with the lavender and fill the bags.', 'Tie them up and put them between your jumpers. Squeeze the sachet to refresh the scent.'],
        'Moths cannot stand its spicy scent.'),
      r('Dried posy with silver sprigs', '15 minutes + 2 weeks drying', '1 posy', '10 sprigs',
        ['10 sprigs of cotton lavender with flowers', 'string', 'other dried flowers to taste'],
        ['Tie the sprigs into small bunches of five.', 'Hang them upside down in a dry, shady place.', 'After two weeks, arrange them into a posy. The yellow buttons keep their colour.']),
    ],
  },

  netresk: {
    jakTrhat: 'Snap off one outer fleshy leaf and leave the rosette whole.',
    vZime: 'It grows even under snow. Take a leaf whenever you need one.',
    upozorneni:
      'Houseleek is a folk remedy for small things only. Larger burns, open wounds, tick bites, or skin that turns red and swollen around a wound need a doctor.',
    recepty: [
      r('A leaf for insect bites', '2 minutes', '1 use', '1 leaf',
        ['1 houseleek leaf'],
        ['Rinse the leaf and cut it open lengthwise.', 'Press the moist side onto the bite and hold it for a while.', 'Repeat several times a day until the itching eases.'],
        'It works a bit like aloe. The juice is pleasantly cooling.'),
      r('Cooling compress after nettles and sun', '5 minutes', '1 compress', '3 leaves',
        ['3 houseleek leaves', 'a clean handkerchief or gauze'],
        ['Mash the leaves into a paste with a fork.', 'Spread it on the irritated skin and cover with the handkerchief.', 'Rinse off with lukewarm water after 15 minutes.']),
    ],
  },

  yzop: {
    jakTrhat: 'Cut a young tip, the blue flower can come too.',
    vZime: 'The shrub overwinters outside, harvest young tips in spring.',
    upozorneni:
      'Hyssop contains substances that irritate the nerves in large amounts. Do not drink the tea when pregnant or breastfeeding, if you have epilepsy, and do not give it to children. As a seasoning in food it is fine.',
    recepty: [
      r('Roast carrots with hyssop', '35 minutes', '4 servings', '2 tips',
        ['600 g carrots', '2 tbsp oil', '1 tbsp honey', '2 tips of hyssop', 'salt'],
        ['Halve the carrots lengthwise and toss with the oil and salt.', 'Roast for 25 minutes at 200 °C.', 'Drizzle with honey, sprinkle with chopped hyssop and roast for 5 more minutes.']),
      r('Bean salad with hyssop', '10 minutes', '2 servings', '1 tip',
        ['1 tin of white beans', '1 red onion', '1 tip of hyssop', '2 tbsp olive oil', '1 tbsp vinegar', 'salt, pepper'],
        ['Drain and rinse the beans.', 'Slice the onion into thin half-moons.', 'Mix everything with the oil, vinegar and chopped hyssop.'],
        'Hyssop tastes a little of mint and a little of sage. You really need only a little.'),
      r('Hyssop tea with honey', '10 minutes', '1 mug', '1 tip',
        ['1 tip of hyssop (or 1/2 tsp dried)', '250 ml water', 'honey'],
        ['Pour hot water over the hyssop.', 'Strain after 5 minutes.', 'Sweeten with honey. Drink at most 2 mugs a day for a few days.']),
    ],
  },

  levandule: {
    jakTrhat: 'Cut the flowers on their stems, always leave a few for the bees.',
    vZime: 'Dried flowers are stronger, use half as many.',
    recepty: [
      r('Lavender sugar', '5 minutes + a week of resting', '1 jar', '4 spikes',
        ['1 tbsp lavender flowers', '200 g sugar'],
        ['Strip the flowers from the spikes and let them dry for a day.', 'Mix with the sugar and close in a jar.', 'Sift after a week. Lovely in biscuits and tea.']),
      r('Lavender biscuits', '20 minutes + 30 minutes chilling', '30 biscuits', '2 spikes',
        ['200 g plain flour', '130 g butter', '70 g sugar', '1 egg yolk', '1 tsp lavender flowers'],
        ['Grind the flowers with the sugar in a mortar.', 'Work all the ingredients into a dough, wrap it and chill for half an hour.', 'Roll out, cut out and bake for 10–12 minutes at 180 °C.']),
      r('Lavender lemonade', '15 minutes + chilling', '1 litre', '6 spikes',
        ['6 lavender spikes', '3 tbsp sugar', '2 lemons', '1 l water'],
        ['Pour 250 ml hot water over the flowers and sugar and leave for 10 minutes.', 'Strain and add the lemon juice.', 'Top up with cold water. The lemon turns the lemonade pink.'],
        'Keep the infusion short, otherwise it tastes of soap.'),
    ],
  },

  levandin: {
    jakTrhat: 'Cut long stems with spikes once about half the flowers have opened.',
    vZime: 'Dried spikes keep their scent all year.',
    upozorneni:
      'Lavandin has more camphor than true lavender. It is not suitable for food or tea. The oil is for skin only, never for drinking.',
    recepty: [
      r('Scented sachet for the wardrobe', '10 minutes + a week of drying', '3 sachets', '20 spikes',
        ['20 lavandin spikes', '3 cotton bags'],
        ['Tie the spikes together and let them dry in the shade for a week.', 'Strip the flowers into a bowl.', 'Fill the bags and put them among your clothes. It also keeps moths away.']),
      r('Lavender massage and bath oil', '15 minutes + 3 weeks infusing', '1 bottle', '15 spikes',
        ['2 handfuls of dried lavandin flowers', '250 ml sunflower or almond oil', 'a dark bottle'],
        ['Put the flowers into a clean jar and cover them completely with oil.', 'Leave in a warm, shady place for 3 weeks, shaking now and then.', 'Strain through a cloth into a dark bottle.'],
        'Use only dried flowers. Fresh ones contain water and the oil could go mouldy.'),
      r('Lavender cleaning vinegar', '5 minutes + 2 weeks infusing', '500 ml', '10 spikes',
        ['10 lavandin spikes', '500 ml white vinegar', 'a spray bottle'],
        ['Put the spikes in a bottle and cover with vinegar.', 'Leave for 2 weeks and strain.', 'Dilute 1 : 1 with water and use on kitchen worktops or windows. Not for marble.']),
    ],
  },

  // ───────────── Planter 2: Grandmothers' herbs ─────────────

  petrzel: {
    jakTrhat: 'Take the outer stems at the base and let the centre keep growing.',
    vZime: 'It tolerates frost, so you can often pick it in winter too.',
    recepty: [
      r('Bulgur and parsley salad', '20 minutes', '4 servings', '2 big handfuls',
        ['100 g bulgur', '2 big handfuls of parsley', 'a handful of mint', '3 tomatoes', '1/2 cucumber', '2 lemons', '4 tbsp olive oil', 'salt'],
        ['Pour boiling water over the bulgur, cover and let it swell for 15 minutes.', 'Chop the parsley and mint finely and dice the vegetables.', 'Mix everything with the lemon juice, oil and salt.'],
        'Proper tabbouleh is mostly green. Use more parsley than bulgur.'),
      r('Parsley butter', '10 minutes', '1 roll', 'a handful',
        ['125 g soft butter', 'a handful of parsley', '1 clove of garlic', 'zest of 1/2 lemon', 'salt'],
        ['Chop the parsley finely and crush the garlic.', 'Mix into the butter with the zest and salt.', 'Roll it up in baking paper and let it set in the fridge.']),
      r('Gremolata for soup and fish', '5 minutes', '4 servings', 'a handful',
        ['a handful of parsley', '1 clove of garlic', 'zest of 1 lemon'],
        ['Chop the parsley as finely as you can.', 'Add the crushed garlic and the zest.', 'Sprinkle it over the finished dish, do not cook it.']),
      r('Parsley for the freezer', '10 minutes', '1 box', 'a whole bunch',
        ['a bunch of parsley'],
        ['Rinse the parsley and dry it thoroughly with a towel.', 'Chop it and put it loosely into a box or bag.', 'Freeze. Then just spoon it straight into the pot.']),
    ],
  },

  libecek: {
    jakTrhat: 'One outer leaf is enough, the taste is really strong.',
    vZime: 'Use lovage salt or frozen leaves.',
    recepty: [
      r('Potato soup with lovage', '35 minutes', '4 servings', '1 leaf',
        ['500 g potatoes', '1 carrot', '1 onion', '1 lovage leaf', '1 l water or stock', '1 tbsp butter', 'salt, pepper'],
        ['Soften the onion in the butter.', 'Add the chopped potatoes and carrot, pour in the liquid and simmer for 20 minutes.', 'Add the chopped lovage and cook for 5 more minutes.']),
      r('Lovage salt for soups', '10 minutes + 2 days drying', '1 jar', '6 leaves',
        ['6 lovage leaves', '150 g coarse salt'],
        ['Blend the leaves with the salt.', 'Spread on a plate and let it dry for 2 days.', 'Store in a jar. One teaspoon replaces a stock cube.']),
      r('Tomato salad with lovage', '10 minutes', '2 servings', '4 leaves',
        ['4 ripe tomatoes', '1/2 red onion', '4 lovage leaves', '2 tbsp oil', '1 tbsp vinegar', 'salt'],
        ['Cut the tomatoes into wedges and slice the onion thinly.', 'Chop the lovage finely.', 'Mix everything with the oil, vinegar and salt and leave for 10 minutes.']),
    ],
  },

  koriandr: {
    jakTrhat: 'Cut the outer stems and let the centre grow.',
    vZime: 'It loses its scent when dried, it is better chopped and frozen.',
    recepty: [
      r('Tomato salsa with coriander', '10 minutes', '4 servings', 'a handful',
        ['4 tomatoes', '1/2 red onion', '1 lime', 'a handful of coriander', '1/2 chilli', 'salt'],
        ['Dice the tomatoes and onion finely.', 'Chop the coriander including the stems, they have the most flavour.', 'Mix with the lime juice, chilli and salt.']),
      r('Green chutney', '10 minutes', '1 bowl', '2 handfuls',
        ['2 handfuls of coriander', 'a handful of mint', '1 green chilli', 'a piece of ginger', 'juice of 1 lime', '3 tbsp yoghurt', 'salt'],
        ['Put everything into a blender.', 'Blend into a smooth green sauce.', 'Serve with rice, flatbreads or grilled vegetables.']),
      r('Cucumber salad with sesame', '10 minutes', '2 servings', 'a small handful',
        ['1 cucumber', '1 tbsp soy sauce', '1 tbsp rice vinegar', '1 tsp sesame oil', '1 tbsp sesame seeds', 'a small handful of coriander'],
        ['Smash the cucumber with a rolling pin and tear it into pieces.', 'Mix with the soy sauce, vinegar and oil.', 'Sprinkle with sesame and coriander.'],
        'If coriander tastes like soap to you, use parsley and mint instead.'),
    ],
  },

  kerblik: {
    jakTrhat: 'Take young leaves before the plant flowers.',
    vZime: 'Use it fresh, dried chervil has almost no taste.',
    upozorneni:
      'Chervil looks like poisonous hemlock and fool’s parsley. Only pick it here in the planter, never in the wild.',
    recepty: [
      r('Spring chervil soup', '25 minutes', '4 servings', '2 handfuls',
        ['2 handfuls of chervil', '2 potatoes', '1 onion', '1 l stock', '100 ml cream', '1 tbsp butter', 'salt'],
        ['Soften the onion in the butter, add the chopped potatoes and the stock.', 'Simmer for 15 minutes, then add the chervil.', 'Blend, finish with cream and season.']),
      r('Scrambled eggs with chervil', '10 minutes', '2 servings', 'a handful',
        ['4 eggs', '1 tbsp butter', 'a handful of chervil', 'salt'],
        ['Whisk the eggs with salt.', 'Stir them slowly in the butter until creamy.', 'Take off the heat and stir in the chopped chervil.']),
      r('Spring quark spread with chervil', '10 minutes', '4 servings', 'a handful',
        ['250 g quark or cream cheese', '3 tbsp sour cream', 'a handful of chervil', '3 radishes', 'salt, pepper'],
        ['Mix the quark with the sour cream.', 'Stir in the chopped chervil and grated radishes.', 'Season and spread on bread.'],
        'Chervil has a gentle aniseed taste. Do not cook it or the scent disappears.'),
    ],
  },

  celer: {
    jakTrhat: 'Snap off one outer stalk with its leaves.',
    vZime: 'Freeze or dry the leaves for soups.',
    recepty: [
      r('Vegetable stock with celery', '1 hour', '2 litres', '3 stalks',
        ['3 stalks of leaf celery with leaves', '2 carrots', '1 parsnip', '1 unpeeled onion', '5 peppercorns', '2 l water', 'salt'],
        ['Cut the vegetables into large pieces and just halve the onion.', 'Cover with water and simmer gently for an hour.', 'Strain and season. The stock keeps for 4 days in the fridge.']),
      r('Celery salt', '15 minutes + 3 days drying', '1 jar', 'a big handful of leaves',
        ['a big handful of celery leaves', '100 g coarse salt'],
        ['Dry the leaves on paper until they rustle.', 'Grind them with the salt in a mortar.', 'Store in a jar. Wonderful on tomatoes and eggs.']),
      r('Lentil soup with celery leaves', '40 minutes', '4 servings', 'a handful of leaves',
        ['200 g red lentils', '1 onion', '1 carrot', '1 l water', 'a handful of celery leaves', '1 tsp cumin', 'lemon', 'salt'],
        ['Fry the onion and carrot with the cumin.', 'Add the lentils and water and simmer for 20 minutes.', 'Stir in the chopped leaves, add a squeeze of lemon and season.']),
    ],
  },

  majoranka: {
    jakTrhat: 'Cut the top half of the stem, ideally before it flowers.',
    vZime: 'Dried marjoram smells stronger than fresh.',
    recepty: [
      r('Czech potato soup', '45 minutes', '4 servings', '4 stems',
        ['500 g potatoes', '1 carrot', '1 parsnip', 'a piece of celeriac', '1 onion', 'a handful of dried mushrooms', '2 cloves of garlic', '4 stems of marjoram', '1 tbsp flour', '1 tbsp butter', 'salt, caraway'],
        ['Soak the mushrooms. Soften the onion in the butter and dust with flour.', 'Add the chopped vegetables, potatoes, the mushrooms with their water, caraway and 1.2 l water.', 'Simmer for 25 minutes, then add the garlic and the stripped marjoram.']),
      r('Czech garlic soup', '25 minutes', '4 servings', '2 stems',
        ['4 potatoes', '6 cloves of garlic', '1 l stock', '2 stems of marjoram', '1 tsp caraway', 'croutons', 'cheese', 'salt'],
        ['Dice the potatoes and cook them in the stock with the caraway.', 'Take off the heat and stir in the crushed garlic and marjoram.', 'Serve with croutons and grated cheese.']),
      r('Bean spread with marjoram', '10 minutes', '4 servings', '2 stems',
        ['1 tin of white beans', '1 small onion', '1 tbsp mustard', '2 stems of marjoram', '2 tbsp oil', 'salt, pepper'],
        ['Drain the beans and mash them with a fork.', 'Add the finely chopped onion, mustard and oil.', 'Stir in the stripped marjoram and season.']),
      r('Oven-baked potato pancake', '1 hour', '1 baking tray', '3 stems',
        ['1 kg potatoes', '2 eggs', '4 tbsp plain flour', '4 cloves of garlic', '3 stems of marjoram', 'oil', 'salt, caraway'],
        ['Grate the potatoes finely and squeeze out the water.', 'Mix with the eggs, flour, garlic, marjoram, salt and caraway.', 'Spread on an oiled tray and bake for 40 minutes at 200 °C until the edges are crisp.']),
    ],
  },

  // ───────────── Planter 3: Fresh planter ─────────────

  mata: {
    jakTrhat: 'Pinch off the top of a stem just above a pair of leaves. The plant will branch out.',
    vZime: 'One teaspoon of dried mint is enough for a mug.',
    recepty: [
      r('Fresh mint tea', '8 minutes', '2 mugs', '15 leaves',
        ['15 mint leaves', '500 ml water', '2 slices of lemon', 'honey to taste'],
        ['Rinse the leaves and rub them lightly between your palms.', 'Pour over water just off the boil and cover.', 'After 5 to 7 minutes strain, add lemon and honey.'],
        'Boiling water takes the sweetness out of mint. Let it rest a moment after boiling.'),
      r('Mint yoghurt for roast vegetables', '10 minutes', '4 servings', 'a handful',
        ['300 g plain yoghurt', 'a handful of mint', '1 clove of garlic', '1 tbsp lemon juice', 'salt'],
        ['Chop the mint finely.', 'Crush the garlic and mix it with the yoghurt, mint and lemon.', 'Season and let it rest for 10 minutes.']),
      r('Pea soup with mint', '20 minutes', '4 servings', 'a handful',
        ['500 g frozen peas', '1 onion', '800 ml vegetable stock', 'a handful of mint', '100 ml cream', '1 tbsp butter'],
        ['Chop the onion and soften it in the butter.', 'Add the peas and stock and simmer for 5 minutes.', 'Stir in the mint, blend and finish with cream.'],
        'Add the mint only at the end or it will turn brown.'),
      r('Mint syrup', '20 minutes + overnight infusing', '500 ml', '3 handfuls',
        ['3 handfuls of mint', '500 ml water', '400 g sugar', '1 lemon'],
        ['Simmer the water with the sugar until it dissolves.', 'Take off the heat, add the mint and sliced lemon and leave overnight.', 'Strain, bring briefly to the boil again and pour into clean bottles. Keeps for a month in the fridge.']),
    ],
  },

  cokolada: {
    recepty: [
      r('Hot chocolate with chocolate mint', '10 minutes', '2 mugs', '8 leaves',
        ['500 ml milk', '2 tbsp cocoa', '2 tbsp sugar', '8 chocolate mint leaves'],
        ['Warm the milk with the leaves without boiling it.', 'Leave for 5 minutes and remove the leaves.', 'Whisk in the cocoa and sugar.']),
    ],
  },

  pomeranc: {
    recepty: [
      r('Orange salad with mint', '10 minutes', '2 servings', '8 leaves',
        ['3 oranges', '8 orange mint leaves', '1 tsp honey', 'a handful of walnuts'],
        ['Peel the oranges and slice them into rounds.', 'Drizzle with honey and scatter with torn leaves.', 'Finish with chopped walnuts.']),
    ],
  },

  marocka: {
    recepty: [
      r('Moroccan mint tea', '10 minutes', '4 glasses', 'a big handful',
        ['1 tsp green tea', 'a big handful of Moroccan mint', '2–3 tbsp sugar', '750 ml water'],
        ['Rinse the tea with a little hot water and pour the water away.', 'Add the mint and sugar and pour over water just off the boil.', 'After 4 minutes, pour from the pot into a glass and back a few times to mix.']),
    ],
  },

  jablecna: {
    recepty: [
      r('Apple lemonade with mint', '5 minutes', '1 litre', '10 leaves',
        ['500 ml apple juice', '500 ml sparkling water', '10 apple mint leaves', 'apple slices', 'ice'],
        ['Rub the leaves between your palms and put them in a jug.', 'Add the apple slices and ice.', 'Top up with apple juice and sparkling water.']),
    ],
  },

  medunka: {
    jakTrhat: 'Snip the tops of the stems, ideally before it flowers.',
    vZime: 'It loses its scent when dried, it is better to freeze the leaves in ice.',
    recepty: [
      r('Lemon balm evening tea', '10 minutes', '2 mugs', 'a handful',
        ['a handful of lemon balm', '500 ml water', 'honey to taste'],
        ['Rinse and tear the leaves.', 'Pour over hot, not boiling, water and cover.', 'After 8 minutes strain and sweeten with honey.'],
        'Lemon balm is calming, so it suits the evening better than black tea.'),
      r('Lemon balm lemonade', '15 minutes', '1 litre', '2 handfuls',
        ['2 handfuls of lemon balm', '1 lemon', '3 tbsp sugar or honey', '1 l water', 'ice'],
        ['Crush the lemon balm with the sugar and grated lemon zest in a jug.', 'Add the lemon juice and water and leave for 10 minutes.', 'Strain and serve with ice.']),
      r('Strawberries with lemon balm', '10 minutes', '4 servings', '10 leaves',
        ['500 g strawberries', '10 lemon balm leaves', '1 tbsp sugar', '1 tsp lemon juice'],
        ['Halve the strawberries.', 'Cut the lemon balm into thin ribbons.', 'Mix with the sugar and lemon and let it rest for a while.']),
      r('Lemon balm ice cubes', '10 minutes', '1 ice tray', 'a handful',
        ['a handful of lemon balm', 'water'],
        ['Put 2–3 leaves into each hole of the tray.', 'Fill with water and freeze.', 'Add the cubes to lemonade or pour hot water over them for tea.']),
    ],
  },

  marinka: {
    jakTrhat: 'Cut the stems just before or at the start of flowering, in April and May.',
    vZime: 'Dried, it smells of fresh hay and vanilla even more strongly.',
    upozorneni:
      'Sweet woodruff contains coumarin, which harms the liver and causes headaches in larger amounts. Use only a few stems per litre, infuse briefly and do not drink it every day. Not for pregnant women or small children.',
    recepty: [
      r('Alcohol-free May punch', '10 minutes + 30 minutes infusing', '1 litre', '5 stems',
        ['5 stems of sweet woodruff', '500 ml apple juice', '500 ml sparkling water', '1 lemon', 'strawberries to decorate'],
        ['Let the stems wilt for a day. Only then do they start to smell.', 'Tie them together and hang them in the juice so the cut ends stay out. Leave for 30 minutes.', 'Remove them, top up with sparkling water and add lemon and strawberries.'],
        'In Germany this is made with wine as Maibowle. Keep the stems leaves down so no bitterness leaks from the cut.'),
      r('Sweet woodruff syrup', '20 minutes + a day of infusing', '500 ml', '10 stems',
        ['10 wilted stems of sweet woodruff', '500 ml water', '400 g sugar', '1 lemon'],
        ['Simmer the water with the sugar and sliced lemon.', 'Take off the heat, add the woodruff and leave for a day.', 'Strain into a clean bottle. Dilute 1 : 10.']),
      r('Scented sachet for linen', '5 minutes + a week of drying', '2 sachets', '10 stems',
        ['10 stems of sweet woodruff', '2 cotton bags'],
        ['Tie the stems together and hang them in the shade.', 'After a week, crumble them into the bags.', 'Put them in the wardrobe. Your linen will smell of hay and moths will avoid it.']),
    ],
  },

  santa: {
    jakTrhat: 'Cut the tops of the stems, ideally as flowering begins.',
    vZime: 'Dried catnip stays fragrant all winter, cats will find it even in a cupboard.',
    upozorneni: 'Do not drink catnip tea when pregnant and do not give it to small children.',
    recepty: [
      r('Catnip tea for a calm evening', '10 minutes', '1 mug', '1 top',
        ['1 top of catnip (or 1 tsp dried)', '250 ml water', 'honey', 'a slice of lemon'],
        ['Pour hot water over the catnip and cover.', 'Strain after 5 minutes.', 'Sweeten with honey and add lemon. It tastes minty and slightly bitter.'],
        'Traditionally drunk to calm down and sleep better, much like lemon balm.'),
      r('A toy for your cat', '10 minutes + a week of drying', '1 toy', '5 tops',
        ['5 tops of catnip', 'an old sock or a piece of fabric', 'a little cotton wool'],
        ['Dry the catnip and crumble it.', 'Mix it with the cotton wool and stuff it into the sock.', 'Tie it tightly. Cats will roll and lick it, and it is harmless to them.'],
        'About a third of cats do not react to catnip. That is fine, it is simply inherited.'),
    ],
  },

  // ───────────── Planter 4: Basils and sweet leaves ─────────────

  lipie: {
    jakTrhat: 'Pick a single leaf, you really do not need more.',
    vZime: 'It does not survive frost, so we bring it indoors for the winter.',
    upozorneni:
      'Sweet lippia is up to a thousand times sweeter than sugar, but it also contains a lot of camphor. Just taste it, do not use it instead of sugar. Do not give it to children and do not taste it at all when pregnant.',
    recepty: [
      r('A leaf to taste', '1 minute', '1 tasting', '1 leaf',
        ['1 sweet lippia leaf'],
        ['Rinse the leaf.', 'Chew just a piece of it and hold it on your tongue for a moment.', 'First you will taste sweetness, then a bitter camphor aftertaste. Then spit the leaf out.'],
        'The sweet substance is called hernandulcin. The Aztecs knew the plant as tzopelic-xihuitl, the sweet herb.'),
    ],
  },

  stevie: {
    jakTrhat: 'Cut the top of the stem, the plant will branch out and get bushier.',
    vZime: 'It does not survive frost. Dried leaves stay sweet all year.',
    recepty: [
      r('Lemonade sweetened with stevia', '10 minutes', '1 litre', '8 leaves',
        ['8 stevia leaves', '2 lemons', '1 l water', 'ice'],
        ['Pour 200 ml hot water over the leaves and leave for 10 minutes.', 'Strain and add the lemon juice.', 'Top up with cold water and taste. Add sweetness carefully.']),
      r('Dried stevia instead of sugar', '10 minutes + a week of drying', '1 jar', 'whole stems',
        ['a few stevia stems'],
        ['Tie the stems together and hang them in the shade.', 'Strip off the dry leaves and grind them to a powder.', 'A pinch of the powder sweetens a mug of tea.'],
        'The powder is green and tastes slightly of liquorice, so it is not great for baking.'),
      r('Sugar-free herbal tea', '10 minutes', '2 mugs', '2 leaves',
        ['2 stevia leaves', 'a handful of mint or lemon balm', '500 ml water'],
        ['Put all the leaves into a teapot.', 'Pour over hot water and leave for 7 minutes.', 'Strain. It is sweet without any sugar.']),
    ],
  },

  verbena: {
    jakTrhat: 'Pinch off the end of a twig above a set of three leaves.',
    vZime: 'Dried leaves keep their lemon scent for months.',
    recepty: [
      r('Lemon verbena tea', '8 minutes', '2 mugs', '10 leaves',
        ['10 lemon verbena leaves', '500 ml water'],
        ['Pour hot water over the leaves.', 'Leave for 5 minutes.', 'Drink it without sugar. It smells more of lemon than lemon does.']),
      r('Iced tea with lemon verbena', '10 minutes + chilling', '1 litre', '15 leaves',
        ['15 lemon verbena leaves', '1 green tea bag', '2 tbsp honey', '1 l water', 'ice'],
        ['Pour 500 ml hot water over the verbena and tea.', 'Remove the tea after 3 minutes, leave the verbena for 10 more.', 'Strain, stir in the honey and top up with cold water and ice.']),
      r('Lemon verbena sugar', '5 minutes', '1 jar', '10 leaves',
        ['10 lemon verbena leaves', '200 g sugar'],
        ['Blend the leaves with the sugar.', 'Spread on a plate and let it dry for a day.', 'Store in a jar. Sprinkle on strawberries or into a cake.']),
    ],
  },

  bazalka: {
    jakTrhat: 'Pinch off the whole top above a pair of leaves, not single large leaves.',
    vZime: 'Instead of dried basil, use a cube from the freezer.',
    recepty: [
      r('Basil pesto', '10 minutes', '1 jar', '3 handfuls',
        ['3 handfuls of basil', '30 g pine nuts or sunflower seeds', '40 g parmesan', '1 clove of garlic', '100 ml olive oil', 'salt'],
        ['Toast the nuts in a dry pan until golden.', 'Blend them with the basil, garlic and cheese.', 'Pour in the oil while blending. Season with salt.'],
        'Covered with a layer of oil, it keeps for a week in the fridge.'),
      r('Tomatoes with mozzarella and basil', '10 minutes', '2 servings', '10 leaves',
        ['3 ripe tomatoes', '1 mozzarella', '10 basil leaves', 'olive oil', 'salt, pepper'],
        ['Slice the tomatoes and mozzarella.', 'Alternate them on a plate with the basil leaves.', 'Drizzle with oil and season with salt and pepper.']),
      r('Toast with tomatoes and basil', '10 minutes', '2 servings', '8 leaves',
        ['4 slices of bread', '2 ripe tomatoes', '1 clove of garlic', '8 basil leaves', 'olive oil', 'salt'],
        ['Toast the bread and rub it with a halved clove of garlic.', 'Dice the tomatoes and mix with the torn basil, oil and salt.', 'Spoon onto the toast and serve straight away.']),
      r('Basil ice cubes', '10 minutes', '1 ice tray', '2 handfuls',
        ['2 handfuls of basil', 'olive oil'],
        ['Chop the basil finely.', 'Fill an ice tray with it and top up with oil.', 'Freeze. Then drop a cube straight into your sauce.']),
    ],
  },

  bazalkac: {
    recepty: [
      r('Lemon basil lemonade', '10 minutes', '1 litre', '15 leaves',
        ['15 lemon basil leaves', '2 limes', '3 tbsp sugar', '1 l sparkling water', 'ice'],
        ['Crush the leaves with the sugar in a jug.', 'Add the lime juice and ice.', 'Top up with sparkling water and stir.']),
    ],
  },

  bazalkaf: {
    recepty: [
      r('Pink basil vinegar', '5 minutes + 2 weeks', '500 ml', '2 handfuls',
        ['2 handfuls of purple basil', '500 ml white wine vinegar'],
        ['Put the basil into a clean bottle.', 'Cover with vinegar and leave in the shade for 2 weeks.', 'The vinegar turns pink. Strain and use it in salads.']),
    ],
  },

  // ───────────── Planter 5: Ancestors' herbs ─────────────

  rymovnik: {
    jakTrhat: 'Snap off one fleshy leaf at the stem.',
    vZime: 'It does not survive frost, so we bring it indoors for the winter. Do not make tea from dried leaves.',
    upozorneni:
      'Cuban oregano is a folk remedy, not a medicine. Drink the tea at most 3 times a day and only for a few days, not when pregnant or breastfeeding, and not for small children. If a cold lasts more than a week or you have a fever, see a doctor.',
    recepty: [
      r('A leaf for a blocked nose', '1 minute', '1 use', '1 leaf',
        ['1 Cuban oregano leaf'],
        ['Rub the leaf between your fingers until it releases its juice.', 'Smell it and breathe in slowly. It smells strong, a bit like eucalyptus.', 'You can keep it in a bowl by your bed at night.'],
        'Do not put the juice into your nose, it could irritate the lining.'),
      r('Cuban oregano tea with honey', '5 minutes', '1 mug', '1–3 leaves',
        ['1–3 fresh Cuban oregano leaves', '250 ml water', '1 tsp honey', 'a slice of lemon'],
        ['Tear the leaves and pour boiling water over them.', 'Strain after 3 minutes. Any longer and it will be bitter.', 'Once it has cooled a little, add honey and lemon.']),
      r('Cuban oregano syrup', '20 minutes + overnight infusing', '300 ml', '10 leaves',
        ['10 Cuban oregano leaves', '300 ml water', '250 g sugar', '1 lemon'],
        ['Simmer the water with the sugar until it dissolves.', 'Take off the heat, add the torn leaves and lemon and leave overnight.', 'Strain into a clean bottle. A teaspoon into hot tea; keeps for 3 weeks in the fridge.']),
      r('Black beans with Cuban oregano', '20 minutes', '2 servings', '2 leaves',
        ['1 tin of black beans', '1 onion', '1 clove of garlic', '2 Cuban oregano leaves', '1 tsp cumin', '1 tbsp oil', 'lime', 'salt'],
        ['Fry the onion and garlic in the oil with the cumin.', 'Add the beans with a little of their liquid and the chopped leaves.', 'Simmer for 10 minutes and season with lime and salt. Serve with rice.'],
        'In the Caribbean it is called Cuban oregano and is cooked with beans and meat.'),
    ],
  },

  anginovnik: {
    jakTrhat: 'Cut one leaf at the base. Do not dig up the root.',
    vZime: 'The leaves die back in winter. Black seed heads stay on in autumn.',
    upozorneni:
      'The root of the leopard lily is poisonous and has no place in home remedies. In folk medicine the leaves are used only as a gargle, which must not be swallowed. Not for children or pregnant women. A gargle will not cure tonsillitis: with a fever and white spots on the tonsils, see a doctor.',
    recepty: [
      r('Leaf gargle', '15 minutes', '2 gargles', '1 leaf',
        ['1 leopard lily leaf (about 1 tsp chopped)', '250 ml water', 'a pinch of salt', 'a few sage leaves (optional)'],
        ['Chop the leaf and pour boiling water over it, you can add sage.', 'Leave covered for 10 minutes, strain and add the salt.', 'Gargle with the lukewarm infusion 2–3 times a day. Do not swallow it and rinse your mouth with water afterwards.']),
      r('Black seed heads for a vase', '5 minutes', '1 small vase', '3 stems',
        ['3 stems with open seed heads'],
        ['In autumn, cut the stems once the seed heads split open.', 'Inside are shiny black seeds like a blackberry.', 'Put them in a vase without water. They last all winter.'],
        'These fruits give it its other English name, blackberry lily. Do not eat the seeds.'),
    ],
  },

  krez: {
    jakTrhat: 'Snip the young plants with scissors just above the soil.',
    vZime: 'At home on cotton wool it grows even in January.',
    recepty: [
      r('Egg and cress on bread', '10 minutes', '2 servings', 'a handful',
        ['2 slices of bread', 'butter', '2 hard-boiled eggs', 'a handful of cress', 'salt'],
        ['Butter the bread.', 'Top with sliced egg and season.', 'Pile plenty of cress on top.']),
      r('Cress spread', '10 minutes', '4 servings', '2 handfuls',
        ['250 g quark or cream cheese', '2 tbsp sour cream', '2 handfuls of cress', '1 spring onion', 'salt'],
        ['Mix the quark with the sour cream.', 'Stir in the snipped cress and spring onion.', 'Season and spread on bread.']),
      r('Radish salad with cress', '10 minutes', '2 servings', 'a handful',
        ['1 bunch of radishes', '1/2 cucumber', 'a handful of cress', '2 tbsp yoghurt', '1 tsp mustard', 'salt'],
        ['Slice the radishes and cucumber thinly.', 'Mix the yoghurt with the mustard and salt.', 'Toss with the vegetables and sprinkle with cress.']),
      r('Cress on the windowsill', '5 minutes + a week of growing', '1 bowl', '1 tbsp of seeds',
        ['1 tbsp cress seeds', 'cotton wool or paper towels', 'a shallow bowl'],
        ['Line the bowl with cotton wool and wet it well.', 'Sprinkle the seeds thickly on top.', 'Keep it moist and in the light. You can snip it in a week.'],
        'It sprouts so quickly that it is ideal for a first growing project with children.'),
    ],
  },

  trezalka: {
    jakTrhat: 'Cut the top third of flowering stems, ideally around St John’s Day (24 June).',
    vZime: 'The dried herb lasts until next summer, the oil for a year.',
    upozorneni:
      'St John’s wort makes skin more sensitive to the sun: do not go into the sun after applying the oil. The tea weakens many medicines, including hormonal contraception, blood thinners, heart and transplant medication and antidepressants. If you take any medication, ask a doctor or pharmacist first. Not when pregnant or breastfeeding, and not for children.',
    recepty: [
      r('St John’s wort (red) oil', '20 minutes + 4 weeks infusing', '1 bottle', '2 handfuls of flowers',
        ['2 handfuls of St John’s wort flowers and buds', '250 ml olive oil', 'a clean jar', 'a dark bottle'],
        ['Let the flowers wilt on paper for a few hours so they hold less water.', 'Pack them into the jar and cover them completely with oil.', 'Place on a warm windowsill and shake daily for 4 weeks. The oil turns red.', 'Strain through a cloth into a dark bottle and keep somewhere cool.'],
        'Traditionally used on small scrapes, bruises and for massaging stiff backs. Skin only, and stay out of the sun.'),
      r('St John’s wort tea', '15 minutes', '1 mug', '1 flowering top',
        ['1–2 tsp dried herb (or 1 fresh flowering top)', '250 ml water'],
        ['Pour boiling water over the herb and cover.', 'Strain after 10 minutes.', 'Drink at most 2 mugs a day and only for a few weeks. Read the warning above.'],
        'Traditionally drunk for nervousness and low mood. If it has been troubling you for long, it is better to talk to a doctor.'),
      r('St John’s wort balm', '20 minutes', '1 small pot', 'from the oil',
        ['100 ml St John’s wort oil', '10 g beeswax', 'a small pot'],
        ['Melt the wax in a water bath.', 'Stir in the oil and pour straight into the pot.', 'Let it set and keep it somewhere cool. Use on dry, cracked skin.']),
    ],
  },

  stovik: {
    jakTrhat: 'Take young leaves, old ones are tough and very sour.',
    vZime: 'It dies back into the soil and grows again in spring.',
    upozorneni:
      'Sorrel contains oxalic acid. Eat it in moderation and with dairy. If you have kidney stones or gout, better leave it out.',
    recepty: [
      r('Sorrel soup', '25 minutes', '4 servings', '2 handfuls',
        ['2 handfuls of sorrel', '3 potatoes', '1 onion', '1 l stock', '100 ml cream', '1 tbsp butter', 'salt'],
        ['Soften the onion in the butter, add the chopped potatoes and the stock.', 'Simmer for 15 minutes, then add the chopped sorrel. It turns brown, that is fine.', 'Blend and finish with cream.']),
      r('Spring salad with sorrel', '10 minutes', '2 servings', 'a handful',
        ['a head of lettuce', 'a handful of young sorrel', '1 apple', '2 tbsp oil', '1 tsp honey', 'salt'],
        ['Tear the lettuce and sorrel.', 'Add the thinly sliced apple.', 'Dress with the oil mixed with honey and salt. The sorrel replaces vinegar.']),
      r('Eggs with sour sorrel', '10 minutes', '2 servings', 'a handful',
        ['4 eggs', '1 tbsp butter', 'a handful of sorrel', '2 tbsp cream', 'salt'],
        ['Cut the sorrel into ribbons and let it wilt in the butter.', 'Pour in the eggs whisked with the cream.', 'Stir slowly until they set. Season.']),
    ],
  },

  ostropestrec: {
    jakTrhat: 'Harvest the seeds once the heads turn white and fluffy. Watch out for the spines and wear gloves.',
    vZime: 'Whole seeds keep for a year. Grind them only just before use.',
    upozorneni:
      'Milk thistle is not a cure for the liver. If you take medication (especially for diabetes or blood thinning), are allergic to the daisy family (chamomile, ragweed), or are pregnant or breastfeeding, ask a doctor.',
    recepty: [
      r('Harvesting the seeds', '20 minutes + a week of drying', '1 jar', '3–4 heads',
        ['3–4 faded flower heads', 'a paper bag', 'gloves'],
        ['Cut the heads when white fluff starts to come out of them.', 'Put them in a paper bag and let them dry for a week.', 'Shake out the seeds, blow away the fluff and store in a jar.']),
      r('Ground seeds in yoghurt', '2 minutes', '1 serving', '1 tsp of seeds',
        ['1 tsp milk thistle seeds', '1 yoghurt or a bowl of porridge', 'fruit'],
        ['Grind the seeds in a coffee grinder or crush them in a mortar.', 'Stir them straight into the yoghurt or porridge.', 'They taste nutty and slightly bitter.'],
        'The active substances dissolve better in fat than in water, which is why yoghurt works well.'),
      r('Seed tea', '25 minutes', '1 mug', '1 tsp of seeds',
        ['1 tsp crushed seeds (about 3 g)', '250 ml water'],
        ['Crush the seeds just before cooking.', 'Cover with water and simmer gently for 5–10 minutes.', 'Leave for 15 minutes, strain and drink over the day.']),
    ],
  },

  cola: {
    jakTrhat: 'Cut one young sprig from the edge of the shrub.',
    vZime: 'The shrub overwinters outside and leafs out again in spring.',
    upozorneni:
      'Cola wormwood is a kind of southernwood and contains a little thujone. One sprig per jug is plenty. Not when pregnant and not every day.',
    recepty: [
      r('Lemonade that smells of cola', '10 minutes + 1 hour in the fridge', '1 litre', '1 sprig',
        ['1 sprig of cola wormwood', '1 lemon', '2 tbsp cane sugar', '1 l sparkling water', 'ice'],
        ['Dissolve the sugar in a little hot water and add the bruised sprig.', 'Add the sliced lemon and top up with sparkling water.', 'Leave in the fridge for an hour and take the sprig out.']),
      r('Oranges with cola wormwood', '10 minutes', '2 servings', 'a few leaves',
        ['2 oranges', 'a few cola wormwood leaves', '1 tsp honey'],
        ['Peel the oranges and slice them into rounds.', 'Chop the leaves as finely as you can.', 'Sprinkle over the oranges and drizzle with honey. Just a few are enough.']),
    ],
  },

  pelynek: {
    jakTrhat: 'Cut the upper part of the flowering stems in July and August.',
    vZime: 'The dried herb keeps for a year, the tincture for several years.',
    upozorneni:
      'Wormwood contains thujone, which is poisonous in larger amounts. Take the tincture for 2 weeks at most and never more than stated. Not for children and teenagers under 18, pregnant or breastfeeding women, or people with epilepsy, liver disease or stomach ulcers. If your symptoms continue, see a doctor.',
    recepty: [
      r('Wormwood tincture for digestion', '15 minutes + 2 weeks infusing', '1 bottle', '2 stems',
        ['20 g dried wormwood (about 2 flowering stems)', '100 ml alcohol (60–70 %, such as fruit brandy)', 'a dark dropper bottle'],
        ['Chop the herb and put it in a jar. Cover it with the alcohol (ratio 1 : 5).', 'Leave in the shade for 2 weeks and shake daily.', 'Strain through a cloth into the bottle and label it.', 'Dose: 10–20 drops in a glass of water 15 minutes before a meal, at most 3 times a day.'],
        'Traditionally taken for loss of appetite and a heavy stomach. It is very bitter, and that is the point.'),
      r('Wormwood spray against aphids and caterpillars', '10 minutes + a day of infusing', '1 watering can', '3 handfuls of herb',
        ['3 handfuls of fresh wormwood', '3 l water', 'a sprayer'],
        ['Chop the herb and cover with cold water.', 'Leave for a day and strain.', 'Dilute 1 : 3 and spray cabbages or currants. It deters cabbage white caterpillars and aphids.'],
        'Do not spray vegetables just before harvest, they would taste bitter.'),
    ],
  },

  brotan: {
    jakTrhat: 'Cut young sprigs from the edge of the shrub, all summer long.',
    vZime: 'Dried sprigs smell of lemon and camphor all year.',
    upozorneni: 'Southernwood contains thujone. Do not eat it or drink tea from it; use it only around the house and garden.',
    recepty: [
      r('Anti-moth sachet', '10 minutes + a week of drying', '3 sachets', '6 sprigs',
        ['6 sprigs of southernwood', 'a handful of lavender or cotton lavender (optional)', '3 cotton bags'],
        ['Dry the sprigs in the shade.', 'Crumble them, mix with the lavender and fill the bags.', 'Put them in the wardrobe with your jumpers. In French it is called garde-robe, guardian of the wardrobe.']),
      r('Sprigs against cabbage whites', '5 minutes', '1 bed', '10 sprigs',
        ['10 sprigs of southernwood'],
        ['Cut the sprigs and bruise them so they smell.', 'Lay them between cabbages or kohlrabi.', 'Replace them with fresh ones every week. The strong scent confuses butterflies looking for a place to lay eggs.']),
    ],
  },

  // ───────────── Planter 6: Flowering culinary herbs ─────────────

  materidouska: {
    jakTrhat: 'Snip the flowering tops with scissors and leave the roots in the soil.',
    vZime: 'Dried, it smells almost as good as fresh in tea.',
    recepty: [
      r('Wild thyme tea for a cough', '10 minutes', '1 mug', 'a handful of tops',
        ['a handful of flowering tops (or 1 tsp dried)', '250 ml water', 'honey'],
        ['Pour boiling water over the wild thyme and cover.', 'Strain after 10 minutes.', 'Sweeten with honey once it has cooled a little. Drink 2–3 times a day.']),
      r('Wild thyme syrup', '20 minutes + a day of infusing', '500 ml', '3 handfuls',
        ['3 handfuls of flowering tops', '500 ml water', '400 g sugar', '1 lemon'],
        ['Simmer the water with the sugar and lemon.', 'Take off the heat, add the wild thyme and leave for a day.', 'Strain into clean bottles. A teaspoon into tea or over pancakes.']),
    ],
  },

  materidouskac: {
    recepty: [
      r('Trout with lemon thyme', '30 minutes', '2 servings', '6 sprigs',
        ['2 trout', '6 sprigs of lemon thyme', '1 lemon', '2 tbsp butter', 'salt'],
        ['Salt the fish and fill the belly with the sprigs and lemon slices.', 'Brush with butter and wrap in baking paper.', 'Bake for 20 minutes at 200 °C.']),
    ],
  },

  oregano: {
    jakTrhat: 'Cut the top third of the stem, ideally before it flowers.',
    vZime: 'Dried oregano is more aromatic than fresh, use a third.',
    recepty: [
      r('Quick tomato sauce with oregano', '25 minutes', '4 servings', '3 stems',
        ['1 tin of peeled tomatoes', '1 onion', '2 cloves of garlic', '3 stems of oregano', '2 tbsp olive oil', 'salt, a pinch of sugar'],
        ['Fry the onion and garlic in the oil.', 'Add the tomatoes and the stripped oregano.', 'Simmer for 15 minutes and season with salt and sugar. Great for pasta and pizza.']),
      r('Greek salad', '15 minutes', '2 servings', '2 stems',
        ['2 tomatoes', '1 cucumber', '1 pepper', '1/2 red onion', '100 g feta', 'olives', '2 stems of oregano', 'olive oil'],
        ['Cut the vegetables into chunky pieces.', 'Lay a whole slab of feta and the olives on top.', 'Drizzle with oil and sprinkle with stripped oregano.']),
      r('Baked feta with oregano', '20 minutes', '2 servings', '2 stems',
        ['1 pack of feta', 'a handful of cherry tomatoes', '2 stems of oregano', '1 tbsp honey', 'olive oil'],
        ['Put the feta in a baking dish and surround it with tomatoes.', 'Drizzle with oil and honey and sprinkle with oregano.', 'Bake for 15 minutes at 200 °C. Serve with bread.']),
      r('Dried oregano', '5 minutes + 2 weeks drying', '1 jar', 'a bunch',
        ['a bunch of oregano just before flowering', 'string'],
        ['Tie the stems together and hang them upside down in a dry, shady place.', 'After 2 weeks, strip off the leaves.', 'Store in a jar. Rub it between your fingers to release the scent.']),
    ],
  },

  fenykl: {
    jakTrhat: 'Cut the fine fronds from a side branch.',
    vZime: 'Freeze the fronds and let the seeds dry for tea.',
    recepty: [
      r('Fish baked on fennel fronds', '25 minutes', '2 servings', 'a big handful of fronds',
        ['2 white fish fillets', 'a big handful of fennel fronds', '1 lemon', 'olive oil', 'salt'],
        ['Lay the fronds on a baking tray like a cushion.', 'Put the salted fish on top with lemon slices and drizzle with oil.', 'Bake for 15 minutes at 200 °C.']),
      r('Apple and fennel slaw', '10 minutes', '2 servings', 'a handful of fronds',
        ['2 tart apples', '1/4 cabbage', 'a handful of fennel fronds', '2 tbsp yoghurt', '1 tsp mustard', 'salt'],
        ['Cut the apples and cabbage into thin strips.', 'Mix with the yoghurt, mustard and salt.', 'Sprinkle with the chopped fronds.']),
      r('Fennel seed tea', '15 minutes', '1 mug', '1 tsp of seeds',
        ['1 tsp fennel seeds', '250 ml water'],
        ['Crush the seeds just before use.', 'Pour boiling water over them and leave covered for 10 minutes.', 'Strain. It helps with bloating after a meal.'],
        'Give it to small children or take it in pregnancy only after asking a doctor.'),
    ],
  },

  kopr: {
    jakTrhat: 'Snip the fine side fronds and leave the main stem.',
    vZime: 'From the freezer it tastes almost like fresh.',
    recepty: [
      r('Czech dill sauce', '30 minutes', '4 servings', 'a big handful',
        ['500 ml milk', '200 ml cream', '2 tbsp butter', '2 tbsp plain flour', 'a big handful of dill', '1 tbsp vinegar', 'sugar, salt'],
        ['Make a light roux with the butter and flour and whisk in the milk.', 'Simmer for 15 minutes, stirring, then add the cream.', 'Stir in the chopped dill and season with vinegar, sugar and salt. Serve with an egg and potatoes.']),
      r('Cucumber salad with dill', '10 minutes', '4 servings', 'a handful',
        ['2 cucumbers', 'a handful of dill', '3 tbsp sour cream', '1 tbsp vinegar', 'salt, pepper'],
        ['Slice the cucumbers into thin rounds and salt them.', 'After 10 minutes, pour off the liquid.', 'Mix with the sour cream, vinegar and dill.']),
      r('Tzatziki', '15 minutes', '4 servings', 'a small handful',
        ['400 g Greek yoghurt', '1 cucumber', '2 cloves of garlic', 'a small handful of dill', '1 tbsp olive oil', 'salt'],
        ['Grate the cucumber coarsely and squeeze out the water.', 'Mix with the yoghurt, garlic, oil and dill.', 'Season and let it rest for a while.']),
      r('Quick dill pickles', '20 minutes + 2 days', '1 large jar', '3 dill heads',
        ['1 kg pickling cucumbers', '3 dill heads with fronds', '3 cloves of garlic', '1 l water', '1 tbsp salt', '100 ml vinegar', '1 tbsp sugar'],
        ['Pack the cucumbers into a jar with the dill and garlic.', 'Boil the water with the salt, sugar and vinegar and pour it over once cooled.', 'Close and leave in the fridge for 2 days. They keep for 2 weeks.']),
    ],
  },

  pazitka: {
    jakTrhat: 'Cut 3 cm above the soil, it grows back in a few weeks.',
    vZime: 'Sprinkle frozen chives straight onto food, dried ones have almost no taste.',
    recepty: [
      r('Bread with butter and chives', '5 minutes', '2 servings', 'a handful',
        ['2 slices of fresh bread', 'butter', 'a handful of chives', 'salt'],
        ['Spread the bread with a thick layer of butter.', 'Cover generously with snipped chives.', 'Add a little salt. Nothing beats it.']),
      r('Egg spread with chives', '15 minutes', '4 servings', 'a handful',
        ['4 hard-boiled eggs', '2 tbsp mayonnaise or quark', '1 tsp mustard', 'a handful of chives', 'salt, pepper'],
        ['Grate the eggs finely.', 'Mix with the mayonnaise and mustard.', 'Stir in the snipped chives and season.']),
      r('Chive butter', '10 minutes', '1 roll', 'a handful',
        ['125 g soft butter', 'a handful of chives', 'a pinch of salt'],
        ['Snip the chives finely.', 'Mix into the butter with the salt.', 'Roll up in paper and let it set. Put a slice on potatoes or a steak.']),
      r('Chive blossom vinegar', '5 minutes + 2 weeks', '250 ml', '15 flowers',
        ['15 purple chive flowers', '250 ml white wine vinegar'],
        ['Rinse the flowers and put them in a clean jar.', 'Cover with vinegar and leave in the shade for 2 weeks.', 'The vinegar turns pink and smells gently of onion. Strain and use in salads.']),
    ],
  },
};
