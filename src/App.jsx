import React, { useState, useEffect } from 'react';
import { ShoppingCart, Heart, Trash2, Plus, Minus, X, LayoutGrid, Package, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const PRODUCTS = [
  { id: 1, name: 'Quantum Watch', price: 299, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80', description: 'Experience time in another dimension.' },
  { id: 2, name: 'Nebula Buds', price: 159, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', description: 'Crystal clear sound from the stars.' },
  { id: 3, name: 'Lumina Speaker', price: 449, image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&q=80', description: 'Light up your world with sound.' },
  { id: 4, name: 'Orion Backpack', price: 120, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80', description: 'Carry your universe with ease.' },
  { id: 5, name: 'Solar Shades', price: 85, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80', description: 'Stylish protection from the sun.' },
  { id: 6, name: 'Cyber Mouse', price: 65, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80', description: 'Precision at your fingertips.' },
];

function App() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart')) || []);
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('wishlist')) || []);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      if (prev.find(item => item.id === product.id)) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className="glass" style={{ position: 'sticky', top: 0, zIndex: 100, height: 'var(--nav-height)', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Package size={32} color="var(--accent-primary)" />
            <h1 style={{ margin: 0, fontSize: '1.5rem', background: 'linear-gradient(to right, var(--accent-primary), var(--accent-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              LUXE SHOP
            </h1>
          </div>
          
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <button onClick={() => setIsWishlistOpen(true)} style={{ position: 'relative' }}>
              <Heart size={24} color={wishlist.length > 0 ? 'var(--accent-secondary)' : 'var(--text-primary)'} />
              {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
            </button>
            <button onClick={() => setIsCartOpen(true)} style={{ position: 'relative' }}>
              <ShoppingCart size={24} color="var(--text-primary)" />
              {cart.length > 0 && <span className="badge">{cart.length}</span>}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container" style={{ padding: '2rem 0', flex: 1 }}>
        <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '2rem' }}>Exclusive Collection</h2>
          <div className="glass-card" style={{ padding: '0.5rem 1rem', borderRadius: 'var(--border-radius-sm)', display: 'flex', gap: '1rem' }}>
            {['All', 'Gadgets', 'Style'].map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(cat)}
                style={{ color: activeCategory === cat ? 'var(--accent-primary)' : 'var(--text-muted)', fontWeight: 600 }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {PRODUCTS.map(product => (
            <motion.div 
              key={product.id}
              className="glass-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              style={{ borderRadius: 'var(--border-radius-md)', padding: '1rem', overflow: 'hidden' }}
            >
              <div style={{ position: 'relative', height: '200px', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden', marginBottom: '1rem' }}>
                <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <button 
                  onClick={() => toggleWishlist(product)}
                  className="glass"
                  style={{ position: 'absolute', top: '10px', right: '10px', padding: '8px', borderRadius: '50%' }}
                >
                  <Heart size={18} fill={wishlist.find(i => i.id === product.id) ? 'var(--accent-secondary)' : 'none'} color={wishlist.find(i => i.id === product.id) ? 'var(--accent-secondary)' : 'white'} />
                </button>
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{product.name}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem', minHeight: '3rem' }}>{product.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-gold)' }}>${product.price}</span>
                <button onClick={() => addToCart(product)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}>
                  <Plus size={18} /> Add
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass"
            style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' }}
            onClick={() => setIsCartOpen(false)}
          >
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="glass"
              style={{ width: '100%', maxWidth: '400px', height: '100%', padding: '2rem', display: 'flex', flexDirection: 'column' }}
              onClick={e => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Your Cart</h2>
                <button onClick={() => setIsCartOpen(false)}><X size={24} /></button>
              </div>

              <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1rem' }}>
                {cart.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
                    <ShoppingCart size={48} style={{ marginBottom: '1rem' }} />
                    <p>Your cart is empty.</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="glass-card" style={{ padding: '1rem', borderRadius: 'var(--border-radius-sm)', marginBottom: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: '1rem' }}>{item.name}</h4>
                        <p style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>${item.price}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                          <button onClick={() => updateQuantity(item.id, -1)} className="glass" style={{ padding: '2px', borderRadius: '4px' }}><Minus size={14} /></button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="glass" style={{ padding: '2px', borderRadius: '4px' }}><Plus size={14} /></button>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--error)' }}><Trash2 size={20} /></button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 700 }}>
                    <span>Total</span>
                    <span>${cartTotal}</span>
                  </div>
                  <button className="btn-primary" style={{ width: '100%', padding: '1rem' }}>Checkout Now</button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Wishlist Modal */}
      <AnimatePresence>
        {isWishlistOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass"
            style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}
            onClick={() => setIsWishlistOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass"
              style={{ width: '90%', maxWidth: '600px', maxHeight: '80vh', padding: '2rem', borderRadius: 'var(--border-radius-lg)', overflowY: 'auto' }}
              onClick={e => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Your Wishlist</h2>
                <button onClick={() => setIsWishlistOpen(false)}><X size={24} /></button>
              </div>

              {wishlist.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
                  <Heart size={48} style={{ marginBottom: '1rem' }} />
                  <p>Your wishlist is empty.</p>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.5rem' }}>
                  {wishlist.map(item => (
                    <div key={item.id} className="glass-card" style={{ padding: '0.8rem', borderRadius: 'var(--border-radius-sm)', position: 'relative' }}>
                      <button 
                        onClick={() => toggleWishlist(item)}
                        style={{ position: 'absolute', top: '5px', right: '5px', padding: '5px', borderRadius: '50%', background: 'rgba(0,0,0,0.3)', color: 'white' }}
                      >
                        <Trash2 size={14} />
                      </button>
                      <img src={item.image} alt={item.name} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px', marginBottom: '0.5rem' }} />
                      <h4 style={{ fontSize: '0.9rem', marginBottom: '0.2rem' }}>{item.name}</h4>
                      <p style={{ color: 'var(--accent-gold)', fontWeight: 600, fontSize: '1rem' }}>${item.price}</p>
                      <button 
                        onClick={() => { addToCart(item); toggleWishlist(item); }}
                        className="btn-primary" 
                        style={{ width: '100%', marginTop: '0.5rem', padding: '0.4rem', fontSize: '0.8rem' }}
                      >
                        Move to Cart
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="glass" style={{ marginTop: '3rem', padding: '2rem 0' }}>
        <div className="container" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>© 2026 LUXE SHOP. All rights reserved.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Contact Us</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
