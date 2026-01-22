
import { Product, User, Order, OrderStatus } from '../types';

// Deploy qilingan Railway server manzili (masalan: https://luxe-backend-production.up.railway.app/api)
const BASE_URL = 'https://your-railway-app-url.up.railway.app/api';

const getHeaders = () => {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const api = {
  login: async (email: string, pass: string): Promise<{ user: User; token: string }> => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: pass })
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Login failed');
    }
    const data = await response.json();
    return {
      user: { ...data.user, id: data.user.id || data.user._id },
      token: data.token
    };
  },

  register: async (userData: any): Promise<User> => {
    const response = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!response.ok) throw new Error('Registration failed');
    return response.json();
  },

  getProducts: async (): Promise<Product[]> => {
    const response = await fetch(`${BASE_URL}/products`);
    if (!response.ok) throw new Error('Failed to fetch products');
    const data = await response.json();
    return data.map((p: any) => ({ ...p, id: p._id }));
  },

  getProductById: async (id: string): Promise<Product> => {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Product not found');
    const p = await response.json();
    return { ...p, id: p._id };
  },

  upsertProduct: async (product: Partial<Product>): Promise<Product> => {
    const method = product.id ? 'PUT' : 'POST';
    const url = product.id ? `${BASE_URL}/products/${product.id}` : `${BASE_URL}/products`;
    
    const response = await fetch(url, {
      method,
      headers: getHeaders(),
      body: JSON.stringify(product)
    });
    const p = await response.json();
    return { ...p, id: p._id };
  },

  deleteProduct: async (id: string): Promise<void> => {
    await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
  },

  getOrders: async (userId?: string): Promise<Order[]> => {
    const url = userId ? `${BASE_URL}/orders/user/${userId}` : `${BASE_URL}/orders`;
    const response = await fetch(url, { headers: getHeaders() });
    const data = await response.json();
    return data.map((o: any) => ({ ...o, id: o._id }));
  },

  createOrder: async (order: any): Promise<Order> => {
    const response = await fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(order)
    });
    const o = await response.json();
    return { ...o, id: o._id };
  },

  updateOrderStatus: async (id: string, status: OrderStatus): Promise<Order> => {
    const response = await fetch(`${BASE_URL}/orders/${id}/status`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    const o = await response.json();
    return { ...o, id: o._id };
  }
};
