import React from 'react';
import { List, IconButton } from 'react-native-paper';
import { Dish } from '../types';
import RatingStars from './RatingStars';

interface DishItemProps {
  dish: Dish;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function DishItem({ dish, onEdit, onDelete }: DishItemProps) {
  return (
    <List.Item
      title={dish.name}
      description={dish.review || undefined}
      left={(props) => (
        <List.Icon {...props} icon={() => <RatingStars value={dish.rating} size={16} />} />
      )}
      right={(props) => (
        <>
          <IconButton {...props} icon="pencil" onPress={onEdit} accessibilityLabel="Редактировать" />
          <IconButton {...props} icon="delete" onPress={onDelete} accessibilityLabel="Удалить" />
        </>
      )}
    />
  );
}