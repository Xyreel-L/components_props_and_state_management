import React, { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, Text, Animated } from 'react-native';

export type AangControlAction = 'train' | 'focus' | 'runAway';

type AangControlsProps = {
  onAction: (action: AangControlAction) => void;
};

export function AangControls({ onAction }: AangControlsProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const animatePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
  };

  const controls: Array<{ action: AangControlAction; label: string; style: object; repeat: boolean }> = [
    { action: 'train', label: 'Train Element', style: styles.waterButton, repeat: true },
    { action: 'focus', label: 'Focus', style: styles.earthButton, repeat: true },
    { action: 'runAway', label: 'Run Away', style: styles.fireButton, repeat: false },
  ];

  const handlePressIn = (action: AangControlAction, repeat: boolean) => {
    animatePress();
    onAction(action);

    if (repeat) {
      intervalRef.current = setInterval(() => onAction(action), 100);
    }
  };

  const handlePressOut = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  return (
    <>
      {controls.map(({ action, label, style, repeat }) => (
        <Animated.View key={action} style={{ transform: [{ scale: scaleAnim }] }}>
          <Pressable
            style={[styles.button, style]}
            onPressIn={() => handlePressIn(action, repeat)}
            onPressOut={handlePressOut}
          >
            <Text style={styles.buttonText}>{label}</Text>
          </Pressable>
        </Animated.View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3// default color, overridden by specific styles
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  waterButton: {
    backgroundColor: '#1e90ff', // water blue
  },
  earthButton: {
    backgroundColor: '#228b22', // earth green
  },
  fireButton: {
    backgroundColor: '#ff4500', // fire orange-red
  },
});
