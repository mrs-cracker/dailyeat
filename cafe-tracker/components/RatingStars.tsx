import React from 'react';
import { View, StyleSheet } from 'react-native';
import { IconButton } from 'react-native-paper';

interface RatingStarsProps {
  value: number;
  onChange?: (next: number) => void;
  size?: number;
}

const MAX_STARS = 5;

export default function RatingStars({ value, onChange, size = 22 }: RatingStarsProps) {
  const stars = Array.from({ length: MAX_STARS }, (_, i) => i + 1);
  return (
    <View style={styles.row}>
      {stars.map((s) => (
        <IconButton
          key={s}
          icon={s <= value ? 'star' : 'star-outline'}
          size={size}
          onPress={onChange ? () => onChange(s) : undefined}
          accessibilityLabel={`Оценка ${s}`}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});