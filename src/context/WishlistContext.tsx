import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { isConvexConfigured } from '../lib/convex';
import { getSessionId } from '../lib/session';

interface WishlistContextType {
  wishlistIds: string[];
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  totalSaved: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const STORAGE_KEY = 'veloce_wishlist_ids_v1';

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const sessionId = getSessionId();
  const remoteWishlist = useQuery(
    api.wishlist.get,
    isConvexConfigured ? { sessionId } : 'skip'
  ) as { productIds: string[] } | null | undefined;
  const saveWishlist = useMutation(api.wishlist.set);
  const [hydrated, setHydrated] = useState(!isConvexConfigured);

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!isConvexConfigured || hydrated || remoteWishlist === undefined) return;

    if (remoteWishlist && Array.isArray(remoteWishlist.productIds)) {
      setWishlistIds(remoteWishlist.productIds);
    }
    setHydrated(true);
  }, [remoteWishlist, hydrated]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch (e) {
      console.error('Failed to sync wishlist with localStorage', e);
    }

    if (!isConvexConfigured || !hydrated) return;
    saveWishlist({ sessionId, productIds: wishlistIds }).catch((error) =>
      console.error('Failed to sync wishlist with Convex', error)
    );
  }, [wishlistIds, hydrated, sessionId, saveWishlist]);

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isWishlisted = (id: string) => wishlistIds.includes(id);

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        toggleWishlist,
        isWishlisted,
        totalSaved: wishlistIds.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
