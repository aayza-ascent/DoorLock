import {
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import RandomImageComponent from './src/RandomImageComponent';
import DoorLockComponent from './src/DoorLockComponent';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const [lockTrigger, setLockTrigger] = useState(Date.now());

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>🔑 Door Lock Checker!</Text>
      </View>
      <DoorLockComponent
        onToggle={() => setLockTrigger(Date.now())} // changes trigger
      />
      <RandomImageComponent
        folder="cuteGraphics"
        size={350}
        trigger={lockTrigger}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    paddingTop: 40,
  },
  header: {
    marginBottom: 20,
  },
  headerText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222',
    backgroundColor: '#F9F779',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 12,
  },
});

export default App;
