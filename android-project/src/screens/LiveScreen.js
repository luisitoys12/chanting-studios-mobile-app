import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePlayerStore } from '../services/playerStore';

const COLORS = {
  bg: '#1C1B2E',
  surface: '#262538',
  surfaceElevated: '#2E2D42',
  accent: '#E89830',
  text: '#F2EDDE',
  muted: '#8A8998',
  danger: '#D14A3E',
  success: '#42B881',
};

const LIVE_STATIONS = [
  {
    id: '1',
    name: 'Chanting Studios',
    description: 'La mejor música 24/7',
    streamUrl: 'https://stream.zeno.fm/your-stream-url',
    imageUrl: 'https://via.placeholder.com/120x120/E89830/ffffff?text=CS',
    currentShow: 'Morning Vibes',
    nextShow: 'Afternoon Mix',
    isLive: true,
    listeners: 1247,
    genre: 'Mix',
  },
  {
    id: '2',
    name: 'ChillOut Lounge',
    description: 'Música relajante',
    streamUrl: 'https://stream.zeno.fm/chillout',
    imageUrl: 'https://via.placeholder.com/120x120/42B881/ffffff?text=CL',
    currentShow: 'Sunset Chill',
    nextShow: 'Night Dreams',
    isLive: true,
    listeners: 892,
    genre: 'Chill',
  },
  {
    id: '3',
    name: 'Rock Classics',
    description: 'Los clásicos del rock',
    streamUrl: 'https://stream.zeno.fm/rock',
    imageUrl: 'https://via.placeholder.com/120x120/D14A3E/ffffff?text=RC',
    currentShow: 'Rock Legends',
    nextShow: 'Metal Hour',
    isLive: true,
    listeners: 2104,
    genre: 'Rock',
  },
  {
    id: '4',
    name: 'Latino Heat',
    description: 'Lo mejor de la música latina',
    streamUrl: 'https://stream.zeno.fm/latino',
    imageUrl: 'https://via.placeholder.com/120x120/D48838/ffffff?text=LH',
    currentShow: 'Sabor Latino',
    nextShow: 'Reggaeton Mix',
    isLive: true,
    listeners: 1650,
    genre: 'Latino',
  },
];

export default function LiveScreen() {
  const { playStation, currentStation, isPlaying } = usePlayerStore();

  const handlePlayStation = (station) => {
    playStation(station);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>En Vivo</Text>
          <Text style={styles.headerSubtitle}>
            {LIVE_STATIONS.length} estaciones transmitiendo
          </Text>
        </View>

        {/* Live Stations */}
        <View style={styles.stationsContainer}>
          {LIVE_STATIONS.map((station) => {
            const isCurrentStation = currentStation?.id === station.id;
            
            return (
              <TouchableOpacity
                key={station.id}
                style={[
                  styles.stationCard,
                  isCurrentStation && styles.stationCardActive,
                ]}
                onPress={() => handlePlayStation(station)}
                activeOpacity={0.7}
              >
                <Image
                  source={{ uri: station.imageUrl }}
                  style={styles.stationImage}
                />
                
                <View style={styles.stationInfo}>
                  <View style={styles.stationHeader}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.stationName}>{station.name}</Text>
                      <Text style={styles.stationDescription}>
                        {station.description}
                      </Text>
                    </View>
                    
                    {station.isLive && (
                      <View style={styles.liveBadge}>
                        <View style={styles.liveDot} />
                        <Text style={styles.liveText}>LIVE</Text>
                      </View>
                    )}
                  </View>

                  <View style={styles.showInfo}>
                    <View style={styles.showItem}>
                      <Text style={styles.showLabel}>Ahora:</Text>
                      <Text style={styles.showText}>{station.currentShow}</Text>
                    </View>
                    <View style={styles.showItem}>
                      <Text style={styles.showLabel}>Después:</Text>
                      <Text style={styles.showText}>{station.nextShow}</Text>
                    </View>
                  </View>

                  <View style={styles.stationFooter}>
                    <View style={styles.genreBadge}>
                      <Text style={styles.genreText}>{station.genre}</Text>
                    </View>
                    <Text style={styles.listenersText}>
                      👥 {station.listeners.toLocaleString()}
                    </Text>
                  </View>
                </View>

                {isCurrentStation && isPlaying && (
                  <View style={styles.playingIndicator}>
                    <View style={styles.playingBar} />
                    <View style={styles.playingBar} />
                    <View style={styles.playingBar} />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 12,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.muted,
  },
  stationsContainer: {
    padding: 24,
    paddingTop: 8,
    gap: 16,
  },
  stationCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  stationCardActive: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.surfaceElevated,
  },
  stationImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginRight: 16,
  },
  stationInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  stationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  stationName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 2,
  },
  stationDescription: {
    fontSize: 13,
    color: COLORS.muted,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.danger,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  liveDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#fff',
  },
  liveText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
  },
  showInfo: {
    gap: 4,
  },
  showItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  showLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.muted,
  },
  showText: {
    fontSize: 12,
    color: COLORS.text,
  },
  stationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  genreBadge: {
    backgroundColor: COLORS.surfaceElevated,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  genreText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.accent,
  },
  listenersText: {
    fontSize: 11,
    color: COLORS.muted,
  },
  playingIndicator: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
    height: 16,
  },
  playingBar: {
    width: 3,
    backgroundColor: COLORS.accent,
    borderRadius: 2,
    height: '100%',
  },
});
