import soupImage from '@assets/generated_images/creamy_mushroom_soup.png';
import saladImage from '@assets/generated_images/fresh_quinoa_salad.png';
import appetizerImage from '@assets/generated_images/gourmet_appetizer_platter.png';
import pizzaImage from '@assets/generated_images/artisan_pizza.png';
import burgerImage from '@assets/generated_images/gourmet_burger.png';
import pastaImage from '@assets/generated_images/delicious_pasta.png';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'SOUPS' | 'SALADS' | 'APPETIZERS' | 'PIZZAS' | 'BURGERS & SANDWICHES' | 'PASTAS';
  image: string;
};

export const MENU_ITEMS: MenuItem[] = [
  // SOUPS
  { id: 'soup-01', name: 'Chicken Cream of Mushroom Soup', description: 'Rich and creamy soup with tender chicken and mushrooms.', price: 790, category: 'SOUPS', image: soupImage },
  { id: 'soup-02', name: 'Smoky Tomato Basil Soup', description: 'Classic tomato soup with a smoky twist and fresh basil.', price: 725, category: 'SOUPS', image: soupImage },
  { id: 'soup-03', name: 'Sizzle & Sour Soup', description: 'A spicy and sour delight to tantalize your taste buds.', price: 750, category: 'SOUPS', image: soupImage },

  // SALADS
  { id: 'salad-01', name: 'Quinoa Salad', description: 'Healthy quinoa mixed with fresh vegetables and vinaigrette.', price: 1490, category: 'SALADS', image: saladImage },
  { id: 'salad-02', name: 'Caesar Salad', description: 'Crisp romaine lettuce, croutons, parmesan, and Caesar dressing.', price: 1350, category: 'SALADS', image: saladImage },
  { id: 'salad-03', name: 'Mint Pesto Salad', description: 'Fresh greens tossed in a refreshing mint pesto sauce.', price: 1450, category: 'SALADS', image: saladImage },
  { id: 'salad-04', name: 'Grilled Jumbo Prawn Salad', description: 'Succulent grilled jumbo prawns served over a bed of greens.', price: 1690, category: 'SALADS', image: saladImage },

  // APPETIZERS
  { id: 'app-01', name: 'Wasabi Prawns', description: 'Succulent prawns delicately infused with wasabi sauce.', price: 2290, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-02', name: 'Dynamite Prawns', description: 'Spice your palate with our dynamite prawns in fiery dynamite sauce.', price: 1590, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-03', name: 'Crispy Chili Prawns', description: 'Tender prawns coated in a light crunchy batter and tossed in a bold, spicy chili sauce.', price: 1750, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-04', name: 'Fire Shrimp Skewers', description: 'Grilled shrimp skewers marinated in aromatic herbs and spices.', price: 1850, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-06', name: 'Calamari Filtrous', description: 'Crispy Calamari, paired with a Habanero Sauce.', price: 1490, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-07', name: 'Fish N Chips', description: 'Red snapper fish coated in a crispy batter. Served with tartar sauce.', price: 1790, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-08', name: 'Crab Gratin', description: 'Crab meat nestled atop a bed of spinach and accompanied by garlic bread.', price: 1390, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-09', name: 'Crab Stuffed Mushroom', description: 'Fresh mushrooms generously filled with a creamy crab mixture.', price: 1490, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-10', name: 'Trio Of Bruschetta', description: 'Tender chicken, savory beef and vibrant vegetable bruschetta.', price: 1650, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-11', name: 'Honey Paprika Wings', description: 'Fried to crispy perfection and glazed with our honey paprika sauce.', price: 1090, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-12', name: 'Chipotle Wings', description: 'Smoky heat and savory goodness with our Chipotle Wings.', price: 1290, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-13', name: 'Chicken Strips', description: 'Savor the perfect balance of crunch and tenderness with our Crispy Chicken.', price: 1290, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-14', name: 'Dynamite Chicken', description: 'Tender chicken chunks coated in fiery dynamite sauce.', price: 1450, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-15', name: 'Habanero Butter Chicken', description: 'Crispy fried chicken in a buttery glaze, and coated in a tangy mix of Tabasco and habanero sauces.', price: 1350, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-16', name: 'Chipotle Chicken Bombs', description: 'Tender chicken meat bombs blended with smoky chipotle.', price: 1390, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-17', name: 'Korean Fried Chicken', description: 'Irresistibly crispy and tender, deep-fried for extra crunch and coated in a spicy-sweet Korean sauce.', price: 1450, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-18', name: 'Mexican Loaded Potato', description: 'Fried potatoes piled high with Mexican salsa.', price: 1450, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-19', name: 'Cheesy Fries', description: 'Golden crispy fries are generously smothered in a rich cheese sauce.', price: 890, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-20', name: 'Roasted Potato with Bravas Sauce', description: 'Roasted Potatoes served with our signature bravas sauce.', price: 750, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-21', name: 'Stuffed Mushroom', description: 'Filled with a blend of Bell peppers & creamy mixture.', price: 1350, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-22', name: 'Lotus Root Fries (V)', description: 'Crispy & unique, thinly sliced and fried to golden perfection.', price: 650, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-23', name: 'Creamy Artichoke Dip (V)', description: 'A delectable blend of artichoke hearts, cheese and aromatic herbs.', price: 1650, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-24', name: 'Hummus with Pita Chips (V)', description: 'A creamy and versatile dip originating from the Middle East. Served with pita chips.', price: 890, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-25', name: 'Grilled Beef Tacos', description: 'Smoky flavor of tender beef grilled to perfection and nestled in warm soft tortillas.', price: 1690, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-26', name: 'Birria Tacos', description: 'Tender, slow-braised beef marinated in a rich blend of chiles and spices.', price: 1690, category: 'APPETIZERS', image: appetizerImage },
  { id: 'app-27', name: 'Chicken Fajita Tacos', description: 'Grilled chicken strips seasoned with fajita spices topped with sour cream.', price: 1550, category: 'APPETIZERS', image: appetizerImage },

  // PIZZAS (Using first price)
  { id: 'pizza-01', name: 'Margarita Pizza', description: 'Oven-fired crust topped with tangy tomato sauce, mozzarella, and basil leaves.', price: 1350, category: 'PIZZAS', image: pizzaImage },
  { id: 'pizza-02', name: 'Chicken Fajita Pizza', description: 'Thin crust topped with black olives, onions, bell peppers & chicken.', price: 1490, category: 'PIZZAS', image: pizzaImage },
  { id: 'pizza-03', name: 'Briyanka Pizza', description: 'Featuring succulent prawns and calamari paired with mushrooms, melted mozzarella.', price: 2190, category: 'PIZZAS', image: pizzaImage },
  { id: 'pizza-04', name: 'Buffalo Pizza', description: 'A thin crust topped with marinara sauce, jalapenos, mushrooms, rocket leaves & chicken.', price: 1450, category: 'PIZZAS', image: pizzaImage },
  { id: 'pizza-05', name: 'Sundried Tomato Pizza', description: 'Topped with red bell pepper, yellow capsicum, capers, jalapeno, black olives & chicken.', price: 1550, category: 'PIZZAS', image: pizzaImage },
  { id: 'pizza-06', name: 'Beef Pepperoni Pizza', description: 'Topped with pepperoni, melted mozzarella, and blend of marinara sauce.', price: 1550, category: 'PIZZAS', image: pizzaImage },
  { id: 'pizza-07', name: 'Turkey Bacon Pizza', description: 'Topped with turkey bacon, cheese, rocket leaves, jalapenos & black olives.', price: 1550, category: 'PIZZAS', image: pizzaImage },
  { id: 'pizza-08', name: 'Chicken Caesar Pizza', description: 'Twist on the classic Caesar salad, featuring chicken, anchovy & cheese.', price: 1790, category: 'PIZZAS', image: pizzaImage },
  { id: 'pizza-09', name: 'Beef Steak Pizza', description: 'Topped with jalapenos, black olives, cheese, onions, fresh basil, rocket leaves.', price: 1550, category: 'PIZZAS', image: pizzaImage },
  { id: 'pizza-10', name: 'Beef Mince Pizza', description: 'A thin crust topped with our signature sauce, cheese, jalapenos, olives, bell peppers.', price: 1650, category: 'PIZZAS', image: pizzaImage },

  // BURGERS & SANDWICHES
  { id: 'burg-01', name: 'Grilled Chicken Jalapeno Burger', description: 'Chicken patty, jalapenos with iceberg, tomato slices, onion & assorted cheese.', price: 1550, category: 'BURGERS & SANDWICHES', image: burgerImage },
  { id: 'burg-02', name: 'Classic Beef Cheese Burger', description: 'A beef patty topped with iceberg lettuce, tomato slices, onion and melted cheddar cheese.', price: 1690, category: 'BURGERS & SANDWICHES', image: burgerImage },
  { id: 'burg-03', name: 'Bykea Heart Beef Burger', description: 'Adorned with onion slices, pickled cucumber, and peppery rocket leaves.', price: 1750, category: 'BURGERS & SANDWICHES', image: burgerImage },
  { id: 'burg-04', name: 'Roasted Mushroom Beef Burger', description: 'Beef patty nestled between soft buns and topped with Gouda cheese, roasted mushrooms.', price: 1650, category: 'BURGERS & SANDWICHES', image: burgerImage },
  { id: 'burg-05', name: 'Jal Double Beef Burger', description: 'Featuring Double beef patties, signature sauce and a double dose of cheese slices.', price: 1890, category: 'BURGERS & SANDWICHES', image: burgerImage },
  { id: 'burg-06', name: 'Thai Chicken Sandwich', description: 'Open-faced ciabatta bread. Topped with assorted vegetable with a blend of Gouda & mozzarella cheese.', price: 1750, category: 'BURGERS & SANDWICHES', image: burgerImage },
  { id: 'burg-07', name: 'Club Sandwich', description: 'Layers of chicken, fresh lettuce and juicy tomatoes sandwiched between toasted bread.', price: 1650, category: 'BURGERS & SANDWICHES', image: burgerImage },
  { id: 'burg-08', name: 'Chimichurri Beef Sandwich', description: 'Open-faced french bread layered with Beef and Chimichurri sauce.', price: 1850, category: 'BURGERS & SANDWICHES', image: burgerImage },
  { id: 'burg-09', name: 'Chipotle Crispy Burger', description: 'Crispy chicken fillet topped with zesty chipotle mayo.', price: 1490, category: 'BURGERS & SANDWICHES', image: burgerImage },
  { id: 'burg-10', name: 'Chipotle Beef Burger', description: 'Flame-grilled beef patty infused with smoky chipotle peppers and spices.', price: 1750, category: 'BURGERS & SANDWICHES', image: burgerImage },
  { id: 'burg-11', name: 'Croissant Chicken Sandwich', description: 'A buttery, flaky croissant filled with tender grilled chicken and scrambled eggs.', price: 1550, category: 'BURGERS & SANDWICHES', image: burgerImage },
  { id: 'burg-12', name: 'Croissant Beef Sandwich', description: 'A buttery fresh croissant filled with tender grilled beef and crispy turkey bacon.', price: 1750, category: 'BURGERS & SANDWICHES', image: burgerImage },

  // PASTAS
  { id: 'pasta-01', name: 'Mac N Cheese', description: 'Macaroni smothered in cheese sauce, topped with crispy turkey bacon.', price: 1590, category: 'PASTAS', image: pastaImage },
  { id: 'pasta-02', name: 'Tornado Pasta', description: 'Fettuccine pasta twirled in creamy red sauce. Topped with chicken, olives and Parmesan cheese.', price: 1790, category: 'PASTAS', image: pastaImage },
  { id: 'pasta-03', name: 'Fettuccine Alfredo Pasta', description: 'Fettuccine pasta smothered in a rich and creamy Alfredo sauce.', price: 1790, category: 'PASTAS', image: pastaImage },
  { id: 'pasta-04', name: 'Rigatoni Pasta with Chicken', description: 'Rigatoni pasta coated in a red sauce, accompanied by Chicken.', price: 1850, category: 'PASTAS', image: pastaImage },
  { id: 'pasta-05', name: 'Linguine Seafood Pasta', description: 'Calamari and Prawns with linguine pasta, cherry tomatoes, & celery.', price: 1850, category: 'PASTAS', image: pastaImage },
  { id: 'pasta-06', name: 'Salmon Pasta with Sun-Dried Tomato', description: 'Salmon fish paired with creamy sauce and sun-dried tomatoes.', price: 2850, category: 'PASTAS', image: pastaImage },
  { id: 'pasta-07', name: 'Creamy Prawns Linguine', description: 'Succulent prawns sautéed in infused cream sauce. Served over linguine pasta.', price: 1850, category: 'PASTAS', image: pastaImage },
  { id: 'pasta-08', name: 'Meat-ball pasta', description: 'Tender beef meatballs simmered in a rich marinara sauce with blend of four cheese.', price: 1790, category: 'PASTAS', image: pastaImage },
  { id: 'pasta-09', name: 'Parmesan Chicken', description: 'Tender beef meatballs simmered in a rich marinara sauce with blend of four cheese, served over rigatoni pasta.', price: 2390, category: 'PASTAS', image: pastaImage },
];
