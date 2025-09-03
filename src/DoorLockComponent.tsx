import React, { useState, useEffect } from 'react';
import { Image, TouchableOpacity, StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const padlocks = {
  lockedPadlock: require('../imgs/padlock/locked-padlock.png'),
  unlockedPadlock: require('../imgs/padlock/unlocked-padlock.png'),
};

export default function DoorLockComponent({ size = 200 }: { size?: number }) {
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
  }

  return (
    <TouchableOpacity onPress={handlePress}>
      <View style={styles.view}>
        <Text>
          {isDoorLocked
            ? `Locked up all good! Last locked: ${updatedLockTime}`
            : `Press here to unlock! Last unlocked: ${updatedLockTime}`}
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
  view: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    resizeMode: 'contain',
    margin: 10,
  },
});
