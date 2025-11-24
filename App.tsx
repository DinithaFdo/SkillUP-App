import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useColorScheme } from 'react-native';

import { store } from './src/redux/store';
import RootNavigator from './src/navigation/RootNavigator';
import { useAppDispatch } from './src/redux/hooks';
import { setTheme } from './src/redux/slices/themeSlice';
import { loadStoredData } from './src/utils/storage';

function AppContent() {
  const dispatch = useAppDispatch();
  const colorScheme = useColorScheme();

  useEffect(() => {
    // Load stored data on app start
    loadStoredData(dispatch);
    
    // Set initial theme based on system preference
    dispatch(setTheme(colorScheme || 'light'));
  }, [dispatch, colorScheme]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <RootNavigator />
        <StatusBar style="auto" />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
