import { Category, Product, User } from '@/types';

export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    description: 'Electronic devices and gadgets',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Clothing',
    description: 'Fashion and apparel',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '3',
    name: 'Books',
    description: 'Books and literature',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    price: 199.99,
    categoryId: '1',
    category: mockCategories[0],
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400',
    ],
    stock: 50,
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Smartphone',
    description: 'Latest smartphone with advanced features',
    price: 699.99,
    categoryId: '1',
    category: mockCategories[0],
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
    ],
    stock: 30,
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '3',
    name: 'Cotton T-Shirt',
    description: 'Comfortable cotton t-shirt in various colors',
    price: 29.99,
    categoryId: '2',
    category: mockCategories[1],
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    ],
    stock: 100,
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '4',
    name: 'Programming Book',
    description: 'Learn modern web development',
    price: 49.99,
    categoryId: '3',
    category: mockCategories[2],
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400',
    ],
    stock: 25,
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
];

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@shop.com',
    name: 'Admin User',
    role: 'admin',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    email: 'user@shop.com',
    name: 'Regular User',
    role: 'user',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
];