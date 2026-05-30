// client/src/App.tsx

import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { PaperProvider, MD3LightTheme } from 'react-native-paper';
import { AppNavigator } from './navigation/AppNavigator';
import { useAuthStore } from './store/authStore';
import { COLORS } from './constants/colors';
import { I18nManager } from 'react-native';

// הפעל RTL לעברית
I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: COLORS.primary,
    secondary: COLORS.secondary,
    error: COLORS.error,
    background: COLORS.background,
    surface: COLORS.surface,
  },
};

const App: React.FC = () => {
  const loadAuth = useAuthStore((state) => state.loadAuth);

  useEffect(() => {
    loadAuth();
  }, []);

  return (
    <PaperProvider theme={theme}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.primary}
      />
      <AppNavigator />
    </PaperProvider>
  );
};

export default App;