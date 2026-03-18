/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import EntitiesList from './src/components/EntitiesList';
import { ThemeProvider, useTheme } from './src/theme';

function App() {
  const { isDark } = useTheme();

  return (
      <SafeAreaProvider>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
        <AppContent />
      </SafeAreaProvider>
  );
}

function AppContent() {

  return (
    <ThemeProvider>
      <View style={styles.container}>
        <EntitiesList/>
      </View>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
