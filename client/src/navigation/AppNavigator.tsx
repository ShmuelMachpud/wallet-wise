// client/src/navigation/AppNavigator.tsx

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WalletsScreen } from '../screens/wallets/WalletsScreen';

export type RootStackParamList = {
  Wallets: undefined;
  // כאן תוסיף מסכים נוספים בעתיד
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#6200ee',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Wallets"
          component={WalletsScreen}
          options={{ title: 'הארנקים שלי' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};