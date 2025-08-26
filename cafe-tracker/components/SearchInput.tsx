import React from 'react';
import { Searchbar } from 'react-native-paper';

interface SearchInputProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
}

export default function SearchInput({ placeholder = 'Поиск', value, onChangeText }: SearchInputProps) {
  return (
    <Searchbar
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      autoCorrect={false}
      autoCapitalize="none"
    />
  );
}