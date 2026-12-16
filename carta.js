// Un único precio en euros por producto. Orden de los textos: español, inglés y francés.
// "notes" reproduce las menciones de la carta. No equivale a una lista completa de ingredientes.
const notes = {
  sulfites: ['sulfitos', 'sulphites', 'sulfites'],
  fish: ['pescado', 'fish', 'poisson'],
  lactose: ['lactosa', 'lactose', 'lactose'],
  gluten: ['gluten', 'gluten', 'gluten'],
  egg: ['huevo', 'egg', 'œuf'],
  soy: ['soja', 'soya', 'soja'],
  pork: ['cerdo', 'pork', 'porc'],
  milk: ['leche', 'milk', 'lait'],
  sesame: ['sésamo', 'sesame', 'sésame'],
  protein: ['proteína de la leche', 'milk protein', 'protéines de lait'],
  traces: ['puede contener proteína de la leche', 'may contain milk protein', 'peut contenir des protéines de lait']
};

const two = ['2 unidades', '2 pieces', '2 pièces'];
const categories = [
  {
    id: 'empezar',
    title: ['Para empezar', 'To start', 'Pour commencer'],
    items: [
      {
        name: ['Gilda de anchoa', 'Gilda · anchovy skewer', 'Gilda · brochette à l’anchois'],
        portion: two, price: 4.40, notes: ['sulfites', 'fish']
      },
      {
        name: ['Gilda de boquerón', 'Gilda · white anchovy skewer', 'Gilda · brochette à l’anchois blanc'],
        portion: two, price: 4.40, notes: ['sulfites', 'fish']
      },
      {
        name: ['Anchoa «00» cantábrica', 'Cantabrian “00” anchovy', 'Anchois « 00 » de Cantabrie'],
        description: ['Mantequilla París y pan brioche tostado', 'Paris butter and toasted brioche', 'Beurre Paris et brioche grillée'],
        portion: two, price: 6, notes: ['sulfites', 'fish', 'lactose', 'gluten', 'egg']
      },
      {
        name: ['Sardina ahumada', 'Smoked sardine', 'Sardine fumée'],
        description: ['Pan de focaccia, crema de calabaza y alcaparras', 'Focaccia, pumpkin cream and capers', 'Focaccia, crème de courge et câpres'],
        price: 5.50, notes: ['sulfites', 'fish', 'lactose', 'gluten', 'egg']
      }
    ]
  },
  {
    id: 'panes',
    title: ['Panes y montaditos', 'Breads & small sandwiches', 'Pains et petits sandwichs'],
    items: [
      {
        name: ['Montadito de pringá', 'Pringá · slow-cooked meat sandwich', 'Pringá · petit pain aux viandes mijotées'],
        price: 4.10, notes: ['gluten', 'lactose', 'egg', 'soy', 'pork']
      },
      {
        name: ['Montadito de chorizo picante y miel', 'Spicy chorizo and honey sandwich', 'Petit pain au chorizo piquant et au miel'],
        price: 4, notes: ['gluten', 'sulfites', 'lactose', 'pork']
      },
      {
        name: ['Mini serranito', 'Mini serranito · pork sandwich', 'Mini serranito · sandwich au porc'],
        price: 4, notes: ['gluten', 'pork', 'lactose', 'egg']
      },
      {
        name: ['Montadito del chef', 'Chef’s sandwich', 'Petit pain du chef'],
        description: ['Carne mechá, mayonesa del chef, mostaza y pepinillos', 'Slow-roasted pork, chef’s mayonnaise, mustard and pickles', 'Porc rôti, mayonnaise du chef, moutarde et cornichons'],
        price: 4.10, notes: ['pork', 'sulfites', 'gluten'], check: true
      },
      {
        name: ['Montadito de tortilla con salsa al whisky', 'Spanish omelette sandwich with whisky sauce', 'Petit pain à la tortilla et sauce au whisky'],
        price: 4, notes: ['gluten', 'egg', 'milk', 'soy']
      },
      {
        name: ['Montadito de pollo al curry con alioli', 'Curried chicken and aioli sandwich', 'Petit pain au poulet au curry et à l’aïoli'],
        price: 4.10, notes: ['gluten', 'sulfites', 'egg', 'milk']
      },
      {
        name: ['Brioche de carrillada', 'Pork cheek brioche', 'Brioche à la joue de porc'],
        description: ['Mayonesa trufada y cebolla encurtida', 'Truffle mayonnaise and pickled onion', 'Mayonnaise à la truffe et oignon mariné'],
        price: 4.70, notes: ['pork', 'sulfites'], check: true, photo: 'brioche', photoPending: true
      }
    ]
  },
  {
    id: 'sierra',
    title: ['A cuchillo · De la sierra', 'Cured meats & cheeses', 'Charcuteries et fromages'],
    items: [
      {
        name: ['Chicharrón de Cádiz', 'Chicharrón de Cádiz · sliced pork belly', 'Chicharrón de Cádiz · poitrine de porc en tranches'],
        description: ['Con lima y ají molido', 'With lime and ground chilli', 'Au citron vert et au piment moulu'],
        price: 4.50, notes: ['sesame', 'soy', 'pork', 'traces'], photo: 'chicharron'
      },
      {
        name: ['Caña de lomo 100 % bellota', 'Cured loin of acorn-fed pork', 'Filet de porc séché, nourri aux glands'],
        portion: '30 g', price: 3.50, notes: ['traces', 'soy', 'pork']
      },
      {
        name: ['Chorizo picante', 'Spicy chorizo', 'Chorizo piquant'],
        portion: '50 g', price: 3, notes: ['traces', 'soy', 'sulfites', 'pork']
      },
      {
        name: ['Salchichón de bellota', 'Salchichón · acorn-fed pork sausage', 'Salchichón · saucisson de porc nourri aux glands'],
        portion: '50 g', price: 3.20, notes: ['traces', 'soy', 'sulfites', 'pork']
      },
      {
        name: ['Queso Payoyo', 'Payoyo cheese', 'Fromage Payoyo'],
        portion: '40 g', price: 3.50, notes: ['lactose']
      },
      {
        name: ['Queso manchego semicurado', 'Semi-cured Manchego cheese', 'Manchego mi-affiné'],
        portion: '40 g', price: 3, notes: ['lactose']
      },
      {
        name: ['Queso de oveja semicurado', 'Semi-cured sheep’s cheese', 'Fromage de brebis mi-affiné'],
        portion: '40 g', price: 3, notes: ['lactose']
      },
      {
        name: ['Tabla ibérica', 'Iberian cured meat board', 'Planche de charcuteries ibériques'],
        portion: '100 g', price: 8, notes: ['sulfites', 'soy', 'pork', 'traces']
      },
      {
        name: ['Tabla de quesos con mermelada de higos', 'Cheese board with fig jam', 'Planche de fromages à la confiture de figues'],
        portion: '100 g', price: 7.50, notes: ['lactose']
      },
      {
        name: ['Tabla de quesos e ibéricos', 'Cheese and Iberian cured meat board', 'Planche de fromages et charcuteries ibériques'],
        description: ['Picos, mermelada de higos, miel y almendra frita', 'Breadsticks, fig jam, honey and fried almonds', 'Gressins, confiture de figues, miel et amandes frites'],
        portion: ['100 g de queso y 100 g de chacinas', '100 g cheese and 100 g cured meats', '100 g de fromage et 100 g de charcuterie'],
        price: 17.50, notes: ['soy', 'gluten'], check: true
      }
    ]
  },
  {
    id: 'vitrina',
    title: ['De nuestra vitrina', 'From the deli counter', 'Côté vitrine'],
    items: [
      {
        name: ['Ensalada de tomate, queso de cabra y fruta de temporada', 'Tomato, goat’s cheese and seasonal fruit salad', 'Salade de tomates, chèvre et fruits de saison'],
        price: 7, notes: ['sulfites', 'lactose']
      },
      {
        name: ['Tomate aliñado con melva', 'Dressed tomatoes with frigate tuna', 'Tomates assaisonnées à la bonite'],
        price: 4.50, notes: ['sulfites', 'fish']
      },
      {
        name: ['Ensaladilla rusa', 'Ensaladilla rusa · Spanish potato salad', 'Ensaladilla rusa · salade de pommes de terre'],
        price: 4, notes: ['egg', 'soy'], photo: 'ensaladilla'
      },
      {
        name: ['Patatas aliñás con melva canutera', 'Papas aliñás · dressed potatoes with frigate tuna', 'Papas aliñás · pommes de terre assaisonnées à la bonite'],
        portion: 'Tapa', price: 4, notes: ['fish'], photo: 'papas'
      }
    ]
  },
  {
    id: 'perol',
    title: ['Del perol a la mesa', 'From the pot', 'De la marmite à la table'],
    items: [
      {
        name: ['Espinacas con garbanzos', 'Spinach with chickpeas', 'Épinards aux pois chiches'],
        price: 5, notes: ['gluten', 'sulfites']
      },
      {
        name: ['Tortilla de patatas', 'Tortilla · Spanish potato omelette', 'Tortilla de pommes de terre'],
        price: 3.50, notes: ['egg', 'protein', 'soy']
      },
      {
        name: ['Carrillá ibérica con chips de batata mix', 'Iberian pork cheek with mixed sweet potato crisps', 'Joue de porc ibérique et assortiment de chips de patate douce'],
        price: 8, notes: ['sulfites']
      }
    ]
  },
  {
    id: 'bebidas',
    title: ['Bebidas', 'Drinks', 'Boissons'],
    items: [
      { name: ['Cerveza cortada', 'Cortada · small draught beer', 'Cortada · petite bière pression'], price: 1.70 },
      { name: ['Tanque de cerveza', 'Tanque · tall draught beer', 'Tanque · grande bière pression'], price: 3.10 },
      { name: ['Heineken 0.0', 'Heineken 0.0', 'Heineken 0.0'], price: 3 },
      { name: ['Blanco La Caleta Chardonnay', 'La Caleta Chardonnay · white', 'La Caleta Chardonnay · blanc'], price: 3.50 },
      { name: ['Blanco La Poda Verdejo', 'La Poda Verdejo · white', 'La Poda Verdejo · blanc'], price: 3.50 },
      { name: ['Tinto Finca Resalso', 'Finca Resalso · red', 'Finca Resalso · rouge'], price: 3.70 },
      { name: ['Tinto Cerro Añón (Crianza)', 'Cerro Añón Crianza · red', 'Cerro Añón Crianza · rouge'], price: 3.50 },
      { name: ['Tinto Bela (Ribera del Duero)', 'Bela Ribera del Duero · red', 'Bela Ribera del Duero · rouge'], price: 4.20 },
      { name: ['Manzanilla La Goya', 'La Goya Manzanilla sherry', 'Manzanilla La Goya · xérès'], price: 3 },
      { name: ['Vermut', 'Vermouth', 'Vermouth'], price: 3 },
      { name: ['Refrescos', 'Soft drinks', 'Sodas'], price: 2.50 },
      { name: ['Agua mineral con o sin gas', 'Still or sparkling mineral water', 'Eau minérale plate ou gazeuse'], price: 2.50 }
    ]
  }
];
