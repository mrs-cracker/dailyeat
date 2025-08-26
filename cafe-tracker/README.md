# Cafe Tracker (Expo + TypeScript)

Личное приложение для отслеживания кафе и блюд. Хранение локально в AsyncStorage. Навигация: вкладки (Кафе, Избранное) и стек внутри раздела «Кафе».

## Запуск

- Установить зависимости:
```bash
npm install
```

- Запустить Expo Dev Server:
```bash
npm run start
```

- Открыть на устройстве:
  - Android: `npm run android` (эмулируется при установленном Android SDK/эмуляторе) или сканируйте QR в приложении Expo Go
  - iOS: `npm run ios` (на macOS с Xcode) или Expo Go на устройстве
  - Web: `npm run web`

## Технологии
- React Native, TypeScript, Expo
- React Navigation (Tabs + Native Stack)
- React Native Paper (UI)
- AsyncStorage (персистентность)

## Структура
```
components/
  CafeItem.tsx
  DishItem.tsx
  RatingStars.tsx
  SearchInput.tsx
navigation/
  AppNavigator.tsx
screens/
  CafesListScreen.tsx
  CafeFormScreen.tsx
  CafeDetailScreen.tsx
  DishFormScreen.tsx
  FavoritesScreen.tsx
storage/
  cafes.ts
  CafesProvider.tsx
types/
  index.ts
```

## Данные
```ts
interface Cafe {
  id: string;
  name: string;
  address?: string;
  notes?: string;
  dishes: Dish[];
}

interface Dish {
  id: string;
  name: string;
  rating: number;
  review?: string;
}
```