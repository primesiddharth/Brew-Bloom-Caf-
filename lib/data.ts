export const cafeInfo = {
  name: 'Brew & Bloom Cafe',
  tagline: 'Where Every Cup Blooms',
  address: '44 Lakeside Avenue, Banjara Hills, Hyderabad, Telangana 500034',
  phone: '+91 9677890124',
  phoneDisplay: '+91 96778 90124',
  email: 'hello@brewandbloom.cafe',
  whatsapp: '919677890124',
  hours: [
    { day: 'Monday – Thursday', time: '8:00 AM – 10:30 PM' },
    { day: 'Friday – Saturday', time: '8:00 AM – 12:00 AM' },
    { day: 'Sunday', time: '9:00 AM – 11:00 PM' },
  ],
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
    youtube: 'https://youtube.com',
  },
  established: '2019',
};

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  veg: boolean;
  popular?: boolean;
};

export type MenuCategory = {
  id: string;
  label: string;
  type: 'coffee' | 'food';
  description: string;
  image: string;
};

export const menuCategories: MenuCategory[] = [
  { id: 'espresso', label: 'Espresso', type: 'coffee', description: 'Bold, intense single-origin shots pulled fresh to order.', image: 'https://images.pexels.com/photos/302898/pexels-photo-302898.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'cappuccino', label: 'Cappuccino', type: 'coffee', description: 'Velvety microfoam over a rich double-shot base.', image: 'https://images.pexels.com/photos/2096840/pexels-photo-2096840.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'latte', label: 'Latte', type: 'coffee', description: 'Silky steamed milk with signature latte art.', image: 'https://images.pexels.com/photos/459489/pexels-photo-459489.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'mocha', label: 'Mocha', type: 'coffee', description: 'Espresso meets Belgian dark chocolate.', image: 'https://images.pexels.com/photos/894696/pexels-photo-894696.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'cold-coffee', label: 'Cold Coffee', type: 'coffee', description: 'Slow-steeped cold brew, smooth and low-acid.', image: 'https://images.pexels.com/photos/4869290/pexels-photo-4869290.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'iced-drinks', label: 'Iced Drinks', type: 'coffee', description: 'Chilled refreshers for warm Hyderabad afternoons.', image: 'https://images.pexels.com/photos/38426418/pexels-photo-38426418.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'signature', label: 'Signature Coffee', type: 'coffee', description: 'House creations you will only find at Brew & Bloom.', image: 'https://images.pexels.com/photos/29599050/pexels-photo-29599050.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'tea', label: 'Tea Collection', type: 'coffee', description: 'Masala chai, Kashmiri kahwa, and loose-leaf infusions.', image: 'https://images.pexels.com/photos/37186989/pexels-photo-37186989.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'breakfast', label: 'Breakfast', type: 'food', description: 'All-day plates from masala dosa to shakshuka.', image: 'https://images.pexels.com/photos/20282357/pexels-photo-20282357.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'sandwiches', label: 'Sandwiches', type: 'food', description: 'Grilled, stacked, and made to order on artisan bread.', image: 'https://images.pexels.com/photos/15076691/pexels-photo-15076691.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'burgers', label: 'Burgers', type: 'food', description: 'Juicy patties with house sauces and hand-cut sides.', image: 'https://images.pexels.com/photos/8305726/pexels-photo-8305726.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'pizza', label: 'Pizza', type: 'food', description: 'Wood-fired bases with seasonal toppings.', image: 'https://images.pexels.com/photos/37521668/pexels-photo-37521668.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'pasta', label: 'Pasta', type: 'food', description: 'Fresh ribbons tossed in cream, pesto, or arrabbiata.', image: 'https://images.pexels.com/photos/38484037/pexels-photo-38484037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'salads', label: 'Salads', type: 'food', description: 'Garden-fresh bowls with grilled protein options.', image: 'https://images.pexels.com/photos/842545/pexels-photo-842545.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'desserts', label: 'Desserts', type: 'food', description: 'Decadent plated sweets to close the meal.', image: 'https://images.pexels.com/photos/28402363/pexels-photo-28402363.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'cakes', label: 'Cakes', type: 'food', description: 'Baked in-house daily, layered and luxurious.', image: 'https://images.pexels.com/photos/12927134/pexels-photo-12927134.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'pastries', label: 'Pastries', type: 'food', description: 'Buttery croissants and viennoiserie from our bakery.', image: 'https://images.pexels.com/photos/32802349/pexels-photo-32802349.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

export const menuItems: MenuItem[] = [
  // Espresso
  { id: 'e1', name: 'Classic Espresso', category: 'espresso', price: 120, description: 'A concentrated 30ml shot of our house Arabica blend with a thick golden crema.', image: 'https://images.pexels.com/photos/302898/pexels-photo-302898.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 'e2', name: 'Double Macchiato', category: 'espresso', price: 160, description: 'Double espresso marked with a dollop of steamed milk foam.', image: 'https://images.pexels.com/photos/18728540/pexels-photo-18728540.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  { id: 'e3', name: 'Americano', category: 'espresso', price: 140, description: 'Two shots of espresso lengthened with hot water for a clean, bold cup.', image: 'https://images.pexels.com/photos/4349846/pexels-photo-4349846.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  // Cappuccino
  { id: 'c1', name: 'Classic Cappuccino', category: 'cappuccino', price: 180, description: 'Equal parts espresso, steamed milk, and thick microfoam with cocoa dusting.', image: 'https://images.pexels.com/photos/2096840/pexels-photo-2096840.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 'c2', name: 'Hazelnut Cappuccino', category: 'cappuccino', price: 210, description: 'Cappuccino infused with toasted hazelnut syrup and a nutty finish.', image: 'https://images.pexels.com/photos/4422869/pexels-photo-4422869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  { id: 'c3', name: 'Dry Cappuccino', category: 'cappuccino', price: 190, description: 'More foam, less milk for a stronger espresso-forward sip.', image: 'https://images.pexels.com/photos/36238393/pexels-photo-36238393.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  // Latte
  { id: 'l1', name: 'Vanilla Latte', category: 'latte', price: 220, description: 'Smooth espresso, steamed milk, and Madagascar vanilla.', image: 'https://images.pexels.com/photos/459489/pexels-photo-459489.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 'l2', name: 'Rose Latte', category: 'latte', price: 240, description: 'Our signature latte with a whisper of rose petal syrup.', image: 'https://images.pexels.com/photos/2226091/pexels-photo-2226091.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  { id: 'l3', name: 'Honey Oat Latte', category: 'latte', price: 230, description: 'Oat milk, raw honey, and a double shot, naturally sweet.', image: 'https://images.pexels.com/photos/851555/pexels-photo-851555.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  // Mocha
  { id: 'm1', name: 'Belgian Mocha', category: 'mocha', price: 250, description: 'Espresso, steamed milk, and melted Belgian dark chocolate.', image: 'https://images.pexels.com/photos/894696/pexels-photo-894696.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 'm2', name: 'White Chocolate Mocha', category: 'mocha', price: 260, description: 'Creamy white chocolate paired with a smooth espresso base.', image: 'https://images.pexels.com/photos/459306/pexels-photo-459306.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  // Cold Coffee
  { id: 'cd1', name: 'Cold Brew', category: 'cold-coffee', price: 200, description: 'Steeped 18 hours for a naturally sweet, low-acidity cold cup.', image: 'https://images.pexels.com/photos/4869290/pexels-photo-4869290.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 'cd2', name: 'Vietnamese Iced Coffee', category: 'cold-coffee', price: 230, description: 'Dark roast slowly dripped over sweetened condensed milk and ice.', image: 'https://images.pexels.com/photos/8791796/pexels-photo-8791796.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  { id: 'cd3', name: 'Salted Caramel Frappe', category: 'cold-coffee', price: 270, description: 'Blended ice, espresso, salted caramel, and whipped cream.', image: 'https://images.pexels.com/photos/17298820/pexels-photo-17298820.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  // Iced Drinks
  { id: 'i1', name: 'Iced Americano', category: 'iced-drinks', price: 180, description: 'Espresso shots poured over cold filtered water and ice.', image: 'https://images.pexels.com/photos/38426418/pexels-photo-38426418.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  { id: 'i2', name: 'Iced Hazelnut Latte', category: 'iced-drinks', price: 240, description: 'Chilled latte with hazelnut over a tall glass of ice.', image: 'https://images.pexels.com/photos/37486093/pexels-photo-37486093.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  { id: 'i3', name: 'Coconut Cold Brew', category: 'iced-drinks', price: 250, description: 'Cold brew topped with fresh coconut water, a Hyderabad favourite.', image: 'https://images.pexels.com/photos/38594568/pexels-photo-38594568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  // Signature
  { id: 's1', name: 'Bloom Special Coffee', category: 'signature', price: 280, description: 'Our house blend with jaggery, cardamom, and a hint of cinnamon.', image: 'https://images.pexels.com/photos/29599050/pexels-photo-29599050.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 's2', name: 'Filter Kaapi', category: 'signature', price: 150, description: 'Authentic South Indian filter coffee, strong and frothy.', image: 'https://images.pexels.com/photos/2159158/pexels-photo-2159158.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  { id: 's3', name: 'Affogato al Caffè', category: 'signature', price: 290, description: 'A scoop of vanilla bean gelato drowned in a hot espresso shot.', image: 'https://images.pexels.com/photos/2159067/pexels-photo-2159067.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  // Tea
  { id: 't1', name: 'Masala Chai', category: 'tea', price: 110, description: 'Black tea simmered with milk, ginger, and whole spices.', image: 'https://images.pexels.com/photos/37186989/pexels-photo-37186989.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 't2', name: 'Kashmiri Kahwa', category: 'tea', price: 160, description: 'Green tea with saffron, almonds, and a touch of rose.', image: 'https://images.pexels.com/photos/5946614/pexels-photo-5946614.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  { id: 't3', name: 'Honey Ginger Lemon Tea', category: 'tea', price: 130, description: 'Soothing infusion of fresh ginger, lemon, and raw honey.', image: 'https://images.pexels.com/photos/20270270/pexels-photo-20270270.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  // Breakfast
  { id: 'b1', name: 'Masala Dosa Platter', category: 'breakfast', price: 280, description: 'Crispy rice dosa with potato masala, sambar, and three chutneys.', image: 'https://images.pexels.com/photos/12392915/pexels-photo-12392915.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 'b2', name: 'Idli Vada Combo', category: 'breakfast', price: 220, description: 'Steamed rice cakes, lentil vada, sambar, and coconut chutney.', image: 'https://images.pexels.com/photos/37867687/pexels-photo-37867687.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  { id: 'b3', name: 'Garden Shakshuka', category: 'breakfast', price: 340, description: 'Poached eggs in spiced tomato-pepper sauce with toasted sourdough.', image: 'https://images.pexels.com/photos/33039946/pexels-photo-33039946.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: false },
  { id: 'b4', name: 'Uttapam Stack', category: 'breakfast', price: 260, description: 'Thick rice-and-lentil pancakes topped with onion and tomato.', image: 'https://images.pexels.com/photos/17869140/pexels-photo-17869140.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
 { 
  id: 'b4', 
  name: 'Masala Dosa', 
  category: 'breakfast', 
  price: 240, 
  description: 'Crispy South Indian crepe filled with spiced potato masala, served with sambar and chutney.', 
  image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=940', 
  veg: true 
},
{ 
  id: 'b5', 
  name: 'Medu Vada', 
  category: 'breakfast', 
  price: 180, 
  description: 'Crispy golden lentil fritters served with warm sambar and fresh coconut chutney.', 
  image: 'https://images.pexels.com/photos/37941274/pexels-photo-37941274.jpeg', 
  veg: true 
},
  { id: 'sw1', name: 'Grilled Paneer Tikka Sandwich', category: 'sandwiches', price: 240, description: 'Spiced paneer, mint chutney, and peppers on grilled sourdough.', image: 'https://images.pexels.com/photos/15076691/pexels-photo-15076691.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 'sw2', name: 'Chicken Club Multigrain', category: 'sandwiches', price: 290, description: 'Grilled chicken, egg, bacon, lettuce, and aioli on multigrain.', image: 'https://images.pexels.com/photos/34421469/pexels-photo-34421469.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: false },
  // Burgers
  { id: 'bu1', name: 'Bloom Classic Veg Burger', category: 'burgers', price: 260, description: 'Crispy potato-patty, cheddar, and house bloom sauce.', image: 'https://images.pexels.com/photos/37881956/pexels-photo-37881956.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 'bu2', name: 'Smoked Chicken Burger', category: 'burgers', price: 320, description: 'Smoked chicken thigh, pickled onion, and chipotle mayo.', image: 'https://images.pexels.com/photos/8305726/pexels-photo-8305726.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: false },
  // Pizza
  { id: 'p1', name: 'Margherita Wood-Fired', category: 'pizza', price: 340, description: 'San Marzano tomato, fresh mozzarella, and basil on a charred base.', image: 'https://images.pexels.com/photos/37521668/pexels-photo-37521668.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 'p2', name: 'Tandoori Chicken Pizza', category: 'pizza', price: 420, description: 'Tandoori chicken, red onion, and mint yogurt drizzle.', image: 'https://images.pexels.com/photos/14780766/pexels-photo-14780766.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: false },
  // Pasta
  { id: 'pa1', name: 'Penne Arrabbiata', category: 'pasta', price: 320, description: 'Penne tossed in a spicy tomato-garlic arrabbiata sauce.', image: 'https://images.pexels.com/photos/38484037/pexels-photo-38484037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  { id: 'pa2', name: 'Creamy Alfredo Penne', category: 'pasta', price: 360, description: 'Penne in a parmesan cream sauce with grilled chicken.', image: 'https://images.pexels.com/photos/6223235/pexels-photo-6223235.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: false },
  // Salads
  { id: 'sa1', name: 'Garden Buddha Bowl', category: 'salads', price: 290, description: 'Quinoa, roasted vegetables, chickpeas, and tahini dressing.', image: 'https://images.pexels.com/photos/842545/pexels-photo-842545.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  // { id: 'sa2', name: 'Grilled Chicken Caesar', category: 'salads', price: 330, description: 'Crisp romaine, grilled chicken, croutons, and parmesan.', image: 'https://images.pexels.com/photos/35672946/pexels-photo-35672946.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: false },
  // Desserts
  { id: 'd1', name: 'Molten Chocolate Lava', category: 'desserts', price: 240, description: 'Warm dark chocolate cake with a flowing centre and vanilla gelato.', image: 'https://images.pexels.com/photos/28402363/pexels-photo-28402363.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 'd2', name: 'Berry Chocolate Slice', category: 'desserts', price: 260, description: 'Rich chocolate cake layered with fresh seasonal berries.', image: 'https://images.pexels.com/photos/12927134/pexels-photo-12927134.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  // Cakes
  { id: 'ck1', name: 'Classic Red Velvet', category: 'cakes', price: 280, description: 'Moist red velvet layers with cream cheese frosting.', image: 'https://images.pexels.com/photos/20807281/pexels-photo-20807281.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 'ck2', name: 'Pistachio Chocolate Cake', category: 'cakes', price: 300, description: 'Pistachio sponge with dark chocolate ganache and berries.', image: 'https://images.pexels.com/photos/31377999/pexels-photo-31377999.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
  // Pastries
  { id: 'pastry1', name: 'Almond Butter Croissant', category: 'pastries', price: 180, description: 'Flaky all-butter croissant topped with sliced almonds and sugar.', image: 'https://images.pexels.com/photos/38019469/pexels-photo-38019469.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true, popular: true },
  { id: 'pastry2', name: 'Pain au Chocolat', category: 'pastries', price: 200, description: 'Buttery laminated dough wrapped around two sticks of dark chocolate.', image: 'https://images.pexels.com/photos/19498993/pexels-photo-19498993.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', veg: true },
];

export type GalleryImage = {
  src: string;
  alt: string;
  span?: boolean;
};

export const galleryImages: GalleryImage[] = [
  { src: 'https://images.pexels.com/photos/29833130/pexels-photo-29833130.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Warm cafe interior with espresso machine and bread display', span: true },
  { src: 'https://images.pexels.com/photos/4927237/pexels-photo-4927237.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Barista pouring latte art into a ceramic cup' },
  { src: 'https://images.pexels.com/photos/28402363/pexels-photo-28402363.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Decadent chocolate cake slice on a white plate' },
  { src: 'https://images.pexels.com/photos/2079452/pexels-photo-2079452.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Cozy cafe interior with wooden bookshelves and teal decor' },
  { src: 'https://images.pexels.com/photos/32802349/pexels-photo-32802349.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Croissant on a plate with coffee', span: true },
  { src: 'https://images.pexels.com/photos/37134614/pexels-photo-37134614.jpeg', alt: 'image' },
  { src: 'https://images.pexels.com/photos/29856692/pexels-photo-29856692.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Atmospheric outdoor cafe with warm lighting' },
  { src: 'https://images.pexels.com/photos/459489/pexels-photo-459489.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Latte with heart-shaped latte art on a wooden table' },
  { src: 'https://images.pexels.com/photos/31890551/pexels-photo-31890551.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Coffee beans pouring from an industrial roaster', span: true },
  { src: 'https://images.pexels.com/photos/20282357/pexels-photo-20282357.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'South Indian breakfast with appam, sambar, and chutney' },
  { src: 'https://images.pexels.com/photos/8974874/pexels-photo-8974874.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Warm cafe interior with chairs by the window' },
  { src: 'https://images.pexels.com/photos/4869290/pexels-photo-4869290.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Refreshing iced coffee in a clear glass' },
];

export type EventItem = {
  id: string;
  title: string;
  date: string;
  day: string;
  month: string;
  time: string;
  category: string;
  description: string;
  image: string;
  price: string;
};

export const events: EventItem[] = [
  {
    id: 'ev1',
    title: 'Sufi Nights with The Hyderabad Ensemble',
    date: 'Aug 09, 2026',
    day: '09',
    month: 'AUG',
    time: '7:30 PM – 10:00 PM',
    category: 'Live Music',
    description: 'An evening of soulful Sufi melodies and qawwali fusion performed live by our resident ensemble. Pair it with our Bloom Special Coffee.',
    image: 'https://images.pexels.com/photos/33731266/pexels-photo-33731266.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'Free Entry',
  },
  {
    id: 'ev2',
    title: 'Open Mic & Spoken Word',
    date: 'Aug 15, 2026',
    day: '15',
    month: 'AUG',
    time: '6:00 PM – 9:00 PM',
    category: 'Open Mic',
    description: 'Poets, storytellers, and comedians take the stage every third Friday. Sign up at the counter to claim your five minutes.',
    image: 'https://images.pexels.com/photos/18685043/pexels-photo-18685043.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'Free Entry',
  },
  {
    id: 'ev3',
    title: 'Coffee Cupping Workshop',
    date: 'Aug 22, 2026',
    day: '22',
    month: 'AUG',
    time: '11:00 AM – 1:00 PM',
    category: 'Workshop',
    description: 'Learn to taste coffee like a pro. Our head barista walks you through single-origin beans, brewing methods, and flavour notes.',
    image: 'https://images.pexels.com/photos/4264047/pexels-photo-4264047.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'Rs. 750 / person',
  },
  {
    id: 'ev4',
    title: 'Weekend Brunch Buffet',
    date: 'Aug 23, 2026',
    day: '23',
    month: 'AUG',
    time: '9:00 AM – 1:00 PM',
    category: 'Brunch',
    description: 'An indulgent spread of South Indian classics, live dosa and omelette stations, fresh bakery, and bottomless filter coffee.',
    image: 'https://images.pexels.com/photos/9619560/pexels-photo-9619560.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'Rs. 1,200 / person',
  },
  {
    id: 'ev5',
    title: 'Acoustic Unplused with Aarav Mehta',
    date: 'Aug 30, 2026',
    day: '30',
    month: 'AUG',
    time: '8:00 PM – 10:30 PM',
    category: 'Live Music',
    description: 'Singer-songwriter Aarav Mehta brings an evening of indie acoustic covers and original tracks in our garden lounge.',
    image: 'https://images.pexels.com/photos/7715347/pexels-photo-7715347.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'Rs. 400 / person',
  },
  {
    id: 'ev6',
    title: 'Monsoon Latte Art Throwdown',
    date: 'Sep 06, 2026',
    day: '06',
    month: 'SEP',
    time: '5:00 PM – 8:00 PM',
    category: 'Workshop',
    description: 'Watch baristas from across Hyderabad compete in a live latte art battle, then vote for your favourite pour.',
    image: 'https://images.pexels.com/photos/2159135/pexels-photo-2159135.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'Rs. 300 / person',
  },
];

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Ananya Reddy',
    role: 'Regular at Brew & Bloom',
    avatar: 'https://images.pexels.com/photos/31207069/pexels-photo-31207069.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    rating: 5,
    text: 'The Rose Latte is genuinely the best coffee I have had in Hyderabad. The ambience at the Lakeside Avenue outlet feels like a warm hug every single time.',
  },
  {
    id: 't2',
    name: 'Rohan Kapoor',
    role: 'Food Blogger, Hyderabad Eats',
    avatar: 'https://images.pexels.com/photos/16928842/pexels-photo-16928842.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    rating: 5,
    text: 'I have reviewed over 200 cafes in the city and Brew & Bloom stands in a league of its own. The filter kaapi and masala dosa platter are unbeatable.',
  },
  {
    id: 't3',
    name: 'Meera Krishnan',
    role: 'Architect & Coffee Lover',
    avatar: 'https://images.pexels.com/photos/19170999/pexels-photo-19170999.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    rating: 5,
    text: 'The interiors are a masterclass in warm minimalism. I come here every weekend for the shakshuka and a flat white. It never disappoints.',
  },
  {
    id: 't4',
    name: 'Vikram Singh',
    role: 'Startup Founder',
    avatar: 'https://images.pexels.com/photos/36342215/pexels-photo-36342215.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    rating: 5,
    text: 'My team holds all our brainstorming sessions here. The cold brew keeps us going and the staff remember everyones order. Truly special.',
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: 'Do I need a reservation to visit Brew & Bloom Cafe?',
    answer: 'Walk-ins are always welcome, but our weekend evenings and Sunday brunch fill up quickly. We recommend booking a table through the reservation button at the top of any page to guarantee your spot.',
  },
  {
    question: 'Are you open all day for breakfast?',
    answer: 'Yes. Our all-day breakfast menu is available from opening until closing every single day, so you can enjoy masala dosa or shakshuka whenever the craving strikes.',
  },
  {
    question: 'Do you have vegetarian and vegan options?',
    answer: 'Absolutely. A large portion of our menu is vegetarian, and we clearly mark every item with a veg or non-veg badge. Our baristas are happy to swap any milk for oat, almond, or coconut milk at no extra charge.',
  },
  {
    question: 'Is there live music every week?',
    answer: 'We host live music and open mic nights most Fridays and Saturdays, plus seasonal specials. Check the Events page for the full schedule and entry details.',
  },
  {
    question: 'Can I host a private event or birthday at the cafe?',
    answer: 'Yes. Our garden lounge and upper mezzanine can be reserved for private gatherings of up to 40 guests. Call us at +91 96778 90124 and our events team will help you plan every detail.',
  },
  {
    question: 'Do you offer takeaway and delivery?',
    answer: 'Takeaway is available at the counter. We also partner with leading delivery apps across Banjara Hills and Jubilee Hills for hot coffee and bakery orders.',
  },
];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
  specialties: string[];
};

export const team: TeamMember[] = [
  {
    name: 'Chef Arjun Nair',
    role: 'Head Chef & Co-Founder',
    bio: 'Trained at Le Cordon Bleu, Arjun returned to Hyderabad to reimagine cafe food with local soul. He sources produce from farms across Telangana and Andhra every morning.',
    image: 'https://images.pexels.com/photos/15963714/pexels-photo-15963714.jpeg',
    specialties: ['All-Day Breakfast', 'Wood-Fired Pizza', 'Seasonal Specials'],
  },
  {
    name: 'Priya Sharma',
    role: 'Head Barista & Co-Founder',
    bio: 'A certified Q-grader and two-time India Latte Art finalist, Priya built our coffee program around single-origin beans from the Araku Valley and Chikmagalur estates.',
    image: 'https://images.pexels.com/photos/5737830/pexels-photo-5737830.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    specialties: ['Latte Art', 'Filter Kaapi', 'Signature Brews'],
  },
];

export const stats = [
  { label: 'Cups Brewed Daily', value: 450 },
  { label: 'Single-Origin Beans', value: 12 },
  { label: 'Happy Customers', value: 18000 },
  { label: 'Years in Banjara Hills', value: 7 },
];

export const instagramFeed = [
  'https://images.pexels.com/photos/459489/pexels-photo-459489.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
  'https://images.pexels.com/photos/32802349/pexels-photo-32802349.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
  'https://images.pexels.com/photos/2159158/pexels-photo-2159158.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
  'https://images.pexels.com/photos/28402363/pexels-photo-28402363.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
  'https://images.pexels.com/photos/4927237/pexels-photo-4927237.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
  'https://images.pexels.com/photos/12392915/pexels-photo-12392915.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
];

export const heroImages = [
  'https://images.pexels.com/photos/29833130/pexels-photo-29833130.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600',
  'https://images.pexels.com/photos/11696469/pexels-photo-11696469.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600',
  'https://images.pexels.com/photos/2221925/pexels-photo-2221925.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600',
];
