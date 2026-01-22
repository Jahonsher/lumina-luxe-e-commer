
import { Product, User, Order, UserRole, OrderStatus, CartItem } from '../types';
import { INITIAL_PRODUCTS } from '../constants';

// Simulated DB initialization
const getStored = <T,>(key: string, initial: T): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : initial;
};

const setStored = <T,>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const api = {
  // Auth
  login: async (email: string, pass: string): Promise<{ user: User; token: string }> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = getStored<User[]>('users', []);
        const user = users.find(u => u.email === email);
        if (user) {
          resolve({ user, token: 'mock-jwt-token-' + user.id });
        } else if (email === 'admin@luxe.com' && pass === 'admin123') {
          const admin: User = { id: 'admin-1', name: 'Admin User', email: 'admin@luxe.com', role: UserRole.ADMIN };
          resolve({ user: admin, token: 'mock-jwt-token-admin' });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 800);
    });
  },

  register: async (userData: Omit<User, 'id' | 'role'>): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const users = getStored<User[]>('users', []);
        const newUser: User = { ...userData, id: Math.random().toString(36).substr(2, 9), role: UserRole.USER };
        setStored('users', [...users, newUser]);
        resolve(newUser);
      }, 800);
    });
  },

  // Products
  getProducts: async (): Promise<Product[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getStored('products', INITIAL_PRODUCTS));
      }, 400);
    });
  },

  getProductById: async (id: string): Promise<Product | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const products = getStored<Product[]>('products', INITIAL_PRODUCTS);
        resolve(products.find(p => p.id === id));
      }, 200);
    });
  },

  upsertProduct: async (product: Partial<Product>): Promise<Product> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const products = getStored<Product[]>('products', INITIAL_PRODUCTS);
        let updatedProduct: Product;
        if (product.id) {
          const index = products.findIndex(p => p.id === product.id);
          updatedProduct = { ...products[index], ...product };
          products[index] = updatedProduct;
        } else {
          updatedProduct = {
            ...(product as Omit<Product, 'id'>),
            id: Math.random().toString(36).substr(2, 9),
            image: product.image || `https://picsum.photos/seed/${Math.random()}/800/600`
          } as Product;
          products.push(updatedProduct);
        }
        setStored('products', products);
        resolve(updatedProduct);
      }, 500);
    });
  },

  deleteProduct: async (id: string): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const products = getStored<Product[]>('products', INITIAL_PRODUCTS);
        setStored('products', products.filter(p => p.id !== id));
        resolve();
      }, 300);
    });
  },

  // Orders
  getOrders: async (userId?: string): Promise<Order[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const orders = getStored<Order[]>('orders', []);
        if (userId) {
          resolve(orders.filter(o => o.userId === userId));
        }
        resolve(orders);
      }, 400);
    });
  },

  createOrder: async (order: Omit<Order, 'id' | 'createdAt' | 'status'>): Promise<Order> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const orders = getStored<Order[]>('orders', []);
        const newOrder: Order = {
          ...order,
          id: 'ORD-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
          status: OrderStatus.PENDING,
          createdAt: new Date().toISOString()
        };
        setStored('orders', [...orders, newOrder]);
        resolve(newOrder);
      }, 600);
    });
  },

  updateOrderStatus: async (id: string, status: OrderStatus): Promise<Order> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const orders = getStored<Order[]>('orders', []);
        const index = orders.findIndex(o => o.id === id);
        if (index === -1) return reject(new Error('Order not found'));
        orders[index].status = status;
        setStored('orders', orders);
        resolve(orders[index]);
      }, 400);
    });
  }
};
