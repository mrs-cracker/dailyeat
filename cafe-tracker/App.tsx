import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider } from 'react-native-paper';
import { CafesProvider } from './storage/CafesProvider';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  return (
    <PaperProvider>
      <CafesProvider>
        <AppNavigator />
        <StatusBar style="auto" />
      </CafesProvider>
    </PaperProvider>
  );
}
