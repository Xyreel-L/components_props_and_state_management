import React, { useEffect, useRef, useState } from 'react';
import { Animated, ImageSourcePropType, Text, View, StyleSheet } from 'react-native';

// ✅ Static imports with alias
const level1 = require('@/assets/images/level1.png');
const level2 = require('@/assets/images/level2.png');
const level3 = require('@/assets/images/level3.png');
const level4 = require('@/assets/images/level4.png'); // use this instead of "levelAll"
const avatarState = require('@/assets/images/avatarState.png');

interface AangDisplayProps {
  count: number;
  reaction: string;
}

export function AangDisplay({ count, reaction }: AangDisplayProps) {
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const [currentSource, setCurrentSource] = useState<ImageSourcePropType>(level4);

  const getImageForCount = () => {
    if (count <= 100) return level1;
    if (count <= 110) return level2;
    if (count <= 120) return level3;
    if (count <= 125) return level4;
    return avatarState;
  };

  useEffect(() => {
    const newSource = getImageForCount();

    // Fade out → swap → fade in
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setCurrentSource(newSource);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    });
  }, [count]);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={currentSource}
        style={[styles.avatar, { opacity: fadeAnim }]}
        resizeMode="contain"
      />
      <Text style={styles.reaction}>{reaction}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 200,
    height: 200,
  },
  reaction: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
});
