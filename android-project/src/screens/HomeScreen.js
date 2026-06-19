import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { usePlayerStore } from '../services/playerStore';

const { width } = Dimensions.get('window');

const COLORS = {
  bg: '#1C1B2E',
  surface: '#262538',
  surfaceElevated: '#2E2D42',
  accent: '#E89830',
  accentWarm: '#D48838',
  text: '#F2EDDE',
  muted: '#8A8998',
  border: '#38374C',
};

const STATIONS = [
  {
    id: '1',
    name: 'Chanting Studios',
    description: 'Radio en vivo 24/7',
    streamUrl: 'https://stream.zeno.fm/your-stream-url',
    imageUrl: 'https://via.placeholder.com/300x300/E89830/ffffff?text=CS',
    isLive: true,
    listeners: 1247,
  },
  {
    id: '2',
    name: 'ChillOut Lounge',
    description: 'Música relajante',
    streamUrl: 'https://stream.zeno.fm/chillout',
    imageUrl: 'https://via.placeholder.com/300x300/42B881/ffffff?text=CL',
    isLive: true,
    listeners: 892,
  },
];

const FEATURED_PODCASTS = [
  {
    id: '1',
    title: 'Tech Talk',
    host: 'Juan Pérez',
    duration: '45 min',
    imageUrl: 'https://via.placeholder.com/200x200/2E2D42/E89830?text=TT',
  },
  {
    id: '2',
    title: 'Historias Nocturnas',
    host: 'María García',
    duration: '32 min',
    imageUrl: 'https://via.placeholder.com/200x200/2E2D42/42B881?text=HN',
  },
  {
    id: '3',
    title: 'Música y Cultura',
    host: 'Carlos Ruiz',
    duration: '28 min',
    imageUrl: 'https://via.placeholder.com/200x200/2E2D42/D48838?text=MC',
  },
];

export default function HomeScreen() {
  const { playStation, currentStation, isPlaying } = usePlayerStore();

  const handlePlayStation = (station) => {
    playStation(station);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Chanting Studios</Text>
          <Text style={styles.headerSubtitle}>Tu música, tu estilo</Text>
        </View>

        {/* Live Stations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>En Vivo Ahora</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.stationsContainer}
          >
            {STATIONS.map((station) => (
              <TouchableOpacity
                key={station.id}
                style={styles.stationCard}
                onPress={() => handlePlayStation(station)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={[COLORS.surfaceElevated, COLORS.surface]}
                  style={styles.stationGradient}
                >
                  <Image
                    source={{ uri: station.imageUrl }}
                    style={styles.stationImage}
                  />
                  
                  {station.isLive && (
                    <View style={styles.liveBadge}>
                      <View style={styles.liveDot} />
                      <Text style={styles.liveText}>EN VIVO</Text>
                    </View>
                  )}

                  <View style={styles.stationInfo}>
                    <Text style={styles.stationName}>{station.name}</Text>
                    <Text style={styles.stationDescription}>
                      {station.description}
                    </Text>
                    <Text style={styles.stationListeners}>
                      {station.listeners.toLocaleString()} oyentes
                    </Text>
                  </View>

                  {currentStation?.id === station.id && isPlaying && (
                    <View style={styles.playingIndicator}>
                      <View style={styles.playingBar} />
                      <View style={[styles.playingBar, { animationDelay: '0.2s' }]} />
                      <View style={[styles.playingBar, { animationDelay: '0.4s' }]} />
                    </View>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Featured Podcasts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Podcasts Destacados</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Ver todos</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.podcastsContainer}
          >
            {FEATURED_PODCASTS.map((podcast) => (
              <TouchableOpacity
                key={podcast.id}
                style={styles.podcastCard}
                activeOpacity={0.8}
              >
                <Image
                  source={{ uri: podcast.imageUrl }}
                  style={styles.podcastImage}
                />
                <Text style={styles.podcastTitle} numberOfLines={2}>
                  {podcast.title}
                </Text>
                <Text style={styles.podcastHost}>{podcast.host}</Text>
                <Text style={styles.podcastDuration}>{podcast.duration}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Acceso Rápido</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickAction}>
              <View style={[styles.quickActionIcon, { backgroundColor: COLORS.accent }]}>
                <Text style={styles.quickActionEmoji}>📻</Text>
              </View>
              <Text style={styles.quickActionText}>Radio</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickAction}>
              <View style={[styles.quickActionIcon, { backgroundColor: '#42B881' }]}>
                <Text style={styles.quickActionEmoji}>🎙️</Text>
              </View>
              <Text style={styles.quickActionText}>Podcasts</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickAction}>
              <View style={[styles.quickActionIcon, { backgroundColor: '#D48838' }]}>
                <Text style={styles.quickActionEmoji}>📰</Text>
              </View>
              <Text style={styles.quickActionText}>Noticias</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickAction}>
              <View style={[styles.quickActionIcon, { backgroundColor: '#D14A3E' }]}>
                <Text style={styles.quickActionEmoji}>⭐</Text>
              </View>
              <Text style={styles.quickActionText}>Favoritos</Text>
            </TouchableOpacity>
          </View>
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
    fontSize: 16,
    color: COLORS.muted,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.accent,
  },
  stationsContainer: {
    paddingHorizontal: 24,
    gap: 16,
  },
  stationCard: {
    width: width * 0.7,
    borderRadius: 16,
    overflow: 'hidden',
  },
  stationGradient: {
    padding: 16,
    minHeight: 220,
  },
  stationImage: {
    width: '100%',
    height: 140,
    borderRadius: 12,
    marginBottom: 12,
  },
  liveBadge: {
    position: 'absolute',
    top: 24,
    left: 24,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.danger,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 6,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fff',
  },
  liveText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
  },
  stationInfo: {
    gap: 4,
  },
  stationName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  stationDescription: {
    fontSize: 14,
    color: COLORS.muted,
  },
  stationListeners: {
    fontSize: 12,
    color: COLORS.accent,
    marginTop: 4,
  },
  playingIndicator: {
    position: 'absolute',
    top: 24,
    right: 24,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
    height: 20,
  },
  playingBar: {
    width: 3,
    backgroundColor: COLORS.accent,
    borderRadius: 2,
    height: '60%',
  },
  podcastsContainer: {
    paddingHorizontal: 24,
    gap: 16,
  },
  podcastCard: {
    width: 140,
  },
  podcastImage: {
    width: 140,
    height: 140,
    borderRadius: 12,
    marginBottom: 8,
  },
  podcastTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  podcastHost: {
    fontSize: 12,
    color: COLORS.muted,
    marginBottom: 2,
  },
  podcastDuration: {
    fontSize: 11,
    color: COLORS.accent,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    gap: 16,
  },
  quickAction: {
    alignItems: 'center',
    width: (width - 48 - 48) / 4,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionEmoji: {
    fontSize: 24,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
  },
});
