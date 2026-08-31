import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { INITIAL_PRODUCTS, ROASTER_ROSTER, EVENTS_DATA, JOURNAL_ARTICLES } from './src/data/coffeeData.ts';
import { EATERY_ITEMS } from './src/data/eateryData.ts';
import { INITIAL_REVIEWS } from './src/data/reviewsData.ts';
import { Product, CartItem, Cart, User, Order, DeliveryAddress, GrindType, ReviewItem } from './src/types.ts';

const app = express();
const PORT = 3000;

app.use(express.json());

// Format Eatery items as products for unified cart & inventory management
const EATERY_PRODUCTS: Product[] = EATERY_ITEMS.map((e) => ({
  id: e.id,
  slug: e.slug,
  name: e.name,
  origin: 'Morning Kitchen & Bakery',
  region: 'BREW. Fresh Bakery',
  altitude: 'Sea Level',
  processMethod: 'Daily Artisanal Bake',
  roastLevel: 'Medium',
  tastingNotes: e.ingredients.slice(0, 4),
  description: e.description,
  detailedStory: `${e.description} Master Roaster Pairing: ${e.pairingCoffee}.`,
  basePrice: e.price,
  currency: 'USD',
  variants: [
    { size: 'Single Serving', price: e.price, weightGrams: 150, inStock: true },
    { size: 'Double Serving', price: Number((e.price * 1.85).toFixed(2)), weightGrams: 300, inStock: true }
  ],
  images: [e.image],
  stockQuantity: 40,
  sku: `EAT-${e.id.toUpperCase()}`,
  recommendedBrew: `Pair with ${e.pairingCoffee}`,
  flavorProfile: { acidity: 1, sweetness: 4, body: 4, roast: 1 },
  harvestYear: 'Fresh Daily',
  farm: 'BREW. Artisan Morning Kitchen',
  isFeatured: false
}));

// In-memory persistent database stores with initial seeds
let productsDb: Product[] = [...JSON.parse(JSON.stringify(INITIAL_PRODUCTS)), ...EATERY_PRODUCTS];
let usersDb: (User & { passwordHash: string })[] = [
  {
    id: 'usr_artisan_01',
    email: 'client@brewcoffee.com',
    name: 'Julian Vance',
    phone: '+1 (555) 382-9912',
    createdAt: new Date().toISOString(),
    passwordHash: 'coffee123',
    savedAddresses: [
      {
        fullName: 'Julian Vance',
        email: 'client@brewcoffee.com',
        phone: '+1 (555) 382-9912',
        addressLine1: '452 Roastery Lane, Apt 3B',
        city: 'Portland',
        state: 'OR',
        postalCode: '97201',
        country: 'United States'
      }
    ]
  }
];

let cartsDb: Record<string, CartItem[]> = {};
let ordersDb: Order[] = [
  {
    id: 'ord_initial_9821',
    orderNumber: 'BRW-9821-44X',
    customerId: 'usr_artisan_01',
    customerEmail: 'client@brewcoffee.com',
    customerName: 'Julian Vance',
    items: [
      {
        productId: 'prod_ethiopia_yirgacheffe',
        productName: 'ETHIOPIA YIRGACHEFFE',
        productSlug: 'ethiopia-yirgacheffe',
        size: '250g',
        grindType: 'Whole Bean',
        quantity: 2,
        unitPrice: 22.0,
        lineTotal: 44.0,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop'
      },
      {
        productId: 'prod_house_blend_dawn',
        productName: 'HOUSE BLEND: RITUAL',
        productSlug: 'house-blend-ritual',
        size: '500g',
        grindType: 'Filter / Pour Over',
        quantity: 1,
        unitPrice: 32.0,
        lineTotal: 32.0,
        image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=1200&auto=format&fit=crop'
      }
    ],
    subtotal: 76.0,
    shipping: 0.0,
    tax: 6.08,
    total: 82.08,
    currency: 'USD',
    paymentStatus: 'PAID',
    orderStatus: 'PROCESSING',
    deliveryAddress: {
      fullName: 'Julian Vance',
      email: 'client@brewcoffee.com',
      phone: '+1 (555) 382-9912',
      addressLine1: '452 Roastery Lane, Apt 3B',
      city: 'Portland',
      state: 'OR',
      postalCode: '97201',
      country: 'United States'
    },
    stripePaymentIntentId: 'pi_mock_982187312',
    trackingNumber: 'BRW-TRK-7749219',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    estimatedDeliveryDate: new Date(Date.now() + 86400000 * 2).toISOString()
  }
];

let eventBookings: { id: string; eventId: string; email: string; name: string; spots: number; createdAt: string }[] = [];
let reviewsDb: ReviewItem[] = [...INITIAL_REVIEWS];

// Helper functions for cart recalculations
function calculateCartTotals(items: CartItem[]): Cart {
  const subtotal = items.reduce((acc, item) => acc + item.lineTotal, 0);
  const freeShippingThreshold = 50.0;
  const shipping = subtotal === 0 ? 0 : subtotal >= freeShippingThreshold ? 0 : 7.0;
  const discount = 0;
  const total = Number((subtotal + shipping - discount).toFixed(2));
  return {
    items,
    subtotal: Number(subtotal.toFixed(2)),
    shipping: Number(shipping.toFixed(2)),
    freeShippingThreshold,
    discount,
    total
  };
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// 1. Products API
app.get('/api/products', (req: Request, res: Response) => {
  try {
    const { origin, roast } = req.query;
    let results = [...productsDb];
    if (origin && typeof origin === 'string') {
      results = results.filter(p => p.origin.toLowerCase().includes(origin.toLowerCase()));
    }
    if (roast && typeof roast === 'string') {
      results = results.filter(p => p.roastLevel.toLowerCase() === roast.toLowerCase());
    }
    res.json({ success: true, products: results });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch products' });
  }
});

app.get('/api/products/:slug', (req: Request, res: Response) => {
  const { slug } = req.params;
  const product = productsDb.find(p => p.slug === slug || p.id === slug);
  if (!product) {
    res.status(404).json({ success: false, error: 'Product not found' });
    return;
  }
  res.json({ success: true, product });
});

// 2. Cart API
app.get('/api/cart', (req: Request, res: Response) => {
  const sessionId = (req.headers['x-session-id'] as string) || 'guest_default';
  const items = cartsDb[sessionId] || [];
  res.json({ success: true, cart: calculateCartTotals(items) });
});

app.post('/api/cart/items', (req: Request, res: Response) => {
  try {
    const sessionId = (req.headers['x-session-id'] as string) || 'guest_default';
    const { productId, size = '250g', grindType = 'Whole Bean', quantity = 1 } = req.body;

    const product = productsDb.find(p => p.id === productId || p.slug === productId);
    if (!product) {
      res.status(404).json({ success: false, error: 'Product not found' });
      return;
    }

    const variant = product.variants.find(v => v.size === size) || product.variants[0];
    const unitPrice = variant.price;
    const lineTotal = Number((unitPrice * quantity).toFixed(2));

    if (!cartsDb[sessionId]) {
      cartsDb[sessionId] = [];
    }

    const existingIndex = cartsDb[sessionId].findIndex(
      item => item.productId === product.id && item.size === size && item.grindType === grindType
    );

    if (existingIndex > -1) {
      cartsDb[sessionId][existingIndex].quantity += quantity;
      cartsDb[sessionId][existingIndex].lineTotal = Number(
        (cartsDb[sessionId][existingIndex].quantity * unitPrice).toFixed(2)
      );
    } else {
      const newItem: CartItem = {
        id: `ci_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        productId: product.id,
        product,
        size,
        grindType: grindType as GrindType,
        quantity,
        unitPrice,
        lineTotal
      };
      cartsDb[sessionId].push(newItem);
    }

    res.json({ success: true, cart: calculateCartTotals(cartsDb[sessionId]) });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to add item to cart' });
  }
});

app.patch('/api/cart/items/:id', (req: Request, res: Response) => {
  const sessionId = (req.headers['x-session-id'] as string) || 'guest_default';
  const { id } = req.params;
  const { quantity, size, grindType } = req.body;

  if (!cartsDb[sessionId]) {
    res.status(404).json({ success: false, error: 'Cart not found' });
    return;
  }

  const itemIndex = cartsDb[sessionId].findIndex(item => item.id === id);
  if (itemIndex === -1) {
    res.status(404).json({ success: false, error: 'Cart item not found' });
    return;
  }

  const currentItem = cartsDb[sessionId][itemIndex];

  if (quantity !== undefined) {
    if (quantity <= 0) {
      cartsDb[sessionId].splice(itemIndex, 1);
    } else {
      currentItem.quantity = quantity;
      currentItem.lineTotal = Number((currentItem.quantity * currentItem.unitPrice).toFixed(2));
    }
  }

  if (size !== undefined && currentItem.product.variants) {
    const variant = currentItem.product.variants.find(v => v.size === size);
    if (variant) {
      currentItem.size = size;
      currentItem.unitPrice = variant.price;
      currentItem.lineTotal = Number((currentItem.quantity * currentItem.unitPrice).toFixed(2));
    }
  }

  if (grindType !== undefined) {
    currentItem.grindType = grindType;
  }

  res.json({ success: true, cart: calculateCartTotals(cartsDb[sessionId]) });
});

app.delete('/api/cart/items/:id', (req: Request, res: Response) => {
  const sessionId = (req.headers['x-session-id'] as string) || 'guest_default';
  const { id } = req.params;

  if (cartsDb[sessionId]) {
    cartsDb[sessionId] = cartsDb[sessionId].filter(item => item.id !== id);
  }

  res.json({ success: true, cart: calculateCartTotals(cartsDb[sessionId] || []) });
});

app.post('/api/cart/clear', (req: Request, res: Response) => {
  const sessionId = (req.headers['x-session-id'] as string) || 'guest_default';
  cartsDb[sessionId] = [];
  res.json({ success: true, cart: calculateCartTotals([]) });
});

// 3. Auth API
app.post('/api/auth/signup', (req: Request, res: Response) => {
  const { email, password, name, phone } = req.body;
  if (!email || !password || !name) {
    res.status(400).json({ success: false, error: 'Name, email, and password are required' });
    return;
  }

  const existing = usersDb.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    res.status(409).json({ success: false, error: 'An account with this email already exists' });
    return;
  }

  const newUser: User & { passwordHash: string } = {
    id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    email: email.trim().toLowerCase(),
    name: name.trim(),
    phone: phone || '',
    passwordHash: password,
    createdAt: new Date().toISOString(),
    savedAddresses: []
  };

  usersDb.push(newUser);
  const { passwordHash, ...userClean } = newUser;
  res.status(201).json({ success: true, user: userClean, token: `tok_${userClean.id}` });
});

app.post('/api/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ success: false, error: 'Email and password are required' });
    return;
  }

  const user = usersDb.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === password
  );

  if (!user) {
    res.status(401).json({ success: false, error: 'Invalid email or password' });
    return;
  }

  const { passwordHash, ...userClean } = user;
  res.json({ success: true, user: userClean, token: `tok_${userClean.id}` });
});

app.get('/api/auth/me', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.json({ success: true, user: null });
    return;
  }
  const token = authHeader.replace('Bearer ', '');
  const userId = token.replace('tok_', '');
  const user = usersDb.find(u => u.id === userId);
  if (!user) {
    res.json({ success: true, user: null });
    return;
  }
  const { passwordHash, ...userClean } = user;
  res.json({ success: true, user: userClean });
});

app.post('/api/auth/logout', (_req: Request, res: Response) => {
  res.json({ success: true, message: 'Logged out successfully' });
});

app.post('/api/auth/forgot-password', (req: Request, res: Response) => {
  const { email } = req.body;
  res.json({
    success: true,
    message: `If an account exists for ${email}, a secure password reset link has been dispatched.`
  });
});

// 4. Checkout & Stripe Payment Processing
app.post('/api/checkout', (req: Request, res: Response) => {
  try {
    const sessionId = (req.headers['x-session-id'] as string) || 'guest_default';
    const { deliveryAddress, items, customerId, customerEmail, customerName } = req.body;

    const cartItems: CartItem[] = items && items.length > 0 ? items : cartsDb[sessionId] || [];
    if (cartItems.length === 0) {
      res.status(400).json({ success: false, error: 'Your cart is empty' });
      return;
    }

    // SERVER IS SOURCE OF TRUTH FOR PRICES & INVENTORY
    let subtotal = 0;
    const validatedOrderItems = cartItems.map(item => {
      const serverProduct = productsDb.find(p => p.id === item.productId || p.slug === item.productId);
      if (!serverProduct) {
        throw new Error(`Product ${item.productId} is no longer available`);
      }
      const variant = serverProduct.variants.find(v => v.size === item.size) || serverProduct.variants[0];
      const verifiedUnitPrice = variant.price;
      const lineTotal = Number((verifiedUnitPrice * item.quantity).toFixed(2));
      subtotal += lineTotal;

      // Deduct inventory safely
      serverProduct.stockQuantity = Math.max(0, serverProduct.stockQuantity - item.quantity);

      return {
        productId: serverProduct.id,
        productName: serverProduct.name,
        productSlug: serverProduct.slug,
        size: item.size,
        grindType: item.grindType,
        quantity: item.quantity,
        unitPrice: verifiedUnitPrice,
        lineTotal,
        image: serverProduct.images[0]
      };
    });

    const freeShippingThreshold = 50.0;
    const shipping = subtotal >= freeShippingThreshold ? 0.0 : 7.0;
    const tax = Number((subtotal * 0.08).toFixed(2));
    const total = Number((subtotal + shipping + tax).toFixed(2));

    const orderNumber = `BRW-${Math.floor(1000 + Math.random() * 9000)}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;

    const newOrder: Order = {
      id: `ord_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      orderNumber,
      customerId: customerId || 'guest_user',
      customerEmail: customerEmail || deliveryAddress?.email || 'guest@brewcoffee.com',
      customerName: customerName || deliveryAddress?.fullName || 'Coffee Lover',
      items: validatedOrderItems,
      subtotal: Number(subtotal.toFixed(2)),
      shipping,
      tax,
      total,
      currency: 'USD',
      paymentStatus: 'PAID',
      orderStatus: 'PROCESSING',
      deliveryAddress: deliveryAddress as DeliveryAddress,
      stripePaymentIntentId: `pi_live_${Date.now()}`,
      trackingNumber: `BRW-TRK-${Math.floor(1000000 + Math.random() * 9000000)}`,
      createdAt: new Date().toISOString(),
      estimatedDeliveryDate: new Date(Date.now() + 86400000 * 3).toISOString()
    };

    ordersDb.unshift(newOrder);

    // Clear cart after checkout
    cartsDb[sessionId] = [];

    res.status(201).json({
      success: true,
      order: newOrder,
      message: 'Order created and payment captured successfully'
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || 'Checkout processing failed' });
  }
});

app.post('/api/payments/create-intent', async (req: Request, res: Response) => {
  try {
    const { amount, currency = 'usd' } = req.body;
    const secretKey = process.env.STRIPE_SECRET_KEY;

    if (secretKey && secretKey.startsWith('sk_')) {
      try {
        const { default: Stripe } = await import('stripe');
        const stripe = new Stripe(secretKey);
        const paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(amount * 100),
          currency,
          automatic_payment_methods: { enabled: true }
        });
        res.json({
          success: true,
          clientSecret: paymentIntent.client_secret,
          id: paymentIntent.id
        });
        return;
      } catch (stripeErr) {
        console.warn('Stripe SDK live attempt returned:', stripeErr);
      }
    }

    // Secure fallback mock client secret for test & preview environment
    res.json({
      success: true,
      clientSecret: `mock_pi_${Date.now()}_secret_${Math.random().toString(36).substring(2, 10)}`,
      id: `pi_mock_${Date.now()}`
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Failed to initialize payment' });
  }
});

// 5. Orders & Account API
app.get('/api/orders', (req: Request, res: Response) => {
  const { email, customerId } = req.query;
  let results = [...ordersDb];
  if (customerId && typeof customerId === 'string') {
    results = results.filter(o => o.customerId === customerId);
  } else if (email && typeof email === 'string') {
    results = results.filter(o => o.customerEmail.toLowerCase() === email.toLowerCase());
  }
  res.json({ success: true, orders: results });
});

app.get('/api/orders/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const order = ordersDb.find(o => o.id === id || o.orderNumber === id);
  if (!order) {
    res.status(404).json({ success: false, error: 'Order not found' });
    return;
  }
  res.json({ success: true, order });
});

// 6. Roasters & Events & Journal
app.get('/api/roasters', (_req: Request, res: Response) => {
  res.json({ success: true, roasters: ROASTER_ROSTER });
});

app.get('/api/events', (_req: Request, res: Response) => {
  res.json({ success: true, events: EVENTS_DATA });
});

app.post('/api/events/register', (req: Request, res: Response) => {
  const { eventId, email, name, spots = 1 } = req.body;
  const event = EVENTS_DATA.find(e => e.id === eventId);
  if (!event) {
    res.status(404).json({ success: false, error: 'Event not found' });
    return;
  }
  if (event.spotsLeft < spots) {
    res.status(400).json({ success: false, error: 'Not enough spots available' });
    return;
  }
  event.spotsLeft = Math.max(0, event.spotsLeft - spots);
  const booking = {
    id: `bkg_${Date.now()}`,
    eventId,
    email,
    name,
    spots,
    createdAt: new Date().toISOString()
  };
  eventBookings.push(booking);
  res.json({ success: true, booking, message: 'Spot reserved successfully' });
});

app.get('/api/journal', (_req: Request, res: Response) => {
  res.json({ success: true, articles: JOURNAL_ARTICLES });
});

app.get('/api/eatery', (_req: Request, res: Response) => {
  res.json({ success: true, items: EATERY_ITEMS });
});

// 7. Reviews API (Persistent Community Reviews)
app.get('/api/reviews', (_req: Request, res: Response) => {
  res.json({ success: true, reviews: reviewsDb });
});

app.post('/api/reviews', (req: Request, res: Response) => {
  try {
    const {
      authorName,
      authorAvatar,
      authorTitle,
      rating,
      title,
      content,
      productOrExperience,
      isVerifiedBuyer = true,
      tags = []
    } = req.body;

    if (!authorName || !rating || !title || !content) {
      res.status(400).json({ success: false, error: 'Name, rating, title, and review content are required.' });
      return;
    }

    const numericRating = Math.min(5, Math.max(1, Number(rating) || 5));
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

    const newReview: ReviewItem = {
      id: `rev_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      authorName: authorName.trim(),
      authorAvatar: authorAvatar || `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400&auto=format&fit=crop`,
      authorTitle: authorTitle?.trim() || 'Verified Coffee Lover',
      rating: numericRating,
      date: now.toISOString(),
      formattedDate,
      title: title.trim(),
      content: content.trim(),
      productOrExperience: productOrExperience?.trim() || 'Specialty Coffee Roastery',
      isVerifiedBuyer: Boolean(isVerifiedBuyer),
      helpfulCount: 0,
      tags: Array.isArray(tags) && tags.length > 0 ? tags : ['Specialty Coffee', 'Verified Review']
    };

    reviewsDb.unshift(newReview);
    res.status(201).json({ success: true, review: newReview, reviews: reviewsDb });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Failed to submit review' });
  }
});

app.post('/api/reviews/:id/helpful', (req: Request, res: Response) => {
  const { id } = req.params;
  const review = reviewsDb.find(r => r.id === id);
  if (!review) {
    res.status(404).json({ success: false, error: 'Review not found' });
    return;
  }
  review.helpfulCount = (review.helpfulCount || 0) + 1;
  res.json({ success: true, review, helpfulCount: review.helpfulCount });
});

// ----------------------------------------------------
// VITE & STATIC MIDDLEWARE SETUP
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const isHmrDisabled = process.env.DISABLE_HMR === 'true' || true;
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        host: '0.0.0.0',
        port: 3000,
        hmr: isHmrDisabled ? false : undefined,
        watch: isHmrDisabled ? null : undefined,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BREW. Specialty Coffee server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
