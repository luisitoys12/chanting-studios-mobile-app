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

const NEWS = [
  {
    id: '1',
    title: 'Nueva temporada de podcasts disponible',
    excerpt: 'Descubre los episodios más recientes de tus podcasts favoritos.',
    date: '2024-03-15',
    imageUrl: 'https://via.placeholder.com/400x200/2E2D42/E89830?text=News+1',
    category: 'Podcasts',
  },
  {
    id: '2',
    title: 'Streaming en vivo mejorado',
    excerpt: 'Experimenta la mejor calidad de audio en nuestras estaciones.',
    date: '2024-03-14',
    imageUrl: 'https://via.placeholder.com/400x200/2E2D42/42B881?text=News+2',
    category: 'Radio',
  },
];

export default function NewsScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Noticias</Text>
        </View>

        <View style={styles.newsContainer}>
          {NEWS.map((item) => (
            <TouchableOpacity key={item.id} style={styles.newsCard}>
              <Image source={{ uri: item.imageUrl }} style={styles.newsImage} />
              <View style={styles.newsContent}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{item.category}</Text>
                </View>
                <Text style={styles.newsTitle}>{item.title}</Text>
                <Text style={styles.newsExcerpt}>{item.excerpt}</Text>
                <Text style={styles.newsDate}>{item.date}</Text>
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
  newsContainer: {
    padding: 24,
    paddingTop: 8,
    gap: 16,
  },
  newsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    overflow: 'hidden',
  },
  newsImage: {
    width: '100%',
    height: 180,
  },
  newsContent: {
    padding: 16,
  },
  categoryBadge: {
    backgroundColor: COLORS.accent,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 12,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
  },
  newsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  newsExcerpt: {
    fontSize: 14,
    color: COLORS.muted,
    lineHeight: 20,
    marginBottom: 12,
  },
  newsDate: {
    fontSize: 12,
    color: COLORS.muted,
  },
});
