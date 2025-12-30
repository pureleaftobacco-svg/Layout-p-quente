
import React from 'react';
import { Product, Category } from './types';

export const COLORS = {
  primaryRed: '#E31E24',
  primaryBlue: '#003399',
  primaryYellow: '#FFD700',
  darkBg: '#121212',
  lightBeige: 'linear-gradient(135deg, #f5f5f0 0%, #e8e8df 100%)'
};

export const NAVIGATION_LINKS = [
  { label: 'Produtos', href: '#' },
  { label: 'Tênis', href: '#' },
  { label: 'Chinelos', href: '#' },
  { label: 'Sobre', href: '#' },
  { label: 'Contato', href: '#' },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Mizuno Wave Prophecy 12',
    brand: 'Mizuno',
    price: 1599.90,
    oldPrice: 1799.90,
    image: 'https://picsum.photos/seed/shoe1/600/600',
    isNew: true,
    discount: '11% OFF'
  },
  {
    id: 2,
    name: 'Nike Air Max Pulse',
    brand: 'Nike',
    price: 899.90,
    oldPrice: 999.90,
    image: 'https://picsum.photos/seed/shoe2/600/600',
    discount: '10% OFF'
  },
  {
    id: 3,
    name: 'Adidas Ultraboost Light',
    brand: 'Adidas',
    price: 1199.90,
    image: 'https://picsum.photos/seed/shoe3/600/600',
    isNew: true
  },
  {
    id: 4,
    name: 'Asics Gel-Nimbus 25',
    brand: 'Asics',
    price: 949.90,
    oldPrice: 1099.90,
    image: 'https://picsum.photos/seed/shoe4/600/600',
    discount: '15% OFF'
  },
  {
    id: 5,
    name: 'Puma Velocity Nitro 2',
    brand: 'Puma',
    price: 649.90,
    image: 'https://picsum.photos/seed/shoe5/600/600',
    isNew: true
  }
];

export const CATEGORIES: Category[] = [
  { id: 1, name: 'Esportivos', image: 'https://picsum.photos/seed/cat1/400/500' },
  { id: 2, name: 'Casual', image: 'https://picsum.photos/seed/cat2/400/500' },
  { id: 3, name: 'Sandálias', image: 'https://picsum.photos/seed/cat3/400/500' },
  { id: 4, name: 'Acessórios', image: 'https://picsum.photos/seed/cat4/400/500' },
];
