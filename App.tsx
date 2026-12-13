import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { hydrateInkBook } from './src/ink/inkBookStore';
import { InkNavigator } from './src/navigation/InkNavigator';
import { inkColors } from './src/theme/inkColors';

export default function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let live = true;
    hydrateInkBook().finally(() => {
      if (live) {
        setOpen(true);
      }
    });
    return () => {
      live = false;
    };
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        {open ? (
          <InkNavigator />
        ) : (
          <View style={styles.boot}>
            <ActivityIndicator color={inkColors.gold} />
          </View>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: inkColors.field,
  },
  boot: {
    flex: 1,
    backgroundColor: inkColors.field,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
