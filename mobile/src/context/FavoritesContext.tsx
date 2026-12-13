import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface FavoritesContextValue {
  favoriteRouteIds: number[];
  favoriteStopIds: number[];
  toggleFavoriteRoute: (routeId: number) => void;
  toggleFavoriteStop: (stopId: number) => void;
  isRouteFavorite: (routeId: number) => boolean;
  isStopFavorite: (stopId: number) => boolean;
}

const STORAGE_KEY = 'smart_nashik_favorites_v1';

const FavoritesContext = createContext<FavoritesContextValue>({
  favoriteRouteIds: [],
  favoriteStopIds: [],
  toggleFavoriteRoute: () => {},
  toggleFavoriteStop: () => {},
  isRouteFavorite: () => false,
  isStopFavorite: () => false,
});

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favoriteRouteIds, setFavoriteRouteIds] = useState<number[]>([1]);
  const [favoriteStopIds, setFavoriteStopIds] = useState<number[]>([1, 2]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        const parsed = JSON.parse(raw) as { routes?: number[]; stops?: number[] };
        if (Array.isArray(parsed.routes)) setFavoriteRouteIds(parsed.routes);
        if (Array.isArray(parsed.stops)) setFavoriteStopIds(parsed.stops);
      })
      .catch(() => {});
  }, []);

  const persist = (routes: number[], stops: number[]) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ routes, stops })).catch(() => {});
  };

  const toggleFavoriteRoute = (routeId: number) => {
    setFavoriteRouteIds((prev) => {
      const next = prev.includes(routeId) ? prev.filter((id) => id !== routeId) : [...prev, routeId];
      persist(next, favoriteStopIds);
      return next;
    });
  };

  const toggleFavoriteStop = (stopId: number) => {
    setFavoriteStopIds((prev) => {
      const next = prev.includes(stopId) ? prev.filter((id) => id !== stopId) : [...prev, stopId];
      persist(favoriteRouteIds, next);
      return next;
    });
  };

  return (
    <FavoritesContext.Provider
      value={{
        favoriteRouteIds,
        favoriteStopIds,
        toggleFavoriteRoute,
        toggleFavoriteStop,
        isRouteFavorite: (id) => favoriteRouteIds.includes(id),
        isStopFavorite: (id) => favoriteStopIds.includes(id),
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
