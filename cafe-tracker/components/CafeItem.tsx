import React from 'react';
import { List } from 'react-native-paper';
import { Cafe } from '../types';

interface CafeItemProps {
  cafe: Cafe;
  onPress?: () => void;
}

export default function CafeItem({ cafe, onPress }: CafeItemProps) {
  const descriptionParts = [cafe.address, cafe.notes].filter(Boolean);
  const description = descriptionParts.join(' • ');
  return (
    <List.Item
      title={cafe.name}
      description={description || undefined}
      onPress={onPress}
      left={(props) => <List.Icon {...props} icon="coffee" />}
      right={(props) => <List.Subheader {...props}>{cafe.dishes.length}</List.Subheader>}
    />
  );
}