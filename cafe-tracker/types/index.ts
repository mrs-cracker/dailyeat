export interface Dish {
  id: string;
  name: string;
  rating: number; // 1..5
  review?: string;
}

export interface Cafe {
  id: string;
  name: string;
  address?: string;
  notes?: string;
  dishes: Dish[];
}

export type CafesStackParamList = {
  CafesList: undefined;
  CafeDetail: { cafeId: string };
  CafeForm: { cafeId?: string } | undefined;
  DishForm: { cafeId: string; dishId?: string };
};

export type RootTabParamList = {
  Cafes: undefined; // hosts CafesStack
  Favorites: undefined;
};