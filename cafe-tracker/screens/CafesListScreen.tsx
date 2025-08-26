import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { FAB, List, ActivityIndicator } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CafesStackParamList, Cafe } from '../types';
import { useCafes } from '../storage/CafesProvider';
import CafeItem from '../components/CafeItem';
import SearchInput from '../components/SearchInput';

export type CafesListScreenProps = NativeStackScreenProps<CafesStackParamList, 'CafesList'>;

export default function CafesListScreen({ navigation }: CafesListScreenProps) {
  const { cafes, loading } = useCafes();
  const [query, setQuery] = useState<string>('');

  const filtered: Cafe[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cafes;
    return cafes.filter((c) => c.name.toLowerCase().includes(q));
  }, [cafes, query]);

  return (
    <View style={{ flex: 1 }}>
      <SearchInput placeholder="Поиск по названию" value={query} onChangeText={setQuery} />
      {loading ? (
        <ActivityIndicator style={{ marginTop: 20 }} />
      ) : (
        <List.Section>
          {filtered.map((cafe) => (
            <CafeItem key={cafe.id} cafe={cafe} onPress={() => navigation.navigate('CafeDetail', { cafeId: cafe.id })} />
          ))}
        </List.Section>
      )}

      <FAB
        icon="plus"
        style={{ position: 'absolute', right: 16, bottom: 16 }}
        onPress={() => navigation.navigate('CafeForm')}
        accessibilityLabel="Добавить кафе"
      />
    </View>
  );
}