import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CafesStackParamList, Cafe } from '../types';
import { useCafes } from '../storage/CafesProvider';

export type CafeFormScreenProps = NativeStackScreenProps<CafesStackParamList, 'CafeForm'>;

export default function CafeFormScreen({ route, navigation }: CafeFormScreenProps) {
  const { cafes, addCafe, updateCafe } = useCafes();
  const editingCafe = useMemo(() => cafes.find((c) => c.id === route.params?.cafeId), [cafes, route.params]);

  const [name, setName] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  useEffect(() => {
    if (editingCafe) {
      setName(editingCafe.name);
      setAddress(editingCafe.address || '');
      setNotes(editingCafe.notes || '');
    }
  }, [editingCafe]);

  const handleSave = async () => {
    if (!name.trim()) return;
    if (editingCafe) {
      const updated: Cafe = { ...editingCafe, name: name.trim(), address: address.trim() || undefined, notes: notes.trim() || undefined };
      await updateCafe(updated);
    } else {
      await addCafe({ name: name.trim(), address: address.trim() || undefined, notes: notes.trim() || undefined });
    }
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <TextInput label="Название кафе" value={name} onChangeText={setName} style={{ marginBottom: 12 }} />
      <TextInput label="Адрес" value={address} onChangeText={setAddress} style={{ marginBottom: 12 }} />
      <TextInput label="Заметки" value={notes} onChangeText={setNotes} multiline style={{ marginBottom: 24 }} />
      <Button mode="contained" onPress={handleSave} disabled={!name.trim()} style={{ marginBottom: 12 }}>
        Сохранить
      </Button>
      {editingCafe && (
        <View style={{ marginTop: 8 }}>
          <Button mode="outlined" onPress={() => navigation.navigate('DishForm', { cafeId: editingCafe.id })}>
            Добавить блюдо
          </Button>
        </View>
      )}
    </ScrollView>
  );
}