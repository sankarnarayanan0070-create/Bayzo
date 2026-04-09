export const beaches = [
  { id: 'b1', name: 'Marina', maxZones: 6 },
  { id: 'b2', name: 'Besant Nagar', maxZones: 5 },
  { id: 'b3', name: 'Thiruvanmiyur', maxZones: 4 },
  { id: 'b4', name: 'Palavakkam', maxZones: 4 },
];

export const zones = [
  { id: 'z1', name: 'Zone 1 (0m - 100m)', fee: 20 },
  { id: 'z2', name: 'Zone 2 (100m - 200m)', fee: 20 },
  { id: 'z3', name: 'Zone 3 (200m - 300m)', fee: 20 },
  { id: 'z4', name: 'Zone 4 (300m - 400m)', fee: 25 },
  { id: 'z5', name: 'Zone 5 (400m - 500m)', fee: 25 },
  { id: 'z6', name: 'Zone 6 (500m - 600m)', fee: 25 },
  { id: 'z7', name: 'Zone 7 (600m - 700m)', fee: 30 },
  { id: 'z8', name: 'Zone 8 (700m - 800m)', fee: 30 },
  { id: 'z9', name: 'Zone 9 (800m - 900m)', fee: 30 },
  { id: 'z10', name: 'Zone 10 (900m - 1km)', fee: 35 },
];

export const categories = [
  { id: 'c0', name: 'All', icon: '🔥' },
  { id: 'c1', name: 'Burger', icon: '🍔' },
  { id: 'c2', name: 'Corn', icon: '🌽' },
  { id: 'c3', name: 'Fish', icon: '🐟' },
  { id: 'c4', name: 'Ice Cream', icon: '🍦' },
  { id: 'c5', name: 'Popcorn', icon: '🍿' },
  { id: 'c6', name: 'Chicken Rice', icon: '🍗' },
  { id: 'c7', name: 'Sundal', icon: '🥗' },
  { id: 'c8', name: 'Bajji', icon: '🥟' },
  { id: 'c9', name: 'Hot Dog', icon: '🌭' },
];

export const vendors = [
  { id: 'v1', name: 'Beachside Bites', rating: 4.8 },
  { id: 'v2', name: 'Ocean Grill', rating: 4.5 },
  { id: 'v3', name: 'Sandy Snacks', rating: 4.2 },
];

export const foods = [
  {
    id: 'f1',
    vendorId: 'v1',
    name: 'Classic Beach Burger',
    description: 'Juicy patty with fresh lettuce and secret beach sauce.',
    price: 150,
    offerPrice: 120,
    categoryId: 'c1',
    rating: 4.7,
    imagePlaceholder: true,
  },
  {
    id: 'f2',
    vendorId: 'v2',
    name: 'Spicy Masala Corn',
    description: 'Freshly roasted corn with buttery spicy masala.',
    price: 60,
    offerPrice: 50,
    categoryId: 'c2',
    rating: 4.9,
    imagePlaceholder: true,
  },
  {
    id: 'f3',
    vendorId: 'v1',
    name: 'Crispy Fried Sundal',
    description: 'A classic beach snack loaded with spices and mango chunks.',
    price: 40,
    offerPrice: null,
    categoryId: 'c7',
    rating: 4.6,
    imagePlaceholder: true,
  },
  {
    id: 'f4',
    vendorId: 'v3',
    name: 'Onion Bajji (3 pcs)',
    description: 'Deep fried crispy onion rings coated in chickpea batter.',
    price: 50,
    offerPrice: 40,
    categoryId: 'c8',
    rating: 4.5,
    imagePlaceholder: true,
  },
];
