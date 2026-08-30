import { Product, Cart, User, Order, RoasterItem, EventItem, JournalArticle, GrindType } from '../types';

// Helper to get or create a persistent guest session ID
function getSessionId(): string {
  let sid = localStorage.getItem('brew_session_id');
  if (!sid) {
    sid = 'ses_' + Math.random().toString(36).substring(2, 12) + '_' + Date.now();
    localStorage.setItem('brew_session_id', sid);
  }
  return sid;
}

function getAuthHeader(): Record<string, string> {
  const token = localStorage.getItem('brew_auth_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'x-session-id': getSessionId()
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export const api = {
  // Products
  async getProducts(params?: { origin?: string; roast?: string }): Promise<Product[]> {
    const query = new URLSearchParams();
    if (params?.origin) query.append('origin', params.origin);
    if (params?.roast) query.append('roast', params.roast);
    const res = await fetch(`/api/products?${query.toString()}`);
    const data = await res.json();
    return data.products || [];
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    const res = await fetch(`/api/products/${slug}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data.product || null;
  },

  // Cart
  async getCart(): Promise<Cart> {
    const res = await fetch('/api/cart', { headers: getAuthHeader() });
    const data = await res.json();
    return data.cart;
  },

  async addToCart(item: { productId: string; size?: string; grindType?: GrindType; quantity?: number }): Promise<Cart> {
    const res = await fetch('/api/cart/items', {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify(item)
    });
    const data = await res.json();
    return data.cart;
  },

  async updateCartItem(id: string, updates: { quantity?: number; size?: string; grindType?: GrindType }): Promise<Cart> {
    const res = await fetch(`/api/cart/items/${id}`, {
      method: 'PATCH',
      headers: getAuthHeader(),
      body: JSON.stringify(updates)
    });
    const data = await res.json();
    return data.cart;
  },

  async removeCartItem(id: string): Promise<Cart> {
    const res = await fetch(`/api/cart/items/${id}`, {
      method: 'DELETE',
      headers: getAuthHeader()
    });
    const data = await res.json();
    return data.cart;
  },

  async clearCart(): Promise<Cart> {
    const res = await fetch('/api/cart/clear', {
      method: 'POST',
      headers: getAuthHeader()
    });
    const data = await res.json();
    return data.cart;
  },

  // Checkout & Payment
  async checkout(orderData: {
    deliveryAddress: any;
    items?: any[];
    customerId?: string;
    customerEmail?: string;
    customerName?: string;
  }): Promise<{ success: boolean; order?: Order; error?: string }> {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify(orderData)
    });
    return res.json();
  },

  async createPaymentIntent(amount: number): Promise<{ success: boolean; clientSecret?: string; id?: string; error?: string }> {
    const res = await fetch('/api/payments/create-intent', {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ amount })
    });
    return res.json();
  },

  // Auth
  async signup(data: { name: string; email: string; password: string; phone?: string }): Promise<{ success: boolean; user?: User; token?: string; error?: string }> {
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (result.success && result.token) {
      localStorage.setItem('brew_auth_token', result.token);
    }
    return result;
  },

  async login(data: { email: string; password: string }): Promise<{ success: boolean; user?: User; token?: string; error?: string }> {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (result.success && result.token) {
      localStorage.setItem('brew_auth_token', result.token);
    }
    return result;
  },

  async getMe(): Promise<User | null> {
    try {
      const res = await fetch('/api/auth/me', { headers: getAuthHeader() });
      const data = await res.json();
      return data.user || null;
    } catch {
      return null;
    }
  },

  async logout(): Promise<void> {
    localStorage.removeItem('brew_auth_token');
    await fetch('/api/auth/logout', { method: 'POST', headers: getAuthHeader() });
  },

  async forgotPassword(email: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    return res.json();
  },

  // Orders
  async getOrders(params?: { customerId?: string; email?: string }): Promise<Order[]> {
    const query = new URLSearchParams();
    if (params?.customerId) query.append('customerId', params.customerId);
    if (params?.email) query.append('email', params.email);
    const res = await fetch(`/api/orders?${query.toString()}`, { headers: getAuthHeader() });
    const data = await res.json();
    return data.orders || [];
  },

  async getOrderById(id: string): Promise<Order | null> {
    const res = await fetch(`/api/orders/${id}`, { headers: getAuthHeader() });
    if (!res.ok) return null;
    const data = await res.json();
    return data.order || null;
  },

  // Roasters, Events, Journal
  async getRoasters(): Promise<RoasterItem[]> {
    const res = await fetch('/api/roasters');
    const data = await res.json();
    return data.roasters || [];
  },

  async getEvents(): Promise<EventItem[]> {
    const res = await fetch('/api/events');
    const data = await res.json();
    return data.events || [];
  },

  async registerEvent(eventId: string, name: string, email: string, spots: number): Promise<{ success: boolean; message?: string; error?: string }> {
    const res = await fetch('/api/events/register', {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ eventId, name, email, spots })
    });
    return res.json();
  },

  async getJournal(): Promise<JournalArticle[]> {
    const res = await fetch('/api/journal');
    const data = await res.json();
    return data.articles || [];
  }
};
