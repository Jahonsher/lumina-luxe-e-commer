
import { Product, OrderStatus } from './types';

export const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home', 'Beauty', 'Sports'];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Minimalist Leather Watch',
    description: 'A sleek, timeless timepiece featuring genuine Italian leather and a brushed sapphire crystal face.',
    price: 199.99,
    category: 'Fashion',
    image: 'https://picsum.photos/id/175/800/600',
    stock: 15
  },
  {
    id: '2',
    title: 'Noise Cancelling Headphones',
    description: 'Immersive audio experience with industry-leading noise cancellation technology and 30-hour battery life.',
    price: 299.00,
    category: 'Electronics',
    image: 'https://picsum.photos/id/160/800/600',
    stock: 8
  },
  {
    id: '3',
    title: 'Modern Ergonomic Chair',
    description: 'Breathable mesh back with adjustable lumbar support and premium cushioning for long work hours.',
    price: 349.50,
    category: 'Home',
    image: 'https://picsum.photos/id/445/800/600',
    stock: 5
  },
  {
    id: '4',
    title: 'Smart Fitness Tracker',
    description: 'Track your steps, heart rate, and sleep quality with GPS tracking and water resistance.',
    price: 89.99,
    category: 'Electronics',
    image: 'https://picsum.photos/id/102/800/600',
    stock: 25
  },
  {
    id: '5',
    title: 'Natural Glow Serum',
    description: 'Revitalizing facial serum made with organic ingredients for a healthy, radiant complexion.',
    price: 45.00,
    category: 'Beauty',
    image: 'https://picsum.photos/id/111/800/600',
    stock: 50
  },
  {
    id: '6',
    title: 'Carbon Fiber Road Bike',
    description: 'High-performance lightweight frame designed for speed and comfort on any terrain.',
    price: 1299.00,
    category: 'Sports',
    image: 'https://picsum.photos/id/146/800/600',
    stock: 3
  }
];

export const APP_THEME = {
  primary: 'indigo-600',
  primaryHover: 'indigo-700',
  secondary: 'gray-900',
  accent: 'emerald-500'
};
