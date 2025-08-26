import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CafesStackParamList, Dish } from '../types';
import { useCafes } from '../storage/CafesProvider';
import RatingStars from '../components/RatingStars';

export type DishFormScreenProps = NativeStackScreenProps<CafesStackParamList, 'DishForm'>;

export default function DishFormScreen({ route, navigation }: DishFormScreenProps) {
  const { cafes, addDish, updateDish } = useCafes();
  const cafe = useMemo(() => cafes.find((c) => c.id === route.params.cafeId), [cafes, route.params.cafeId]);
  const editingDish = useMemo(() => cafe?.dishes.find((d) => d.id === route.params.dishId), [cafe, route.params.dishId]);

  const [name, setName] = useState<string>('');
  const [rating, setRating] = useState<number>(3);
  const [review, setReview] = useState<string>('');

  useEffect(() => {
    if (editingDish) {
      setName(editingDish.name);
      setRating(editingDish.rating);
      setReview(editingDish.review || '');
    }
  }, [editingDish]);

  const handleSave = async () => {
    if (!cafe || !name.trim()) return;
    if (editingDish) {
      const next: Dish = { ...editingDish, name: name.trim(), rating, review: review.trim() || undefined };
      await updateDish(cafe.id, next);
    } else {
      await addDish(cafe.id, { name: name.trim(), rating, review: review.trim() || undefined });
    }
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <TextInput label="Название блюда" value={name} onChangeText={setName} style={{ marginBottom: 12 }} />
      <View style={{ marginBottom: 12 }}>
        <RatingStars value={rating} onChange={setRating} />
      </View>
      <TextInput label="Отзыв" value={review} onChangeText={setReview} multiline style={{ marginBottom: 24 }} />
      <Button mode="contained" onPress={handleSave} disabled={!name.trim()}>
        Сохранить
      </Button>
    </ScrollView>
  );
}