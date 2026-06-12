export type MenuItem = {
  name: string;
  price: string;
  description?: string;
  category: string;
};

export type MenuCategory = {
  title: string;
  slug: string;
  description: string;
};

export const restaurant = {
  name: "Hawai Adda Restaurant & Waterpark",
  shortName: "Hawai Adda",
  tagline: "Dine Inside A Real Airplane",
  description:
    "A unique family destination in Suar, Rampur with airplane dining, waterpark, party hall, kids play area and memorable food experiences.",
  phone: "7668370853",
whatsapp: "917668370853",
  address:
    "Bazpur, Rampur Road, near Hamza Motors, Suar, Rampur, Uttar Pradesh 244924",
  timing: "11:00 AM - 12:00 AM",
  rating: "3.8",
  reviewsCount: "673+",
  instagramFollowers: "105K+",
  googleMap:
    "https://share.google/NqomVDq1PgPfGI1Ll",
  facebook:
    "https://www.facebook.com/share/195KDKVMEQ/",
  instagram:
    "https://www.instagram.com/hawai_adda_restaurant?igsh=ajltZXdrOHdiZGFz",
};

export const menuCategories: MenuCategory[] = [
  {
    title: "Soups",
    slug: "soups",
    description: "Hot and flavorful soups.",
  },
  {
    title: "Pizza & Sandwich",
    slug: "pizza-sandwich",
    description: "Pizza, sandwiches and quick bites.",
  },
  {
    title: "Pasta & Fast Food",
    slug: "pasta-fast-food",
    description: "Pasta, momos, maggi, fries and noodles.",
  },
  {
    title: "Veg Starters",
    slug: "veg-starters",
    description: "Paneer, manchurian, rolls and momos.",
  },
  {
    title: "Tandoori Starters",
    slug: "tandoori-starters",
    description: "Special tandoori chicken starters.",
  },
  {
    title: "Kabab Starters",
    slug: "kabab-starters",
    description: "Chicken and mutton kabab varieties.",
  },
  {
    title: "Chinese",
    slug: "chinese",
    description: "Chinese rice, noodles and chicken dishes.",
  },
  {
    title: "Rice & Biryani",
    slug: "rice-biryani",
    description: "Rice, biryani and Indian rice dishes.",
  },
  {
    title: "Indian Bread",
    slug: "indian-bread",
    description: "Roti, naan, paratha and kulcha.",
  },
];

export const menuItems: MenuItem[] = [
  { name: "Chicken Manchow Soup", price: "₹130", category: "soups" },
  { name: "Chicken Hot & Sour Soup", price: "₹130", category: "soups" },

  { name: "Veg Sandwich", price: "₹80", category: "pizza-sandwich" },
  { name: "Veg Cheese Sandwich", price: "₹120", category: "pizza-sandwich" },
  { name: "Veg Grill Sandwich", price: "₹99", category: "pizza-sandwich" },
  { name: "Veg Cheese Grill Sandwich", price: "₹120", category: "pizza-sandwich" },
  { name: "Margherita Pizza 9 inch", price: "₹199", category: "pizza-sandwich" },
  { name: "Farm Fresh Pizza", price: "₹250", category: "pizza-sandwich" },
  { name: "American Super Deluxe", price: "₹260", category: "pizza-sandwich" },
  { name: "BBQ Paneer Pizza", price: "₹270", category: "pizza-sandwich" },
  { name: "Hot Chilli Pizza", price: "₹270", category: "pizza-sandwich" },
  { name: "Tandoori Paneer Pizza", price: "₹270", category: "pizza-sandwich" },

  { name: "French Fries", price: "₹100", category: "pasta-fast-food" },
  { name: "French Fries Peri Peri", price: "₹110", category: "pasta-fast-food" },
  { name: "French Fries Cheese Sauce", price: "₹130", category: "pasta-fast-food" },
  { name: "Red Sauce Pasta", price: "₹150", category: "pasta-fast-food" },
  { name: "White Sauce Pasta", price: "₹140", category: "pasta-fast-food" },
  { name: "Veg Pink Sauce Pasta", price: "₹160", category: "pasta-fast-food" },
  { name: "Plain Maggi", price: "₹50", category: "pasta-fast-food" },
  { name: "Veg Maggi", price: "₹70", category: "pasta-fast-food" },
  { name: "Steam Momos", price: "₹99", category: "pasta-fast-food" },
  { name: "Fried Momos", price: "₹99", category: "pasta-fast-food" },
  { name: "Chowmein", price: "₹120", category: "pasta-fast-food" },
  { name: "Fried Rice", price: "₹149", category: "pasta-fast-food" },
  { name: "Chilli Noodles", price: "₹159", category: "pasta-fast-food" },

  { name: "All Time Classic Chilly Paneer", price: "₹249", category: "veg-starters" },
  { name: "Veg Manchurian", price: "₹230", category: "veg-starters" },
  { name: "Paper Crisp Spring Roll", price: "₹250", category: "veg-starters" },
  { name: "Veg Kathi Roll", price: "₹149", category: "veg-starters" },
  { name: "Paneer Kathi Roll", price: "₹169", category: "veg-starters" },
  { name: "Steamed Vegetable Momos", price: "₹120", category: "veg-starters" },
  { name: "Fried Vegetable Momos", price: "₹130", category: "veg-starters" },
  { name: "Tandoori Vegetable Momos", price: "₹150", category: "veg-starters" },
  { name: "Paneer Momos", price: "₹170", category: "veg-starters" },
  { name: "Classic Salted Fries", price: "₹120", category: "veg-starters" },

  { name: "Hawai Adda Special Tikka", price: "₹399 / ₹799", category: "tandoori-starters" },
  { name: "Chicken Barra Chatkara", price: "₹399 / ₹799", category: "tandoori-starters" },
  { name: "Tandoori Butter Cream", price: "₹399 / ₹799", category: "tandoori-starters" },
  { name: "Chicken Hotbin Dry", price: "₹370 / ₹669", category: "tandoori-starters" },
  { name: "Chicken Hotbin", price: "₹349 / ₹649", category: "tandoori-starters" },
  { name: "Tandoori Chicken Regular", price: "₹369 / ₹700", category: "tandoori-starters" },
  { name: "Chicken Barra Butter Cream", price: "₹419 / ₹800", category: "tandoori-starters" },
  { name: "Chicken Tashla Butter Special", price: "₹369 / ₹669", category: "tandoori-starters" },
  { name: "Fry Chicken", price: "₹319 / ₹619", category: "tandoori-starters" },
  { name: "Lehsuni Tandoori Chicken Tikka", price: "₹380 / ₹590", category: "tandoori-starters" },
  { name: "Chicken Afghani", price: "₹340 / ₹649", category: "tandoori-starters" },
  { name: "Chicken Press Tikka", price: "₹349 / ₹649", category: "tandoori-starters" },
  { name: "Chicken Barra", price: "₹349 / ₹649", category: "tandoori-starters" },
  { name: "Chicken Jahani Tikka", price: "₹349 / ₹649", category: "tandoori-starters" },
  { name: "Chicken Haryali Tikka", price: "₹349 / ₹649", category: "tandoori-starters" },

  { name: "Chicken Kabab", price: "₹269 (6pc.)", category: "kabab-starters" },
  { name: "Chicken Gravy Seekh Kabab", price: "₹240 (6pc.)", category: "kabab-starters" },
  { name: "Chicken Chapli Kabab", price: "₹280 (6pc.)", category: "kabab-starters" },
  { name: "Hawai Adda 1 Mtr. Special Kabab", price: "₹300", category: "kabab-starters" },
  { name: "Hawai Adda Special Mutton Kabab", price: "₹340 (6pc.)", category: "kabab-starters" },
  { name: "Mutton Chapli Kabab", price: "₹340 (6pc.)", category: "kabab-starters" },
  { name: "Mutton Gravy Kabab", price: "₹360 (6pc.)", category: "kabab-starters" },
  { name: "Hawai Adda 1 Mtr. Special Long Kabab", price: "₹350", category: "kabab-starters" },

  { name: "Chicken Spring Roll", price: "₹230", category: "chinese" },
  { name: "Crispy Chicken", price: "₹220", category: "chinese" },
  { name: "Chicken Lolipop (6pc.)", price: "₹270", category: "chinese" },
  { name: "Chilli Chicken", price: "₹210", category: "chinese" },
  { name: "Dry Red Chilli", price: "₹230", category: "chinese" },
  { name: "Chicken 65", price: "₹260", category: "chinese" },
  { name: "Chicken Drums of Heaven", price: "₹280", category: "chinese" },
  { name: "Hot Garlic Diced Chicken", price: "₹240", category: "chinese" },
  { name: "Szechwan Diced Chicken", price: "₹270", category: "chinese" },
  { name: "Blackbean Diced Chicken", price: "₹250", category: "chinese" },
  { name: "Egg Fried Rice", price: "₹230", category: "chinese" },
  { name: "Chicken Fried Rice", price: "₹260", category: "chinese" },
  { name: "Hawai Adda Special Rice", price: "₹370", category: "chinese" },
  { name: "Egg Szechwan Rice", price: "₹240", category: "chinese" },
  { name: "Chicken Szechwan Rice", price: "₹250", category: "chinese" },
  { name: "Chicken Triple Rice", price: "₹320", category: "chinese" },
  { name: "Egg Hakka Noodles", price: "₹230", category: "chinese" },
  { name: "Chicken Hakka Noodles", price: "₹250", category: "chinese" },
  { name: "Egg Chilli Garlic Noodles", price: "₹240", category: "chinese" },
  { name: "Chicken Chilli Garlic Noodles", price: "₹270", category: "chinese" },
  { name: "Chicken Szechwan Triple Noodle", price: "₹320", category: "chinese" },

  { name: "Veg Fried Rice", price: "₹199", category: "rice-biryani" },
  { name: "Chilly Garlic Noodles", price: "₹210", category: "rice-biryani" },
  { name: "Veg Chowmein", price: "₹170", category: "rice-biryani" },
  { name: "Hakka Noodles", price: "₹199", category: "rice-biryani" },
  { name: "Steamed Rice", price: "₹180", category: "rice-biryani" },
  { name: "Jeera Rice", price: "₹200", category: "rice-biryani" },
  { name: "Dum Biryani Veg", price: "₹250", category: "rice-biryani" },
  { name: "Hyderabadi Biryani", price: "₹270", category: "rice-biryani" },

  { name: "Tandoori Roti", price: "₹15", category: "indian-bread" },
  { name: "Rumali Roti", price: "₹15", category: "indian-bread" },
  { name: "Butter Roti", price: "₹25", category: "indian-bread" },
  { name: "Plain Naan", price: "₹50", category: "indian-bread" },
  { name: "Butter Naan", price: "₹55", category: "indian-bread" },
  { name: "Garlic Naan", price: "₹70", category: "indian-bread" },
  { name: "Lachha Paratha", price: "₹50", category: "indian-bread" },
  { name: "Pudina Paratha", price: "₹55", category: "indian-bread" },
  { name: "Red Chilly Paratha", price: "₹60", category: "indian-bread" },
  { name: "Green Chilly Paratha", price: "₹65", category: "indian-bread" },
  { name: "Aizwani Paratha", price: "₹65", category: "indian-bread" },
  { name: "Missi Roti Plain/Onion", price: "₹60", category: "indian-bread" },
  { name: "Stuff Kulcha (Aloo/Onion/Paneer)", price: "₹75", category: "indian-bread" },
  { name: "Tandoori Paratha Aloo/Mix/Paneer", price: "₹75", category: "indian-bread" },
];

export const experiences = [
  {
    title: "Airplane Dining",
    description: "Enjoy food inside a beautiful aircraft-style dining space.",
    image: "/restaurant-images/experiences/airplane-dining-card.jpg",
  },
  {
    title: "Waterpark",
    description: "Family-friendly water fun with pool and slides.",
    image: "/restaurant-images/hero/waterpark.jpg",
  },
  {
    title: "Party Hall",
    description: "Perfect venue for birthdays, engagements and family events.",
    image: "/restaurant-images/events/party-hall.jpg",
  },
  {
    title: "Kids Play Area",
    description: "Fun activities and play area for children.",
    image: "/restaurant-images/experiences/kids-play-area.jpg",
  },
];

export const reviews = [
  "Perfect place for kids and family. Great atmosphere and unique theme.",
  "Good place to hangout with family or friends. Best time to visit is day or night.",
  "Waterpark full paisa vasool. Food and atmosphere both are good.",
  "No doubt property is well designed and constructed.",
];

export const galleryImages = [
  "/restaurant-images/gallery/gallery-1.jpg",
  "/restaurant-images/gallery/gallery-2.jpg",
  "/restaurant-images/gallery/gallery-3.jpg",
  "/restaurant-images/gallery/gallery-4.jpg",
  "/restaurant-images/gallery/gallery-5.jpg",
  "/restaurant-images/gallery/gallery-6.jpg",
  "/restaurant-images/gallery/gallery-7.jpg",
  "/restaurant-images/gallery/gallery-8.jpg",
];