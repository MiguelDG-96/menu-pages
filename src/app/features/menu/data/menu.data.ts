import { MenuItem } from '../models/menu-item.model';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: 'Pizza Amazónica',
    description: 'Queso, jamón, chorizo y salsa especial',
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',
    category: 'Pizzas',
    isPopular: true,
    rating: 4.8,
    prepTime: '20 min'
  },
  {
    id: 2,
    name: 'Hamburguesa Royal',
    description: 'Carne premium, queso, tocino y huevo',
    price: 28.00,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
    category: 'Hamburguesas',
    isPopular: true,
    rating: 5.0,
    prepTime: '15 min'
  },
  {
    id: 3,
    name: 'Ceviche de Pescado',
    description: 'Pescado fresco marinado en limón',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1535567465397-7523840f2ae9?w=500&q=80',
    category: 'Mariscos',
    rating: 4.7,
    prepTime: '12 min'
  },
  {
    id: 4,
    name: 'Lomo Saltado',
    description: 'Trozos de lomo, cebolla y tomate',
    price: 38.00,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80',
    category: 'Criollos',
    isPopular: true,
    rating: 4.9,
    prepTime: '25 min'
  }
];
