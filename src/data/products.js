/* Centrale productdata voor Noor Chai. */

export const products = [
  {
    slug: 'royal-masala-chai',
    name: 'Royal Masala Chai',
    shortDescription: 'Klassiek, kruidig en verwarmend. Onze signature blend.',
    longDescription:
      'Onze Royal Masala Chai is een eerbetoon aan de tijdloze chai-traditie. Een rijke, verwarmende blend van zwarte Assam-thee met handgemalen kardemom, kaneel, gember, kruidnagel en zwarte peper. Elke slok brengt je dichter bij rust en warmte — een ritueel voor elk moment van de dag.',
    price: 14.95,
    category: 'classic',
    tin: 'dark',
    accent: '#C4703A',
    ingredients: ['Zwarte Assam thee', 'Kardemom', 'Kaneel', 'Gember', 'Kruidnagel', 'Zwarte peper'],
    featured: true,
  },
  {
    slug: 'rose-cardamom-chai',
    name: 'Rose Cardamom Chai',
    shortDescription: 'Zacht, bloemig en verfijnd. Met rozenblaadjes en kardemom.',
    longDescription:
      'Een delicate dans van Perzische roos en groene kardemom — verfijnd, zacht en verleidelijk bloemig. Onze Rose Cardamom Chai brengt poëzie in je theekopje, met fijne zwarte thee als basis en zorgvuldig gedroogde rozenblaadjes uit de bergen van Iran.',
    price: 15.95,
    category: 'floral',
    tin: 'rose',
    accent: '#D4824A',
    ingredients: ['Zwarte Ceylon thee', 'Rozenblaadjes', 'Groene kardemom', 'Vanille', 'Kaneel'],
    featured: true,
  },
  {
    slug: 'saffron-spice-chai',
    name: 'Saffron Spice Chai',
    shortDescription: 'Rijk, exotisch en vol diepte. Met saffraan en specerijen.',
    longDescription:
      'Saffraan — het goud van het Oosten — ontmoet warme specerijen in deze sublieme blend. Saffron Spice Chai is intens, verleidelijk en ontwapenend. Een drankje voor wie van het uitzonderlijke houdt; perfect voor speciale momenten en koude avonden.',
    price: 16.95,
    category: 'premium',
    tin: 'saffron',
    accent: '#E89A5A',
    ingredients: ['Zwarte Assam thee', 'Saffraan', 'Kardemom', 'Pistache-noten', 'Kaneel', 'Nootmuskaat'],
    featured: true,
  },
  {
    slug: 'discovery-set',
    name: 'Discovery Set',
    shortDescription: 'Proef, ontdek en vind jouw favoriet.',
    longDescription:
      'Een prachtige cadeaubox met drie van onze signature chai blends: Royal Masala, Rose Cardamom en Saffron Spice. Verpakt in een luxe geschenkdoos met handgeschreven kaartje — het perfecte cadeau voor wie van bijzondere rituelen houdt.',
    price: 29.95,
    category: 'gift',
    tin: 'box',
    accent: '#C4703A',
    ingredients: ['3 × 50g Premium chai blends', 'Luxe geschenkdoos', 'Bereidingsgids', 'Handgeschreven kaartje'],
    featured: true,
  },
  {
    slug: 'golden-turmeric-chai',
    name: 'Golden Turmeric Chai',
    shortDescription: 'Stralend goud met kurkuma, gember en zwarte peper.',
    longDescription:
      'Een caffeïnevrije, gouden infusie geïnspireerd door de Ayurvedische golden milk-traditie. Kurkuma, verse gember en een snufje zwarte peper komen samen tot een gloedvolle, verwarmende kop. Een ideaal moment voor de avond — rustgevend en herstellend.',
    price: 15.95,
    category: 'wellness',
    tin: 'gold',
    accent: '#E2A75B',
    ingredients: ['Kurkuma', 'Gember', 'Kaneel', 'Kardemom', 'Zwarte peper', 'Vanille'],
  },
  {
    slug: 'vanilla-chai',
    name: 'Vanilla Chai',
    shortDescription: 'Zacht, romig en troostend. Met Madagaskar vanille.',
    longDescription:
      'Onze Vanilla Chai is als een warme omhelzing. Echte Bourbon-vanille uit Madagaskar wordt verbonden met milde specerijen en fijne zwarte thee, voor een chai die troost en zachtheid brengt. Heerlijk met een scheutje plantaardige melk.',
    price: 14.95,
    category: 'classic',
    tin: 'vanilla',
    accent: '#C99F73',
    ingredients: ['Zwarte Ceylon thee', 'Madagaskar vanille', 'Kaneel', 'Kardemom', 'Vanillepoeder'],
  },
  {
    slug: 'chocolate-chai',
    name: 'Chocolate Chai',
    shortDescription: 'Diep en weelderig, met cacao en warme specerijen.',
    longDescription:
      'Pure cacaonibs ontmoeten kruidige chai voor een diep, weelderig drankje dat het beste van beide werelden verenigt. Onze Chocolate Chai is geliefd door wie van rijke smaken houdt — heerlijk in de winter, betoverend als dessert.',
    price: 15.95,
    category: 'classic',
    tin: 'chocolate',
    accent: '#8B4A28',
    ingredients: ['Zwarte Assam thee', 'Cacaonibs', 'Kaneel', 'Kardemom', 'Vanille', 'Roze peper'],
  },
  {
    slug: 'winter-spice-chai',
    name: 'Winter Spice Chai',
    shortDescription: 'Geurig, kruidig en feestelijk. Voor donkere dagen.',
    longDescription:
      'Een seizoensgebonden blend met steranijs, sinaasappelschil, kruidnagel en kaneel — Winter Spice Chai is ons knusste drankje voor donkere avonden. Brandt zacht na in de keel en vult het huis met feestelijke geuren.',
    price: 16.95,
    category: 'seasonal',
    tin: 'winter',
    accent: '#A85730',
    ingredients: ['Zwarte Assam thee', 'Steranijs', 'Sinaasappelschil', 'Kaneel', 'Kruidnagel', 'Kardemom'],
  },
  {
    slug: 'ritual-gift-box',
    name: 'Ritual Gift Box',
    shortDescription: 'Een complete chai-beleving in luxe verpakking.',
    longDescription:
      'Maak van chai een ritueel met onze Ritual Gift Box. Bevat onze Royal Masala Chai, een handgemaakte keramische beker en een houten lepel — alles wat je nodig hebt om elke dag een moment van licht te creëren.',
    price: 49.95,
    category: 'gift',
    tin: 'ritual',
    accent: '#B7693A',
    ingredients: ['Royal Masala Chai 100g', 'Keramische beker', 'Houten theelepel', 'Bereidingsgids'],
  },
  {
    slug: 'spice-trio-box',
    name: 'Spice Trio Box',
    shortDescription: 'Drie kruidige favorieten in één doos.',
    longDescription:
      'Een trio van onze meest kruidige chai blends: Royal Masala, Winter Spice en Chocolate Chai. Verpakt in een elegante doos met goud accentband — het ideale cadeau voor de fervente chai-liefhebber.',
    price: 39.95,
    category: 'gift',
    tin: 'trio',
    accent: '#D4824A',
    ingredients: ['Royal Masala Chai 50g', 'Winter Spice Chai 50g', 'Chocolate Chai 50g', 'Cadeaudoos'],
  },
];

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);

export const getRelatedProducts = (slug, count = 3) => {
  const current = getProductBySlug(slug);
  if (!current) return [];
  return products
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const aMatch = a.category === current.category ? -1 : 1;
      const bMatch = b.category === current.category ? -1 : 1;
      return aMatch - bMatch;
    })
    .slice(0, count);
};

export const giftProducts = () => products.filter((p) => p.category === 'gift');
