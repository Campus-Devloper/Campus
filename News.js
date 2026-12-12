import { useEffect, useState } from 'react';
import {
  View, Text, FlatList, Pressable, ScrollView,
  StyleSheet, ActivityIndicator, Linking,
} from 'react-native';

const API_KEY = 'pub_b3c876d8d53248fb802a7f2c8f732ff2';

const KATEGORIER = [
  { id: 'technology',    label: 'Teknologi' },
  { id: 'science',       label: 'Videnskab' },
  { id: 'sports',        label: 'Sport' },
  { id: 'health',        label: 'Sundhed' },
  { id: 'entertainment', label: 'Underholdning' },
  { id: 'business',      label: 'Økonomi' },
];

export default function News() {
  const [aktivKategori, setAktivKategori] = useState('technology');
  const [artikler, setArtikler]           = useState([]);
  const [loader, setLoader]               = useState(false);
  const [fejl, setFejl]                   = useState(null);

  useEffect(() => {
    hentNyheder(aktivKategori);
  }, [aktivKategori]);

  async function hentNyheder(kategori) {
    setLoader(true);
    setFejl(null);
    setArtikler([]);
    try {
      const url = `https://newsdata.io/api/1/latest?apikey=${API_KEY}&category=${kategori}&language=da`;
      const res  = await fetch(url);
      const data = await res.json();
      console.log(JSON.stringify(data, null, 2))
      if (data.status === 'success') {
        setArtikler(data.results ?? []);
      } else {
        setFejl('Kunne ikke hente nyheder.');
      }
    } catch {
      setFejl('Netværksfejl — prøv igen.');
    } finally {
      setLoader(false);
    }
  }

  function formaterDato(datoStr) {
    if (!datoStr) return '';
    return new Date(datoStr).toLocaleDateString('da-DK', {
      day: 'numeric', month: 'long', year: 'numeric',
    });
  }

  return (
    <View style={styles.container}>

      {/* Kategorichips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.kategoriBar}
        contentContainerStyle={styles.kategoriListe}
      >
        {KATEGORIER.map(kat => (
          <Pressable
            key={kat.id}
            style={[styles.chip, aktivKategori === kat.id && styles.chipAktiv]}
            onPress={() => setAktivKategori(kat.id)}
          >
            <Text style={[styles.chipTekst, aktivKategori === kat.id && styles.chipTekstAktiv]}>
              {kat.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Loading */}
      {loader && (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.loaderTekst}>Henter nyheder…</Text>
        </View>
      )}

      {/* Fejl */}
      {!loader && fejl && (
        <View style={styles.centered}>
          <Text style={styles.fejlTekst}>{fejl}</Text>
          <Pressable style={styles.genindlæsKnap} onPress={() => hentNyheder(aktivKategori)}>
            <Text style={styles.genindlæsTekst}>Prøv igen</Text>
          </Pressable>
        </View>
      )}

      {/* Artikler */}
      {!loader && !fejl && (
        <FlatList
          data={artikler}
          keyExtractor={item => item.article_id}
          contentContainerStyle={styles.liste}
          renderItem={({ item }) => (
            <Pressable
              style={styles.kort}
              onPress={() => item.link && Linking.openURL(item.link)}
            >
              <Text style={styles.kortTitel}>{item.title}</Text>
              {!!item.description && (
                <Text style={styles.kortBeskrivelse} numberOfLines={2}>
                  {item.description}
                </Text>
              )}
              <View style={styles.kortBund}>
                <Text style={styles.kilde}>{item.source_name}</Text>
                <Text style={styles.dato}>{formaterDato(item.pubDate)}</Text>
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

  /* Kategori-chips */
  kategoriBar: {
    flexGrow: 0,
    flexShrink: 0,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  kategoriListe: {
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
  chipAktiv: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  chipTekst: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  chipTekstAktiv: {
    color: '#fff',
  },

  /* Tilstande */
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loaderTekst: {
    color: '#6b7280',
    fontSize: 14,
  },
  fejlTekst: {
    color: '#dc2626',
    fontSize: 15,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  genindlæsKnap: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  genindlæsTekst: {
    color: '#fff',
    fontWeight: '600',
  },

  /* Artikler */
  liste: {
    padding: 16,
    gap: 12,
  },
  kort: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  kortTitel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
    lineHeight: 22,
  },
  kortBeskrivelse: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 19,
    marginBottom: 10,
  },
  kortBund: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  kilde: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2563eb',
  },
  dato: {
    fontSize: 12,
    color: '#9ca3af',
  },
});
