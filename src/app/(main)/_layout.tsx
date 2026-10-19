import { Stack } from 'expo-router';
import React, { type FC } from 'react';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme';

/**
 * The main stack: WelcomeBack and the overlay routes (modals and the sheet) drawn over it.
 * @returns {React.ReactElement} The layout.
 */
const MainLayout: FC = (): React.ReactElement => {
  const { theme } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors[theme]?.background }
      }}
    >
      <Stack.Screen name="welcome-back" />
      <Stack.Screen
        name="explore-modal"
        options={{
          presentation: 'transparentModal',
          animation: 'slide_from_bottom',
          contentStyle: { backgroundColor: Colors[theme]?.transparent }
        }}
      />
      <Stack.Screen
        name="nature-modal"
        options={{
          presentation: 'transparentModal',
          animation: 'slide_from_bottom',
          contentStyle: { backgroundColor: Colors[theme]?.transparent }
        }}
      />
      <Stack.Screen
        name="ava-mitchell-sheet"
        options={{
          presentation: 'transparentModal',
          animation: 'slide_from_bottom',
          contentStyle: { backgroundColor: Colors[theme]?.transparent }
        }}
      />
      <Stack.Screen
        name="food-modal"
        options={{
          presentation: 'transparentModal',
          animation: 'slide_from_bottom',
          contentStyle: { backgroundColor: Colors[theme]?.transparent }
        }}
      />
    </Stack>
  );
};

export default MainLayout;
