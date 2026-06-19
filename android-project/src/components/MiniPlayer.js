import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { usePlayerStore } from '../services/playerStore';

const COLORS = {
  surface: '#262538',
  surfaceElevated: '#2E2D42',
  accent: '#E89830',
  text: '#F2EDDE',
  muted: '#8A8998',
};

export default function MiniPlayer() {
  const { currentStation, isPlaying, play, pause, stop } = usePlayerStore();

  if (!currentStation) return null;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.info}>
          <Text style={styles.stationName} numberOfLines={1}>
            {currentStation.name}
          </Text>
          <Text style={styles.status} numberOfLines={1}>
            {isPlaying ? '▶ Reproduciendo' : '⏸ Pausado'}
          </Text>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={isPlaying ? pause : play}
          >
            <Text style={styles.controlIcon}>{isPlaying ? '⏸' : '▶'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlButton}
            onPress={stop}
          >
            <Text style={styles.controlIcon}>⏹</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 64,
    left: 0,
    right: 0,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: '#38374C',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  info: {
    flex: 1,
    marginRight: 12,
  },
  stationName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 2,
  },
  status: {
    fontSize: 12,
    color: COLORS.muted,
  },
  controls: {
    flexDirection: 'row',
    gap: 8,
  },
  controlButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlIcon: {
    fontSize: 16,
    color: '#fff',
  },
});
