import { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, TextInput, StyleSheet } from 'react-native';
import { collection, addDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export default function Chat({ navigation }) {
  const [rum, setRum] = useState([]);
  const [nytRumNavn, setNytRumNavn] = useState('');
  const [brugernavn, setBrugernavn] = useState('');
  const [brugernavnBekræftet, setBrugernavnBekræftet] = useState(false);

  useEffect(() => {
    const afmeld = onSnapshot(collection(db, 'rum'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setRum(data);
    });
    return afmeld;
  }, []);

  async function opretRum() {
    if (!nytRumNavn.trim()) return;
    await addDoc(collection(db, 'rum'), {
      navn: nytRumNavn.trim(),
      oprettetAf: brugernavn,
      oprettetDen: serverTimestamp(),
    });
    setNytRumNavn('');
  }

  if (!brugernavnBekræftet) {
    return (
      <View style={styles.centeredContainer}>
        <Text style={styles.titel}>Hvad er dit navn?</Text>
        <TextInput
          style={styles.input}
          placeholder="Skriv dit navn..."
          value={brugernavn}
          onChangeText={setBrugernavn}
          autoFocus
        />
        <Pressable
          style={[styles.knap, !brugernavn.trim() && styles.knapDeaktiveret]}
          onPress={() => brugernavn.trim() && setBrugernavnBekræftet(true)}
        >
          <Text style={styles.knapTekst}>Fortsæt</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titel}>Grupperum</Text>

      <View style={styles.opretRad}>
        <TextInput
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
          placeholder="Nyt grupperum..."
          value={nytRumNavn}
          onChangeText={setNytRumNavn}
        />
        <Pressable style={styles.knap} onPress={opretRum}>
          <Text style={styles.knapTekst}>Opret</Text>
        </Pressable>
      </View>

      <FlatList
        data={rum}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingTop: 12 }}
        renderItem={({ item }) => (
          <Pressable
            style={styles.rumKort}
            onPress={() => navigation.navigate('ChatRoom', {
              rumId: item.id,
              rumNavn: item.navn,
              brugernavn,
            })}
          >
            <Text style={styles.rumNavn}>{item.navn}</Text>
            <Text style={styles.rumInfo}>Oprettet af {item.oprettetAf}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  centeredContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f9fafb',
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f9fafb',
  },
  titel: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
    color: '#1e3a5f',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#fff',
    marginBottom: 12,
    width: '100%',
  },
  opretRad: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  knap: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  knapDeaktiveret: {
    backgroundColor: '#93c5fd',
  },
  knapTekst: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  rumKort: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  rumNavn: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  rumInfo: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 4,
  },
});
