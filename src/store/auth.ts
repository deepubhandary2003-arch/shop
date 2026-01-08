import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AuthState, User } from '@/types';

// Mock API calls - replace with real API
const mockLogin = async (email: string, password: string): Promise<User> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (email === 'admin@shop.com' && password === 'admin123') {
    return {
      id: '1',
      email: 'admin@shop.com',
      name: 'Admin User',
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }
  
  if (email === 'user@shop.com' && password === 'user123') {
    return {
      id: '2',
      email: 'user@shop.com',
      name: 'Regular User',
      role: 'user',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }
  
  throw new Error('Invalid credentials');
};

const mockRegister = async (email: string, password: string, name: string): Promise<User> => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    email,
    name,
    role: 'user',
    createdAt: new Date(),
    updatedAt: new Date(),
  };
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        try {
          const user = await mockLogin(email, password);
          set({ user, isAuthenticated: true });
        } catch (error) {
          throw error;
        }
      },
      register: async (email: string, password: string, name: string) => {
        try {
          const user = await mockRegister(email, password, name);
          set({ user, isAuthenticated: true });
        } catch (error) {
          throw error;
        }
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);