import React, { useState, useEffect } from 'react';
import { Image, TouchableOpacity, StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const padlocks = {
  lockedPadlock: require('../imgs/padlock/locked-padlock.png'),
  unlockedPadlock: require('../imgs/padlock/unlocked-padlock.png'),
};

export default function DoorLockComponent({
  size = 200,
  onToggle,
}: {
  size?: number;
  onToggle?: (newState: boolean) => void;
}) {
  const [isDoorLocked, setIsDoorLocked] = useState(true);
  const [updatedLockTime, setUpdatedLockTime] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const savedLock = await AsyncStorage.getItem('isDoorLocked');
        const savedTime = await AsyncStorage.getItem('updatedLockTime');
        if (savedLock !== null) setIsDoorLocked(savedLock === 'true');
        if (savedTime !== null) setUpdatedLockTime(savedTime);
      } catch (e) {
        console.warn('Failed to load lock state:', e);
      }
    })();
  }, []);

  async function handlePress() {
    const newState = !isDoorLocked;
    const updatedTime = new Date().toLocaleString();

    setIsDoorLocked(newState);
    setUpdatedLockTime(updatedTime);

    try {
      await AsyncStorage.setItem('isDoorLocked', JSON.stringify(newState));
      await AsyncStorage.setItem('updatedLockTime', updatedTime);
    } catch (e) {
      console.warn('Failed to save lock state:', e);
    }

    if (onToggle) onToggle(newState); // notify parent
  }

  return (
    <TouchableOpacity onPress={handlePress}>
      <View style={styles.card}>
        <Text style={styles.statusText}>
          {isDoorLocked
            ? `🔒 Locked at: ${updatedLockTime}`
            : `🔓 Unlocked at: ${updatedLockTime}`}
        </Text>
        <Image
          source={
            isDoorLocked ? padlocks.lockedPadlock : padlocks.unlockedPadlock
          }
          style={[styles.image, { width: size, height: size }]}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    margin: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 12,
  },
  image: {
    resizeMode: 'contain',
  },
});
