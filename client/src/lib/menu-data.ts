import toastImage from '@assets/generated_images/avocado_toast_on_artisanal_plate.png';
import pastaImage from '@assets/generated_images/truffle_cream_pasta.png';
import coffeeImage from '@assets/generated_images/latte_art_coffee.png';
import cakeImage from '@assets/generated_images/strawberry_cheesecake.png';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Breakfast' | 'Mains' | 'Beverages' | 'Desserts';
  image: string;
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Avocado Toast Royale',
    description: 'Sourdough, poached egg, chili flakes, microgreens.',
    price: 14.50,
    category: 'Breakfast',
    image: toastImage
  },
  {
    id: '2',
    name: 'Eggs Benedict',
    description: 'English muffin, smoked ham, hollandaise sauce.',
    price: 16.00,
    category: 'Breakfast',
    image: toastImage // Reusing for now, ideally unique
  },
  {
    id: '3',
    name: 'Truffle Cream Pasta',
    description: 'Wild mushrooms, truffle oil, parmesan, fettuccine.',
    price: 24.00,
    category: 'Mains',
    image: pastaImage
  },
  {
    id: '4',
    name: 'Grilled Salmon',
    description: 'Asparagus, lemon butter sauce, quinoa.',
    price: 28.50,
    category: 'Mains',
    image: pastaImage // Reusing
  },
  {
    id: '5',
    name: 'Artisan Cappuccino',
    description: 'Double shot espresso, silky steamed milk.',
    price: 5.50,
    category: 'Beverages',
    image: coffeeImage
  },
  {
    id: '6',
    name: 'Matcha Latte',
    description: 'Premium ceremonial grade matcha, oat milk.',
    price: 6.00,
    category: 'Beverages',
    image: coffeeImage // Reusing
  },
  {
    id: '7',
    name: 'Strawberry Cheesecake',
    description: 'New York style, fresh strawberry glaze.',
    price: 9.00,
    category: 'Desserts',
    image: cakeImage
  },
  {
    id: '8',
    name: 'Dark Chocolate Tart',
    description: 'Sea salt, caramel drizzle, cocoa nibs.',
    price: 8.50,
    category: 'Desserts',
    image: cakeImage // Reusing
  }
];
