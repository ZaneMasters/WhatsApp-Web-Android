import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { WhatsAppWebScreen } from './src/screens/WhatsAppWebScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <WhatsAppWebScreen />
    </SafeAreaProvider>
  );
}
