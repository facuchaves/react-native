import React, { ReactElement } from 'react';
import { render } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '../theme';
import '../i18n';

const metrics = {
  frame: { x: 0, y: 0, width: 320, height: 640 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

export const renderWithProviders = (ui: ReactElement) =>
  render(
    <ThemeProvider>
      <SafeAreaProvider initialMetrics={metrics}>
        <NavigationContainer>{ui}</NavigationContainer>
      </SafeAreaProvider>
    </ThemeProvider>,
  );
