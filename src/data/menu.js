export const MENU_SECTIONS = [
  { id: 'tapas', ca: 'Tapes per compartir', es: 'Tapas para compartir', en: 'Tapas to Share' },
  { id: 'cold', ca: 'Entrants Freds', es: 'Entrantes Fríos', en: 'Cold Starters' },
  { id: 'hot', ca: 'Entrants Calents', es: 'Entrantes Calientes', en: 'Hot Starters' },
  { id: 'green', ca: 'Propostes Verdes', es: 'Propuestas Verdes', en: 'Green Selections' },
  { id: 'meats', ca: 'Carns', es: 'Carnes', en: 'Meats' },
  { id: 'sea', ca: 'Mar', es: 'Mar', en: 'From the Sea' },
  { id: 'desserts', ca: 'Toc dolç', es: 'Toque Dulce', en: 'Sweet Finish' },
];

export const ALLERGEN_LABELS = {
  gluten: { ca: 'Gluten', es: 'Gluten', en: 'Gluten' },
  crust: { ca: 'Crustacis', es: 'Crustáceos', en: 'Crustaceans' },
  egg: { ca: 'Ou', es: 'Huevo', en: 'Egg' },
  fish: { ca: 'Peix', es: 'Pescado', en: 'Fish' },
  peanut: { ca: 'Cacauet', es: 'Cacahuete', en: 'Peanuts' },
  soy: { ca: 'Soja', es: 'Soja', en: 'Soy' },
  dairy: { ca: 'Làctics', es: 'Lácteos', en: 'Dairy' },
  nuts: { ca: 'Fruits de closca', es: 'Frutos de cáscara', en: 'Tree nuts' },
  celery: { ca: 'Api', es: 'Apio', en: 'Celery' },
  mustard: { ca: 'Mostassa', es: 'Mostaza', en: 'Mustard' },
  sesame: { ca: 'Sèsam', es: 'Sésamo', en: 'Sesame' },
  sulfites: { ca: 'Sulfits', es: 'Sulfitos', en: 'Sulfites' },
  mollusks: { ca: 'Mol·luscs', es: 'Moluscos', en: 'Mollusks' },
};

export const MENU_ITEMS = [
  // Tapes per compartir
  {
    cat: 'tapas',
    price: '6,50 €',
    allergens: ['gluten', 'egg', 'mustard'],
    tags: ['V', 'CHEF'],
    name: {
      ca: 'Braves “La Seda” amb emulsió de nyora',
      es: 'Bravas “La Seda” con emulsión de ñora',
      en: '“La Seda” Patatas Bravas with Ñora Emulsion',
    },
  },
  {
    cat: 'tapas',
    price: '7,00 €',
    allergens: ['gluten', 'sulfites', 'dairy'],
    tags: [],
    name: {
      ca: 'Patates amb pulled pork, alioli i parmesà',
      es: 'Patatas con pulled pork, alioli y parmesano',
      en: 'Potatoes with Pulled Pork, Alioli & Parmesan',
    },
  },
  {
    cat: 'tapas',
    price: '9,00 €',
    allergens: ['gluten', 'egg', 'dairy', 'sulfites', 'celery'],
    tags: ['CHEF'],
    name: {
      ca: 'Patates amb ou poché, tòfona i pernil ibèric',
      es: 'Patatas con huevo poché, trufa y jamón ibérico',
      en: 'Potatoes with Poached Egg, Truffle & Iberian Ham',
    },
  },
  {
    cat: 'tapas',
    price: '8,00 €',
    allergens: ['gluten', 'crust', 'egg'],
    tags: [],
    name: {
      ca: 'Gamba cristall “Brava”',
      es: 'Gamba cristal “Brava”',
      en: 'Crispy Crystal Prawns “Brava”',
    },
  },
  {
    cat: 'tapas',
    price: '8,50 €',
    allergens: ['gluten', 'egg'],
    tags: [],
    name: {
      ca: 'Torreznos casolans amb maionesa de Sriracha',
      es: 'Torreznos caseros con mayonesa de Sriracha',
      en: 'Homemade Crispy Pork Belly with Sriracha Mayo',
    },
  },
  {
    cat: 'tapas',
    price: '3,00 € / u.',
    allergens: ['gluten', 'egg', 'celery', 'sulfites'],
    tags: [],
    name: {
      ca: 'Croquetes casolanes de galta 100%',
      es: 'Croquetas caseras de carrillera 100%',
      en: 'Homemade Braised Cheek Croquettes',
    },
  },
  {
    cat: 'tapas',
    price: '2,50 € / u.',
    allergens: ['gluten', 'egg', 'dairy'],
    tags: [],
    name: {
      ca: 'Croquetes cremoses de pernil ibèric',
      es: 'Croquetas cremosas de jamón ibérico',
      en: 'Creamy Iberian Ham Croquettes',
    },
  },
  {
    cat: 'tapas',
    price: '9,50 €',
    allergens: ['fish'],
    tags: ['GF'],
    name: {
      ca: 'Bunyols de bacallà (4 u.)',
      es: 'Buñuelos de bacalao (4 u.)',
      en: 'Salt Cod Fritters (4 pcs)',
    },
  },
  {
    cat: 'tapas',
    price: '10,00 €',
    allergens: ['gluten', 'mollusks', 'egg'],
    tags: [],
    name: {
      ca: 'Calamars a l’andalusa amb maio de yuzu',
      es: 'Calamares a la andaluza con mayo de yuzu',
      en: 'Andalusian Fried Squid with Yuzu Mayo',
    },
  },
  {
    cat: 'tapas',
    price: '7,00 €',
    allergens: ['gluten', 'dairy', 'egg'],
    tags: [],
    name: {
      ca: 'Mini burger de vedella madurada i formatge brie (2 u.)',
      es: 'Mini burger de ternera madurada y queso brie (2 u.)',
      en: 'Dry-Aged Beef & Brie Mini Burgers (2 pcs)',
    },
  },
  {
    cat: 'tapas',
    price: '7,50 €',
    allergens: ['gluten', 'egg', 'soy'],
    tags: [],
    name: {
      ca: 'Gyozes casolanes',
      es: 'Gyozas caseras',
      en: 'Homemade Gyozas',
    },
  },
  {
    cat: 'tapas',
    price: '9,00 €',
    allergens: ['gluten', 'soy', 'dairy'],
    tags: [],
    name: {
      ca: 'Fingers de pollastre amb salsa coreana',
      es: 'Fingers de pollo con salsa coreana',
      en: 'Chicken Fingers with Korean Sauce',
    },
  },
  {
    cat: 'tapas',
    price: '12,50 €',
    allergens: ['gluten', 'egg', 'dairy', 'fish', 'mollusks'],
    tags: [],
    name: {
      ca: 'Caçó en adob a l’andalusa',
      es: 'Cazón en adobo a la andaluza',
      en: 'Andalusian Marinated Fried Dogfish',
    },
  },
  {
    cat: 'tapas',
    price: '8,50 €',
    allergens: ['gluten', 'mollusks', 'fish', 'sulfites', 'celery'],
    tags: ['V'],
    name: {
      ca: 'Xips d’albergínia amb mel trufada',
      es: 'Chips de berenjena con miel trufada',
      en: 'Crispy Aubergine Chips with Truffle Honey',
    },
  },
  {
    cat: 'tapas',
    price: '10,50 €',
    allergens: ['dairy', 'sulfites'],
    tags: ['GF'],
    name: {
      ca: 'Natxos amb pulled pork, guacamole, pico de gallo i parmesà',
      es: 'Nachos con pulled pork, guacamole, pico de gallo y parmesano',
      en: 'Nachos with Pulled Pork, Guacamole, Pico de Gallo & Parmesan',
    },
  },
  {
    cat: 'tapas',
    price: '8,00 €',
    allergens: ['gluten', 'crust'],
    tags: [],
    name: {
      ca: 'Torpedes de gambes amb salsa coreana',
      es: 'Torpedos de gambas con salsa coreana',
      en: 'Crispy Prawn Torpedoes with Korean Sauce',
    },
  },
  {
    cat: 'tapas',
    price: '8,50 €',
    allergens: ['gluten'],
    tags: ['V'],
    name: {
      ca: 'Verdures en tempura',
      es: 'Verduras en tempura',
      en: 'Seasonal Vegetable Tempura',
    },
  },

  // Entrants Freds
  {
    cat: 'cold',
    price: '15,00 €',
    allergens: ['gluten'],
    tags: [],
    name: {
      ca: 'Pernil ibèric de cebo de camp amb coca de vidre',
      es: 'Jamón ibérico de cebo de campo con pan de cristal',
      en: 'Free-Range Iberian Ham with Crystal Bread',
    },
  },
  {
    cat: 'cold',
    price: '14,50 €',
    allergens: [],
    tags: ['GF'],
    name: {
      ca: 'Carpaccio de picaña de vaca madurada',
      es: 'Carpaccio de picaña de vaca madurada',
      en: 'Dry-Aged Beef Picanha Carpaccio',
    },
  },
  {
    cat: 'cold',
    price: '14,50 €',
    allergens: ['gluten', 'egg', 'mustard'],
    tags: ['CHEF'],
    name: {
      ca: 'Steak tàrtar clàssic',
      es: 'Steak tartar clásico',
      en: 'Classic Beef Steak Tartare',
    },
  },
  {
    cat: 'cold',
    price: '10,95 €',
    allergens: ['gluten', 'soy', 'fish', 'sesame'],
    tags: ['CHEF'],
    name: {
      ca: 'Tàrtar de salmó flamejat amb guacamole',
      es: 'Tartar de salmón flambeado con guacamole',
      en: 'Torched Salmon Tartare with Guacamole',
    },
  },
  {
    cat: 'cold',
    price: '14,50 €',
    allergens: ['soy', 'fish', 'sesame'],
    tags: ['GF', 'CHEF'],
    name: {
      ca: 'Daus de tonyina amb wakame, edamame i alga nori',
      es: 'Dados de atún con wakame, edamame y alga nori',
      en: 'Tuna Cubes with Wakame, Edamame & Nori',
    },
  },

  // Entrants Calents
  {
    cat: 'hot',
    price: '13,50 €',
    allergens: ['gluten', 'dairy', 'sulfites'],
    tags: ['CHEF'],
    name: {
      ca: 'Raviolis de vedella rostida amb reducció de xuleton de vaca madurada',
      es: 'Raviolis de ternera asada con reducción de chuletón de vaca madurada',
      en: 'Roast Veal Ravioli with Dry-Aged Ribeye Reduction',
    },
  },
  {
    cat: 'hot',
    price: '10,95 €',
    allergens: ['dairy', 'sulfites'],
    tags: [],
    name: {
      ca: 'Macarrons a la bolonyesa “La Seda”',
      es: 'Macarrones a la boloñesa “La Seda”',
      en: '“La Seda” Bolognese Rigatoni',
    },
  },
  {
    cat: 'hot',
    price: '11,50 €',
    allergens: ['gluten', 'dairy', 'sulfites', 'soy', 'nuts', 'sesame'],
    tags: ['V', 'CHEF'],
    name: {
      ca: 'Moniato al forn amb stracciatella de burrata, avellanes i parmesà',
      es: 'Boniato al horno con stracciatella de burrata, avellanas y parmesano',
      en: 'Roasted Sweet Potato with Burrata Stracciatella, Hazelnuts & Parmesan',
    },
  },
  {
    cat: 'hot',
    price: '10,50 €',
    allergens: ['mollusks'],
    tags: ['GF'],
    name: {
      ca: 'Vieires a la planxa',
      es: 'Vieiras a la plancha',
      en: 'Pan-Seared Scallops',
    },
  },

  // Propostes Verdes
  {
    cat: 'green',
    price: '8,50 €',
    allergens: ['fish'],
    tags: ['GF'],
    name: {
      ca: 'Amanida verda de temporada',
      es: 'Ensalada verde de temporada',
      en: 'Seasonal Green Salad',
    },
  },
  {
    cat: 'green',
    price: '13,50 €',
    allergens: ['dairy', 'sesame'],
    tags: ['V', 'GF', 'CHEF'],
    name: {
      ca: 'Tomàquets, burrata cremosa i pesto d’alfàbrega',
      es: 'Tomates, burrata cremosa y pesto de albahaca',
      en: 'Heirloom Tomatoes, Creamy Burrata & Basil Pesto',
    },
  },
  {
    cat: 'green',
    price: '10,95 €',
    allergens: ['dairy', 'sesame'],
    tags: ['V', 'GF'],
    name: {
      ca: 'Amanida de formatge de cabra i fruits vermells',
      es: 'Ensalada de queso de cabra y frutos rojos',
      en: 'Goat Cheese & Red Berry Salad',
    },
  },
  {
    cat: 'green',
    price: '10,50 €',
    allergens: ['gluten', 'egg', 'crust', 'fish'],
    tags: [],
    name: {
      ca: 'Ensaladilla russa amb gamba arrebossada i tostades casolanes',
      es: 'Ensaladilla rusa con gamba rebozada y tostadas caseras',
      en: 'Russian Salad with Crispy Prawn & Homemade Toast',
    },
  },
  {
    cat: 'green',
    price: '8,90 €',
    allergens: ['gluten', 'dairy', 'sesame'],
    tags: ['V'],
    name: {
      ca: 'Coca d’escalivada amb ceba caramel·litzada i formatge de cabra',
      es: 'Coca de escalivada con cebolla caramelizada y queso de cabra',
      en: 'Roasted Vegetable Flatbread with Caramelized Onion & Goat Cheese',
    },
  },

  // Carns
  {
    cat: 'meats',
    price: '25,95 €',
    allergens: [],
    tags: ['GF', 'CHEF'],
    name: {
      ca: 'Entrecot amb os de vaca madurada 60 dies (350g)',
      es: 'Entrecot con hueso de vaca madurada 60 días (350g)',
      en: '60-Day Dry-Aged Bone-In Ribeye (350g)',
    },
  },
  {
    cat: 'meats',
    price: '19,50 €',
    allergens: [],
    tags: ['GF'],
    name: {
      ca: 'Secret ibèric a la brasa',
      es: 'Secreto ibérico a la brasa',
      en: 'Char-Grilled Iberian Pork Secreto',
    },
  },
  {
    cat: 'meats',
    price: '18,50 €',
    allergens: [],
    tags: ['GF'],
    name: {
      ca: 'Llangardaix ibèric a la brasa',
      es: 'Lagarto ibérico a la brasa',
      en: 'Char-Grilled Iberian Pork Lagarto',
    },
  },
  {
    cat: 'meats',
    price: '19,50 €',
    allergens: [],
    tags: ['GF'],
    name: {
      ca: 'Ploma ibèrica a la brasa',
      es: 'Pluma ibérica a la brasa',
      en: 'Char-Grilled Iberian Pork Pluma',
    },
  },
  {
    cat: 'meats',
    price: '20,50 €',
    allergens: ['dairy'],
    tags: ['GF'],
    name: {
      ca: 'Magret d’ànec francès amb parmentier de moniato',
      es: 'Magret de pato francés con parmentier de boniato',
      en: 'French Duck Magret with Sweet Potato Parmentier',
    },
  },
  {
    cat: 'meats',
    price: '22,50 €',
    allergens: ['sulfites', 'dairy'],
    tags: ['GF', 'CHEF'],
    name: {
      ca: 'Galta de Black Angus a baixa temperatura',
      es: 'Carrillera de Black Angus a baja temperatura',
      en: 'Slow-Cooked Black Angus Beef Cheek',
    },
  },
  {
    cat: 'meats',
    price: '22,50 €',
    allergens: ['sulfites', 'dairy'],
    tags: ['GF'],
    name: {
      ca: 'Cua de bou estofada a baixa temperatura',
      es: 'Rabo de toro estofado a baja temperatura',
      en: 'Slow-Braised Oxtail',
    },
  },
  {
    cat: 'meats',
    price: '19,50 €',
    allergens: ['sulfites', 'sesame'],
    tags: ['GF', 'CHEF'],
    name: {
      ca: 'Costellam glacejat “La Seda”',
      es: 'Costillar glaseado “La Seda”',
      en: '“La Seda” Glazed Pork Ribs',
    },
  },
  {
    cat: 'meats',
    price: '17,00 €',
    allergens: ['gluten', 'sulfites', 'nuts'],
    tags: [],
    name: {
      ca: 'Fricandó de vedella',
      es: 'Fricandó de ternera',
      en: 'Traditional Catalan Veal Fricandó',
    },
  },
  {
    cat: 'meats',
    price: '72 € / 1kg · 41 € / 500g',
    allergens: [],
    tags: ['GF', 'CHEF'],
    name: {
      ca: 'Xuletó de vaca Simmental madurada 60 dies',
      es: 'Chuletón de vaca Simmental madurada 60 días',
      en: '60-Day Dry-Aged Simmental Prime Rib',
    },
  },

  // Mar
  {
    cat: 'sea',
    price: '18,00 €',
    allergens: ['dairy', 'fish'],
    tags: ['GF'],
    name: {
      ca: 'Salmó a la planxa amb espàrrecs',
      es: 'Salmón a la plancha con espárragos',
      en: 'Grilled Salmon with Green Asparagus',
    },
  },
  {
    cat: 'sea',
    price: '18,50 €',
    allergens: ['mollusks', 'dairy'],
    tags: ['GF', 'CHEF'],
    name: {
      ca: 'Pop a la brasa amb parmentier de patata i oli de “La Vera”',
      es: 'Pulpo a la brasa con parmentier de patata y aceite de “La Vera”',
      en: 'Char-Grilled Octopus with Potato Parmentier & Smoked Paprika Oil',
    },
  },
  {
    cat: 'sea',
    price: '19,00 €',
    allergens: ['egg', 'fish'],
    tags: ['GF'],
    name: {
      ca: 'Bacallà amb allioli gratinat i samfaina',
      es: 'Bacalao con alioli gratinado y samfaina',
      en: 'Baked Cod with Gratinated Alioli & Catalan Ratatouille',
    },
  },
  {
    cat: 'sea',
    price: '26,50 €',
    allergens: ['dairy', 'fish'],
    tags: ['GF', 'CHEF'],
    name: {
      ca: 'Xuletó de turbot a la donostiarra de yuzu amb parmentier de patata',
      es: 'Chuletón de rodaballo a la donostiarra de yuzu con parmentier de patata',
      en: 'Turbot Chop Donostiarra-Style with Yuzu & Potato Parmentier',
    },
  },

  // Toc dolç
  {
    cat: 'desserts',
    price: '5,50 €',
    allergens: ['egg', 'dairy'],
    tags: ['V', 'GF'],
    name: {
      ca: 'Pastís de formatge cremós',
      es: 'Tarta de queso cremosa',
      en: 'Creamy Baked Cheesecake',
    },
  },
  {
    cat: 'desserts',
    price: '6,50 €',
    allergens: ['egg', 'dairy'],
    tags: ['V', 'GF'],
    name: {
      ca: 'Pastís de formatge amb dolç de llet',
      es: 'Tarta de queso con dulce de leche',
      en: 'Dulce de Leche Cheesecake',
    },
  },
  {
    cat: 'desserts',
    price: '8,50 €',
    allergens: ['egg', 'dairy', 'nuts', 'peanut'],
    tags: ['V', 'GF', 'CHEF'],
    name: {
      ca: 'Pastís de formatge de festuc sicilià',
      es: 'Tarta de queso de pistacho siciliano',
      en: 'Sicilian Pistachio Cheesecake',
    },
  },
  {
    cat: 'desserts',
    price: '7,50 €',
    allergens: ['gluten', 'dairy', 'egg'],
    tags: ['V'],
    name: {
      ca: 'Cheesecake de maracujà i mango',
      es: 'Cheesecake de maracuyá y mango',
      en: 'Passion Fruit & Mango Cheesecake',
    },
  },
  {
    cat: 'desserts',
    price: '8,50 €',
    allergens: ['gluten', 'egg', 'dairy'],
    tags: ['V'],
    name: {
      ca: 'Coulant de xocolata casolà amb gelat de vainilla',
      es: 'Coulant de chocolate casero con helado de vainilla',
      en: 'Homemade Chocolate Lava Cake with Vanilla Ice Cream',
    },
  },
  {
    cat: 'desserts',
    price: '5,90 €',
    allergens: ['gluten', 'egg', 'dairy'],
    tags: ['V'],
    name: {
      ca: 'Tiramisú de Nutella',
      es: 'Tiramisú de Nutella',
      en: 'Nutella Tiramisu',
    },
  },
  {
    cat: 'desserts',
    price: '7,50 €',
    allergens: ['gluten', 'dairy'],
    tags: ['V', 'CHEF'],
    name: {
      ca: 'Milfulls “La Seda”',
      es: 'Milhojas “La Seda”',
      en: '“La Seda” Mille-Feuille',
    },
  },
  {
    cat: 'desserts',
    price: '2,00 €',
    allergens: [],
    tags: ['V', 'GF'],
    name: {
      ca: 'Selecció de sorbets',
      es: 'Selección de sorbetes',
      en: 'Selection of Sorbets',
    },
  },
  {
    cat: 'desserts',
    price: '2,50 € / 3,00 €',
    allergens: ['dairy'],
    tags: ['V', 'GF'],
    name: {
      ca: 'Selecció de gelats',
      es: 'Selección de helados',
      en: 'Selection of Ice Creams',
    },
  },
];
