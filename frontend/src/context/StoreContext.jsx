import { createContext, useContext, useEffect, useState } from 'react';
import { apiFetch } from '../api/client';
import { PRODUCTS as FALLBACK_PRODUCTS } from '../data/products';

const StoreContext = createContext(null);
const TOKEN_KEY = 'luxe_threads_token';

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [bagCount, setBagCount] = useState(2);
  const [wishlist, setWishlist] = useState([
    'noir-gold-draped-silk-gown',
    'ivory-raw-silk-shirt',
    'kids-zari-kurta-set',
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [user, setUser] = useState(null);
  const [accountOpen, setAccountOpen] = useState(false);

  // Load products from backend API (falls back to bundled catalog if backend is offline)
  useEffect(() => {
    let cancelled = false;
    apiFetch('/products')
      .then((data) => {
        if (!cancelled && Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        }
      })
      .catch(() => {
        // Keep fallback catalog when backend/MongoDB is not running
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Restore authenticated user session if token exists
  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }
    let cancelled = false;
    apiFetch('/auth/me', { token })
      .then((data) => {
        if (!cancelled && data.user) {
          setUser(data.user);
          if (Array.isArray(data.user.wishlist)) setWishlist(data.user.wishlist);
          if (Array.isArray(data.user.cart)) {
            setBagCount(data.user.cart.reduce((sum, item) => sum + item.quantity, 0));
          }
        }
      })
      .catch(() => {
        if (!cancelled) {
          localStorage.removeItem(TOKEN_KEY);
          setToken('');
          setUser(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const login = async (email, password) => {
    const data = await apiFetch('/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    localStorage.setItem(TOKEN_KEY, data.token);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const register = async (name, email, password) => {
    const data = await apiFetch('/auth/register', {
      method: 'POST',
      body: { name, email, password },
    });
    localStorage.setItem(TOKEN_KEY, data.token);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setUser(null);
    setBagCount(2);
  };

  const addToBag = async (quantity = 1, details = null) => {
    setBagCount((prev) => prev + quantity);
    if (token && details?.productSlug) {
      try {
        const data = await apiFetch('/cart', {
          method: 'POST',
          token,
          body: {
            productSlug: details.productSlug,
            color: details.color,
            size: details.size,
            quantity,
          },
        });
        setBagCount(data.count);
      } catch {
        // Keep optimistic UI count
      }
    }
  };

  const toggleWishlist = async (slug) => {
    setWishlist((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
    if (token) {
      try {
        const data = await apiFetch('/wishlist/toggle', {
          method: 'POST',
          token,
          body: { productSlug: slug },
        });
        setWishlist(data.wishlist);
      } catch {
        // Keep optimistic UI state
      }
    }
  };

  const isWishlisted = (slug) => wishlist.includes(slug);

  return (
    <StoreContext.Provider
      value={{
        products,
        bagCount,
        addToBag,
        wishlistCount: wishlist.length,
        toggleWishlist,
        isWishlisted,
        searchQuery,
        setSearchQuery,
        token,
        user,
        login,
        register,
        logout,
        accountOpen,
        setAccountOpen,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
