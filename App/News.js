import { useEffect, useState } from 'react';
import {
  View, Text, FlatList, Pressable, ScrollView,
  StyleSheet, ActivityIndicator, Linking,
} from 'react-native';

const API_KEY = 'pub_b3c876d8d53248fb802a7f2c8f732ff2';

const CATEGORIES = [
  { id: 'technology',    label: 'Teknologi' },
  { id: 'science',       label: 'Videnskab' },
  { id: 'sports',        label: 'Sport' },
  { id: 'health',        label: 'Sundhed' },
  { id: 'entertainment', label: 'Underholdning' },
  { id: 'business',      label: 'Økonomi' },
];

export default function News() {
  const [activeCategory, setActiveCategory] = useState('technology');
  const [articles, setArticles]             = useState([]);
  const [loading, setLoading]               = useState(false);
  const [error, setError]                   = useState(null);

  useEffect(() => {
    fetchNews(activeCategory);
  }, [activeCategory]);

  async function fetchNews(category) {
    setLoading(true);
    setError(null);
    setArticles([]);
    try {
      const url = `https://newsdata.io/api/1/latest?apikey=${API_KEY}&category=${category}&language=da`;
      const res  = await fetch(url);
      const data = await res.json();
      if (data.status === 'success') {
        setArticles(data.results ?? []);
      } else {
        setError('Kunne ikke hente nyheder.');
      }
    } catch {
      setError('Netværksfejl — prøv igen.');
    } finally {
      setLoading(false);
    }
  }

  function formatDate(dateStr) {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('da-DK', {
      day: 'numeric', month: 'long', year: 'numeric',
    });
  }

  return (
    <View style={styles.container}>

      {/* Kategorichips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryBar}
        contentContainerStyle={styles.categoryList}
      >
        {CATEGORIES.map(cat => (
          <Pressable
            key={cat.id}
            style={[styles.chip, activeCategory === cat.id && styles.chipActive]}
            onPress={() => setActiveCategory(cat.id)}
          >
            <Text style={[styles.chipText, activeCategory === cat.id && styles.chipTextActive]}>
              {cat.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Loading */}
      {loading && (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.loadingText}>Henter nyheder…</Text>
        </View>
      )}

      {/* Fejl */}
      {!loading && error && (
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retryBtn} onPress={() => fetchNews(activeCategory)}>
            <Text style={styles.retryText}>Prøv igen</Text>
          </Pressable>
        </View>
      )}

      {/* Artikler */}
      {!loading && !error && (
        <FlatList
          data={articles}
          keyExtractor={item => item.article_id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() => item.link && Linking.openURL(item.link)}
            >
              <Text style={styles.cardTitle}>{item.title}</Text>
              {!!item.description && (
                <Text style={styles.cardDescription} numberOfLines={2}>
                  {item.description}
                </Text>
              )}
              <View style={styles.cardFooter}>
                <Text style={styles.source}>{item.source_name}</Text>
                <Text style={styles.date}>{formatDate(item.pubDate)}</Text>
              </View>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },

  /* Category chips */
  categoryBar: {
    flexGrow: 0,
    flexShrink: 0,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  categoryList: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    flexShrink: 0,
  },
  chipActive: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  chipTextActive: {
    color: '#fff',
  },

  /* States */
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    color: '#6b7280',
    fontSize: 14,
  },
  errorText: {
    color: '#dc2626',
    fontSize: 15,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  retryBtn: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: {
    color: '#fff',
    fontWeight: '600',
  },

  /* Articles */
  list: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
    lineHeight: 22,
  },
  cardDescription: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 19,
    marginBottom: 10,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  source: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2563eb',
  },
  date: {
    fontSize: 12,
    color: '#9ca3af',
  },
});
