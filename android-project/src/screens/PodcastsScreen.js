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

const COLORS = {
  bg: '#1C1B2E',
  surface: '#262538',
  surfaceElevated: '#2E2D42',
  accent: '#E89830',
  text: '#F2EDDE',
  muted: '#8A8998',
};

const PODCASTS = [
  {
    id: '1',
    title: 'Tech Talk',
    host: 'Juan Pérez',
    episodes: 45,
    imageUrl: 'https://via.placeholder.com/160x160/2E2D42/E89830?text=TT',
    description: 'Conversaciones sobre tecnología y desarrollo',
  },
  {
    id: '2',
    title: 'Historias Nocturnas',
    host: 'María García',
    episodes: 32,
    imageUrl: 'https://via.placeholder.com/160x160/2E2D42/42B881?text=HN',
    description: 'Relatos y cuentos para la noche',
  },
];

export default function PodcastsScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Podcasts</Text>
        </View>

        <View style={styles.podcastsContainer}>
          {PODCASTS.map((podcast) => (
            <TouchableOpacity key={podcast.id} style={styles.podcastCard}>
              <Image source={{ uri: podcast.imageUrl }} style={styles.podcastImage} />
              <View style={styles.podcastInfo}>
                <Text style={styles.podcastTitle}>{podcast.title}</Text>
                <Text style={styles.podcastHost}>{podcast.host}</Text>
                <Text style={styles.podcastDescription}>{podcast.description}</Text>
                <Text style={styles.podcastEpisodes}>{podcast.episodes} episodios</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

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
  },
  podcastsContainer: {
    padding: 24,
    paddingTop: 8,
    gap: 16,
  },
  podcastCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
  },
  podcastImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginRight: 16,
  },
  podcastInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  podcastTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  podcastHost: {
    fontSize: 14,
    color: COLORS.muted,
    marginBottom: 8,
  },
  podcastDescription: {
    fontSize: 13,
    color: COLORS.muted,
    marginBottom: 8,
  },
  podcastEpisodes: {
    fontSize: 12,
    color: COLORS.accent,
  },
});
