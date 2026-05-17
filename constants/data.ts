import { Coffee, Notification, Order } from './types';

export const COFFEES: Coffee[] = [
  {
    id: '1',
    name: 'Cappuccino',
    description:
      'Cappuccino is a latte made with more foam than steamed milk, often with a sprinkle of cocoa powder or cinnamon on top.',
    roast: 'Medium Roasted',
    type: 'coffee',
    category: 'Cappuccino',
    // TODO: Replace with require('../assets/images/coffees/cappuccino1.jpg')
    image: { uri: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600' },
    ingredients: ['Coffee', 'Milk'],
    ratings: 4.5,
    reviewCount: 6879,
    prices: [
      { size: 'S', price: 4.2 },
      { size: 'M', price: 6.2 },
      { size: 'L', price: 8.2 },
    ],
    averagePrice: 4.2,
  },
  {
    id: '2',
    name: 'Cappuccino',
    description: 'A rich, velvety cappuccino topped with a thick layer of dense foam for a satisfying experience.',
    roast: 'Medium Roasted',
    type: 'coffee',
    category: 'Cappuccino',
    // TODO: Replace with require('../assets/images/coffees/cappuccino2.jpg')
    image: { uri: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600' },
    ingredients: ['Coffee', 'Foam'],
    ratings: 4.2,
    reviewCount: 5234,
    prices: [
      { size: 'S', price: 4.2 },
      { size: 'M', price: 6.2 },
      { size: 'L', price: 8.2 },
    ],
    averagePrice: 4.2,
  },
  {
    id: '3',
    name: 'Americano',
    description:
      'A smooth, bold black coffee made by diluting espresso with hot water, delivering rich espresso flavour with a lighter body.',
    roast: 'Dark Roasted',
    type: 'coffee',
    category: 'Americano',
    // TODO: Replace with require('../assets/images/coffees/americano.jpg')
    image: { uri: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=600' },
    ingredients: ['Coffee', 'Water'],
    ratings: 4.3,
    reviewCount: 4521,
    prices: [
      { size: 'S', price: 3.2 },
      { size: 'M', price: 5.2 },
      { size: 'L', price: 7.2 },
    ],
    averagePrice: 3.2,
  },
  {
    id: '4',
    name: 'Espresso',
    description:
      'A concentrated form of coffee served in small, strong shots. The base of many coffee drinks with a bold, intense flavour.',
    roast: 'Dark Roasted',
    type: 'coffee',
    category: 'Espresso',
    // TODO: Replace with require('../assets/images/coffees/espresso.jpg')
    image: { uri: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600' },
    ingredients: ['Coffee'],
    ratings: 4.7,
    reviewCount: 7891,
    prices: [
      { size: 'S', price: 3.5 },
      { size: 'M', price: 4.5 },
      { size: 'L', price: 5.5 },
    ],
    averagePrice: 3.5,
  },
  {
    id: '5',
    name: 'Macchiato',
    description:
      'An espresso "stained" with just a dash of milk or foam, balancing the boldness of espresso with a hint of creaminess.',
    roast: 'Light Roasted',
    type: 'coffee',
    category: 'Macchiato',
    // TODO: Replace with require('../assets/images/coffees/macchiato.jpg')
    image: { uri: 'https://images.unsplash.com/photo-1485808191679-5f86510bd9d4?w=600' },
    ingredients: ['Coffee', 'Milk'],
    ratings: 4.1,
    reviewCount: 3214,
    prices: [
      { size: 'S', price: 3.8 },
      { size: 'M', price: 5.8 },
      { size: 'L', price: 7.8 },
    ],
    averagePrice: 3.8,
  },
  {
    id: '6',
    name: 'Latte',
    description:
      'A smooth, creamy espresso-based drink with steamed milk and a light layer of foam. Perfect for everyday indulgence.',
    roast: 'Medium Roasted',
    type: 'coffee',
    category: 'Latte',
    // TODO: Replace with require('../assets/images/coffees/latte.jpg')
    image: { uri: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=600' },
    ingredients: ['Coffee', 'Milk', 'Foam'],
    ratings: 4.4,
    reviewCount: 6102,
    prices: [
      { size: 'S', price: 4.5 },
      { size: 'M', price: 6.5 },
      { size: 'L', price: 8.5 },
    ],
    averagePrice: 4.5,
  },
];

export const BEANS: Coffee[] = [
  {
    id: 'b1',
    name: 'Robusta Beans',
    description:
      'Arabica beans are by far the most popular type of coffee beans, making up about 60% of the world\'s coffee. These tasty beans originated many centuries ago in the highlands of Ethiopia, and may even be the first coffee beans ever consumed!',
    roast: 'Medium Roasted',
    type: 'beans',
    category: 'Beans',
    // TODO: Replace with require('../assets/images/beans/robusta.jpg')
    image: { uri: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600' },
    ingredients: ['Bean', 'Africa'],
    ratings: 4.5,
    reviewCount: 6879,
    origin: 'Africa',
    prices: [
      { size: '250gm', price: 10.5 },
      { size: '500gm', price: 18.0 },
      { size: '1000gm', price: 32.0 },
    ],
    averagePrice: 10.5,
  },
  {
    id: 'b2',
    name: 'Liberica Beans',
    description:
      'Liberica beans offer a distinct woody and smoky taste with a full body and unique aroma. Originated from West Africa, these rare beans are a premium, sought-after choice for enthusiasts.',
    roast: 'Dark Roasted',
    type: 'beans',
    category: 'Beans',
    // TODO: Replace with require('../assets/images/beans/liberica.jpg')
    image: { uri: 'https://images.unsplash.com/photo-1559525839-8f275eef4e69?w=600' },
    ingredients: ['Bean', 'Africa'],
    ratings: 4.3,
    reviewCount: 4521,
    origin: 'Africa',
    prices: [
      { size: '250gm', price: 12.0 },
      { size: '500gm', price: 22.0 },
      { size: '1000gm', price: 40.0 },
    ],
    averagePrice: 12.0,
  },
  {
    id: 'b3',
    name: 'Cappuccino Beans',
    description:
      'A premium cappuccino-grade blend with a smooth, bright flavour profile and notes of caramel and brown sugar. Sourced from South America\'s finest high-altitude farms.',
    roast: 'Light Roasted',
    type: 'beans',
    category: 'Beans',
    // TODO: Replace with require('../assets/images/beans/cappuccino.jpg')
    image: { uri: 'https://images.unsplash.com/photo-1506543730435-e2c1d4553a84?w=600' },
    ingredients: ['Bean', 'South America'],
    ratings: 4.6,
    reviewCount: 5234,
    origin: 'South America',
    prices: [
      { size: '250gm', price: 8.5 },
      { size: '500gm', price: 15.0 },
      { size: '1000gm', price: 28.0 },
    ],
    averagePrice: 8.5,
  },
];

export const CATEGORIES = ['All', 'Cappuccino', 'Espresso', 'Americano', 'Macchiato', 'Latte'];

export const NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    title: 'Order Confirmed! ☕',
    message: 'Your Cappuccino with Steamed Milk order is being prepared.',
    time: '2 min ago',
    read: false,
    icon: 'cafe',
  },
  {
    id: 'n2',
    title: 'Special Offer 🎁',
    message: 'Get 20% off on all Espresso orders this weekend only!',
    time: '1 hour ago',
    read: false,
    icon: 'gift',
  },
  {
    id: 'n3',
    title: 'Order Delivered ✅',
    message: 'Your order of Robusta Beans (250gm) has been delivered.',
    time: '3 hours ago',
    read: true,
    icon: 'checkmark-circle',
  },
  {
    id: 'n4',
    title: 'New Arrival 🌟',
    message: 'Introducing Ethiopian Yirgacheffe — our rarest beans yet.',
    time: '1 day ago',
    read: true,
    icon: 'star',
  },
  {
    id: 'n5',
    title: 'Loyalty Points 💰',
    message: 'You have earned 50 BrewPoints! Redeem on your next order.',
    time: '2 days ago',
    read: true,
    icon: 'wallet',
  },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'o1',
    date: '20th March 16:23',
    total: 74.4,
    status: 'delivered',
    items: [
      {
        id: '1',
        name: 'Cappuccino',
        description: '',
        roast: 'Medium Roasted',
        type: 'coffee',
        category: 'Cappuccino',
        image: { uri: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=200' },
        ingredients: ['Coffee', 'Milk'],
        ratings: 4.5,
        reviewCount: 6879,
        prices: [
          { size: 'S', price: 4.2 },
          { size: 'M', price: 6.2 },
          { size: 'L', price: 8.2 },
        ],
        averagePrice: 4.2,
        selectedSize: 'S',
        selectedPrice: 4.2,
        quantity: 2,
      },
    ],
  },
  {
    id: 'o2',
    date: '19th March 2023',
    total: 74.4,
    status: 'delivered',
    items: [
      {
        id: 'b1',
        name: 'Liberica Beans',
        description: '',
        roast: 'Dark Roasted',
        type: 'beans',
        category: 'Beans',
        image: { uri: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=200' },
        ingredients: ['Bean', 'Africa'],
        ratings: 4.3,
        reviewCount: 4521,
        origin: 'Africa',
        prices: [
          { size: '250gm', price: 4.2 },
          { size: '500gm', price: 6.2 },
          { size: '1000gm', price: 8.2 },
        ],
        averagePrice: 4.2,
        selectedSize: '250gm',
        selectedPrice: 4.2,
        quantity: 2,
      },
    ],
  },
];