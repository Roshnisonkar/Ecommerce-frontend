'use client';

import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from '@/store';
import { fetchCurrentUser } from '@/store/slices/authSlice';
import { fetchCart } from '@/store/slices/cartSlice';
import { fetchWishlist } from '@/store/slices/wishlistSlice';

const SessionBootstrap = ({ children }) => {
  useEffect(() => {
    // Attempts silent session restore via the refresh-token cookie.
    // If it fails, the user is simply treated as logged out.
    store
      .dispatch(fetchCurrentUser())
      .unwrap()
      .then(() => {
        store.dispatch(fetchCart());
        store.dispatch(fetchWishlist());
      })
      .catch(() => {});
  }, []);

  return children;
};

export default function Providers({ children }) {
  return (
    <Provider store={store}>
      <SessionBootstrap>{children}</SessionBootstrap>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#12372A',
            color: '#F7F8F5',
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            borderRadius: '6px',
          },
          success: { iconTheme: { primary: '#238636', secondary: '#F7F8F5' } },
          error: { iconTheme: { primary: '#C73E3A', secondary: '#F7F8F5' } },
        }}
      />
    </Provider>
  );
}
