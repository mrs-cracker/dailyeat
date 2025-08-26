import React, { useMemo } from 'react';
import { View } from 'react-native';
import { FAB, List, ActivityIndicator, Button } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CafesStackParamList, Cafe } from '../types';
import { useCafes } from '../storage/CafesProvider';
import DishItem from '../components/DishItem';

export type CafeDetailScreenProps = NativeStackScreenProps<CafesStackParamList, 'CafeDetail'>;

export default function CafeDetailScreen({ route, navigation }: CafeDetailScreenProps) {
  const { cafes, deleteDish, deleteCafe } = useCafes();
  const cafe: Cafe | undefined = useMemo(() => cafes.find((c) => c.id === route.params.cafeId), [cafes, route.params.cafeId]);

  if (!cafe) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <List.Section>
        <List.Subheader>{cafe.address || cafe.notes ? [cafe.address, cafe.notes].filter(Boolean).join(' • ') : undefined}</List.Subheader>
        {cafe.dishes.map((dish) => (
          <DishItem
            key={dish.id}
            dish={dish}
            onEdit={() => navigation.navigate('DishForm', { cafeId: cafe.id, dishId: dish.id })}
            onDelete={async () => {
              await deleteDish(cafe.id, dish.id);
            }}
          />
        ))}
      </List.Section>

      <View style={{ padding: 16, gap: 8 }}>
        <Button mode="outlined" onPress={() => navigation.navigate('CafeForm', { cafeId: cafe.id })}>
          Редактировать кафе
        </Button>
        <Button mode="text" onPress={async () => { await deleteCafe(cafe.id); navigation.goBack(); }}>
          Удалить кафе
        </Button>
      </View>

      <FAB
        icon="plus"
        style={{ position: 'absolute', right: 16, bottom: 16 }}
        onPress={() => navigation.navigate('DishForm', { cafeId: cafe.id })}
        accessibilityLabel="Добавить блюдо"
      />
    </View>
  );
}