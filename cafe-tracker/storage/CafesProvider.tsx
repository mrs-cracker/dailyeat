import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Cafe, Dish } from '../types';
import { loadCafes, saveCafes, addCafe as storageAddCafe, updateCafe as storageUpdateCafe, deleteCafe as storageDeleteCafe, addDish as storageAddDish, updateDish as storageUpdateDish, deleteDish as storageDeleteDish } from './cafes';

interface CafesContextValue {
  cafes: Cafe[];
  loading: boolean;
  refresh: () => Promise<void>;
  addCafe: (data: Omit<Cafe, 'id' | 'dishes'> & { dishes?: Dish[] }) => Promise<void>;
  updateCafe: (cafe: Cafe) => Promise<void>;
  deleteCafe: (cafeId: string) => Promise<void>;
  addDish: (cafeId: string, dish: Omit<Dish, 'id'>) => Promise<void>;
  updateDish: (cafeId: string, dish: Dish) => Promise<void>;
  deleteDish: (cafeId: string, dishId: string) => Promise<void>;
}

const CafesContext = createContext<CafesContextValue | undefined>(undefined);

export const CafesProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [cafes, setCafes] = useState<Cafe[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    (async () => {
      const initial = await loadCafes();
      setCafes(initial);
      setLoading(false);
    })();
  }, []);

  const refresh = async () => {
    setLoading(true);
    const data = await loadCafes();
    setCafes(data);
    setLoading(false);
  };

  const addCafe = async (data: Omit<Cafe, 'id' | 'dishes'> & { dishes?: Dish[] }) => {
    const updated = await storageAddCafe(data);
    setCafes(updated);
  };

  const updateCafe = async (cafe: Cafe) => {
    const updated = await storageUpdateCafe(cafe);
    setCafes(updated);
  };

  const deleteCafe = async (cafeId: string) => {
    const updated = await storageDeleteCafe(cafeId);
    setCafes(updated);
  };

  const addDish = async (cafeId: string, dish: Omit<Dish, 'id'>) => {
    const updated = await storageAddDish(cafeId, dish);
    setCafes(updated);
  };

  const updateDish = async (cafeId: string, dish: Dish) => {
    const updated = await storageUpdateDish(cafeId, dish);
    setCafes(updated);
  };

  const deleteDish = async (cafeId: string, dishId: string) => {
    const updated = await storageDeleteDish(cafeId, dishId);
    setCafes(updated);
  };

  const value = useMemo(() => ({ cafes, loading, refresh, addCafe, updateCafe, deleteCafe, addDish, updateDish, deleteDish }), [cafes, loading]);

  return <CafesContext.Provider value={value}>{children}</CafesContext.Provider>;
};

export function useCafes(): CafesContextValue {
  const ctx = useContext(CafesContext);
  if (!ctx) throw new Error('useCafes must be used within CafesProvider');
  return ctx;
}