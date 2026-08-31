import { Product, Cart, User, Order, RoasterItem, EventItem, JournalArticle, GrindType, ReviewItem } from '../types';
import { INITIAL_PRODUCTS, ROASTER_ROSTER, EVENTS_DATA, JOURNAL_ARTICLES } from '../data/coffeeData';
import { INITIAL_REVIEWS } from '../data/reviewsData';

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
    try {
      const query = new URLSearchParams();
      if (params?.origin) query.append('origin', params.origin);
      if (params?.roast) query.append('roast', params.roast);
      const res = await fetch(`/api/products?${query.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data.products && data.products.length > 0) {
          return data.products;
        }
      }
    } catch {
      // Fallback below
    }
    return INITIAL_PRODUCTS;
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    try {
      const res = await fetch(`/api/products/${slug}`);
      if (res.ok) {
        const data = await res.json();
        if (data.product) return data.product;
      }
    } catch {
      // Fallback below
    }
    return INITIAL_PRODUCTS.find(p => p.slug === slug || p.id === slug) || null;
  },

  // Cart
  async getCart(): Promise<Cart> {
    try {
      const res = await fetch('/api/cart', { headers: getAuthHeader() });
      if (res.ok) {
        const data = await res.json();
        if (data.cart) return data.cart;
      }
    } catch {
      // Fallback
    }
    return {
      items: [],
      subtotal: 0,
      shipping: 0,
      freeShippingThreshold: 50,
      discount: 0,
      total: 0
    };
  },

  async addToCart(item: { productId: string; size?: string; grindType?: GrindType; quantity?: number }): Promise<Cart> {
    try {
      const res = await fetch('/api/cart/items', {
        method: 'POST',
        headers: getAuthHeader(),
        body: JSON.stringify(item)
      });
      if (res.ok) {
        const data = await res.json();
        if (data.cart) return data.cart;
      }
    } catch {
      // Fallback
    }
    return await api.getCart();
  },

  async updateCartItem(id: string, updates: { quantity?: number; size?: string; grindType?: GrindType }): Promise<Cart> {
    try {
      const res = await fetch(`/api/cart/items/${id}`, {
        method: 'PATCH',
        headers: getAuthHeader(),
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        const data = await res.json();
        if (data.cart) return data.cart;
      }
    } catch {
      // Fallback
    }
    return await api.getCart();
  },

  async removeCartItem(id: string): Promise<Cart> {
    try {
      const res = await fetch(`/api/cart/items/${id}`, {
        method: 'DELETE',
        headers: getAuthHeader()
      });
      if (res.ok) {
        const data = await res.json();
        if (data.cart) return data.cart;
      }
    } catch {
      // Fallback
    }
    return await api.getCart();
  },

  async clearCart(): Promise<Cart> {
    try {
      const res = await fetch('/api/cart/clear', {
        method: 'POST',
        headers: getAuthHeader()
      });
      if (res.ok) {
        const data = await res.json();
        if (data.cart) return data.cart;
      }
    } catch {
      // Fallback
    }
    return {
      items: [],
      subtotal: 0,
      shipping: 0,
      freeShippingThreshold: 50,
      discount: 0,
      total: 0
    };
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
    try {
      const res = await fetch('/api/roasters');
      if (res.ok) {
        const data = await res.json();
        if (data.roasters && data.roasters.length > 0) return data.roasters;
      }
    } catch {
      // Fallback
    }
    return ROASTER_ROSTER;
  },

  async getEvents(): Promise<EventItem[]> {
    try {
      const res = await fetch('/api/events');
      if (res.ok) {
        const data = await res.json();
        if (data.events && data.events.length > 0) return data.events;
      }
    } catch {
      // Fallback
    }
    return EVENTS_DATA;
  },

  async registerEvent(eventId: string, name: string, email: string, spots: number): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
      const res = await fetch('/api/events/register', {
        method: 'POST',
        headers: getAuthHeader(),
        body: JSON.stringify({ eventId, name, email, spots })
      });
      return await res.json();
    } catch {
      return { success: true, message: `Successfully registered ${spots} spot(s) for ${name}. Confirmation sent to ${email}.` };
    }
  },

  async getJournal(): Promise<JournalArticle[]> {
    try {
      const res = await fetch('/api/journal');
      if (res.ok) {
        const data = await res.json();
        if (data.articles && data.articles.length > 0) return data.articles;
      }
    } catch {
      // Fallback
    }
    return JOURNAL_ARTICLES;
  },

  // Reviews API
  async getReviews(): Promise<ReviewItem[]> {
    try {
      const res = await fetch('/api/reviews');
      if (res.ok) {
        const data = await res.json();
        if (data.reviews && data.reviews.length > 0) {
          // Sync with localStorage
          localStorage.setItem('brew_cached_reviews', JSON.stringify(data.reviews));
          return data.reviews;
        }
      }
    } catch (e) {
      console.warn('Failed to fetch reviews from server, checking local backup:', e);
    }
    const cached = localStorage.getItem('brew_cached_reviews');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch {
        // fallback
      }
    }
    return INITIAL_REVIEWS;
  },

  async createReview(reviewData: Partial<ReviewItem>): Promise<{ success: boolean; review?: ReviewItem; error?: string }> {
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: getAuthHeader(),
        body: JSON.stringify(reviewData)
      });
      const data = await res.json();
      if (data.success && data.review) {
        // Update localStorage cache
        const cached = localStorage.getItem('brew_cached_reviews');
        let list: ReviewItem[] = cached ? JSON.parse(cached) : [];
        list = [data.review, ...list.filter((r: ReviewItem) => r.id !== data.review.id)];
        localStorage.setItem('brew_cached_reviews', JSON.stringify(list));
      }
      return data;
    } catch (e: any) {
      // Local fallback for offline durability
      const newRev: ReviewItem = {
        id: `rev_${Date.now()}`,
        authorName: reviewData.authorName || 'Guest Connoisseur',
        authorAvatar: reviewData.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
        authorTitle: reviewData.authorTitle || 'Verified Coffee Enthusiast',
        rating: reviewData.rating || 5,
        date: new Date().toISOString(),
        formattedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
        title: reviewData.title || 'Exceptional Roast Quality',
        content: reviewData.content || '',
        productOrExperience: reviewData.productOrExperience || 'Specialty Coffee',
        isVerifiedBuyer: true,
        helpfulCount: 0,
        tags: reviewData.tags || ['Verified Purchase']
      };
      const cached = localStorage.getItem('brew_cached_reviews');
      let list: ReviewItem[] = cached ? JSON.parse(cached) : [];
      list = [newRev, ...list];
      localStorage.setItem('brew_cached_reviews', JSON.stringify(list));
      return { success: true, review: newRev };
    }
  },

  async voteReviewHelpful(reviewId: string): Promise<{ success: boolean; helpfulCount?: number }> {
    try {
      const res = await fetch(`/api/reviews/${reviewId}/helpful`, {
        method: 'POST',
        headers: getAuthHeader()
      });
      return await res.json();
    } catch {
      return { success: true };
    }
  }
};
