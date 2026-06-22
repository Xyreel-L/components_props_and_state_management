import { useState } from 'react';
import { StyleSheet, Text, View, ImageBackground } from 'react-native';

import { AangControls, AangControlAction } from '@/components/ui/Aang-Controls';
import { AangDisplay } from '@/components/ui/Aang-Display';

export default function HomeScreen() {
  const [count, setCount] = useState(100);
  const [reaction, setReaction] = useState('what to do now?');

  const handleAction = (action: AangControlAction) => {
    switch (action) {
      case 'train':
        setCount((prev) => prev + 1);
        setReaction('Aang trains and refines his bending.');
        break;
      case 'focus':
        setCount((prev) => Math.max(0, prev - 1));
        setReaction('Aang finds focus and centers his energy.');
        break;
      case 'runAway':
        setCount(100);
        setReaction('Aang retreats for a reset before the next challenge.');
        break;
      default:
        break;
    }
  };

  return (
    <ImageBackground 
      source={require('@/assets/images/background.jpg')} 
      style={styles.screen}
      resizeMode="cover"
    >
      <View style={styles.card}>
        

        <Text style={styles.title}>Help Aang Master All Elements</Text>

        <View style={styles.stateLocker}>
          <Text style={styles.stateLockerLabel}>🔒 STATE LOCKER</Text>
          <Text style={styles.stateLockerCount}>count: {count}</Text>
        </View>

        <AangDisplay count={count} reaction={reaction} />

        <AangControls onAction={handleAction} />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.36)', // more translucent
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#f5a623',
    padding: 20,
  },
  badge: {
    alignSelf: 'center',
    backgroundColor: '#f5a623',
    borderRadius: 14,
    paddingVertical: 4,
    paddingHorizontal: 14,
    transform: [{ translateY: -30 }],
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a3a',
    marginBottom: 16,
  },
  stateLocker: {
    backgroundColor: 'rgba(225, 245, 238, 0)',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  stateLockerLabel: {
    color: '#0f6e56',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  stateLockerCount: {
    color: '#085041',
    fontSize: 22,
    fontWeight: '700',
  },
});
