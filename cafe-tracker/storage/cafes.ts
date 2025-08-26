import AsyncStorage from '@react-native-async-storage/async-storage';
import { Cafe, Dish } from '../types';

const STORAGE_KEY = '@cafes';

export async function loadCafes(): Promise<Cafe[]> {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEY);
    if (!value) return [];
    const parsed: Cafe[] = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn('Failed to load cafes', error);
    return [];
  }
}

export async function saveCafes(cafes: Cafe[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cafes));
  } catch (error) {
    console.warn('Failed to save cafes', error);
  }
}

export function generateId(prefix: string = 'id'): string {
  const random = Math.random().toString(36).slice(2, 10);
  const time = Date.now().toString(36);
  return `${prefix}_${time}_${random}`;
}

export async function addCafe(newCafe: Omit<Cafe, 'id' | 'dishes'> & { dishes?: Dish[] }): Promise<Cafe[]> {
  const cafes = await loadCafes();
  const cafe: Cafe = {
    id: generateId('cafe'),
    name: newCafe.name.trim(),
    address: newCafe.address?.trim() || undefined,
    notes: newCafe.notes?.trim() || undefined,
    dishes: newCafe.dishes ?? [],
  };
  const updated = [cafe, ...cafes];
  await saveCafes(updated);
  return updated;
}

export async function updateCafe(updatedCafe: Cafe): Promise<Cafe[]> {
  const cafes = await loadCafes();
  const updated = cafes.map(c => (c.id === updatedCafe.id ? { ...updatedCafe } : c));
  await saveCafes(updated);
  return updated;
}

export async function deleteCafe(cafeId: string): Promise<Cafe[]> {
  const cafes = await loadCafes();
  const updated = cafes.filter(c => c.id !== cafeId);
  await saveCafes(updated);
  return updated;
}

export async function addDish(cafeId: string, newDish: Omit<Dish, 'id'>): Promise<Cafe[]> {
  const cafes = await loadCafes();
  const updated = cafes.map(c => {
    if (c.id !== cafeId) return c;
    const dish: Dish = { id: generateId('dish'), ...newDish };
    return { ...c, dishes: [dish, ...c.dishes] };
  });
  await saveCafes(updated);
  return updated;
}

export async function updateDish(cafeId: string, dish: Dish): Promise<Cafe[]> {
  const cafes = await loadCafes();
  const updated = cafes.map(c => {
    if (c.id !== cafeId) return c;
    const dishes = c.dishes.map(d => (d.id === dish.id ? { ...dish } : d));
    return { ...c, dishes };
  });
  await saveCafes(updated);
  return updated;
}

export async function deleteDish(cafeId: string, dishId: string): Promise<Cafe[]> {
  const cafes = await loadCafes();
  const updated = cafes.map(c => {
    if (c.id !== cafeId) return c;
    const dishes = c.dishes.filter(d => d.id !== dishId);
    return { ...c, dishes };
  });
  await saveCafes(updated);
  return updated;
}