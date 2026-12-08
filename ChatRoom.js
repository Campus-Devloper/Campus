import { useEffect, useRef, useState } from 'react';
import {
  View, Text, FlatList, TextInput, Pressable,
  StyleSheet, KeyboardAvoidingView, Platform,
} from 'react-native';
import { collection, addDoc, onSnapshot, serverTimestamp, orderBy, query } from 'firebase/firestore';
import { db } from './firebase';

export default function ChatRoom({ route }) {
  const { rumId, brugernavn } = route.params;
  const [beskeder, setBeskeder] = useState([]);
  const [tekst, setTekst] = useState('');
  const listeRef = useRef(null);

  useEffect(() => {
    const q = query(
      collection(db, 'rum', rumId, 'beskeder'),
      orderBy('tidspunkt', 'asc')
    );
    const afmeld = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBeskeder(data);
    });
    return afmeld;
  }, [rumId]);

  async function sendBesked() {
    if (!tekst.trim()) return;
    await addDoc(collection(db, 'rum', rumId, 'beskeder'), {
      tekst: tekst.trim(),
      afsender: brugernavn,
      tidspunkt: serverTimestamp(),
    });
    setTekst('');
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        <FlatList
          ref={listeRef}
          data={beskeder}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: 12 }}
          onContentSizeChange={() => listeRef.current?.scrollToEnd({ animated: true })}
          renderItem={({ item }) => {
            const erMig = item.afsender === brugernavn;
            return (
              <View style={[styles.beskedWrapper, erMig && styles.minBeskedWrapper]}>
                {!erMig && <Text style={styles.afsender}>{item.afsender}</Text>}
                <View style={[styles.besked, erMig && styles.minBesked]}>
                  <Text style={[styles.beskedTekst, erMig && styles.minBeskedTekst]}>
                    {item.tekst}
                  </Text>
                </View>
              </View>
            );
          }}
        />

        <View style={styles.inputRad}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Skriv en besked..."
            value={tekst}
            onChangeText={setTekst}
            onSubmitEditing={sendBesked}
            returnKeyType="send"
          />
          <Pressable style={styles.sendKnap} onPress={sendBesked}>
            <Text style={styles.sendTekst}>Send</Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  beskedWrapper: {
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  minBeskedWrapper: {
    alignItems: 'flex-end',
  },
  afsender: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 2,
    marginLeft: 4,
  },
  besked: {
    backgroundColor: '#fff',
    padding: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    maxWidth: '75%',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  minBesked: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  beskedTekst: {
    fontSize: 15,
    color: '#111827',
  },
  minBeskedTekst: {
    color: '#fff',
  },
  inputRad: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#f9fafb',
  },
  sendKnap: {
    backgroundColor: '#2563eb',
    borderRadius: 20,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  sendTekst: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});
