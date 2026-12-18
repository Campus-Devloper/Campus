import { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, TextInput, StyleSheet } from 'react-native';
import { collection, addDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export default function Chat({ navigation }) {
  const [rooms, setRooms] = useState([]);
  const [newRoomName, setNewRoomName] = useState('');
  const [username, setUsername] = useState('');
  const [usernameConfirmed, setUsernameConfirmed] = useState(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'rum'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setRooms(data);
    });
    return unsubscribe;
  }, []);

  async function createRoom() {
    if (!newRoomName.trim()) return;
    await addDoc(collection(db, 'rum'), {
      navn: newRoomName.trim(),
      oprettetAf: username,
      oprettetDen: serverTimestamp(),
    });
    setNewRoomName('');
  }

  if (!usernameConfirmed) {
    return (
      <View style={styles.centeredContainer}>
        <Text style={styles.title}>Hvad er dit navn?</Text>
        <TextInput
          style={styles.input}
          placeholder="Skriv dit navn..."
          value={username}
          onChangeText={setUsername}
          autoFocus
        />
        <Pressable
          style={[styles.btn, !username.trim() && styles.btnDisabled]}
          onPress={() => username.trim() && setUsernameConfirmed(true)}
        >
          <Text style={styles.btnText}>Fortsæt</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Grupperum</Text>

      <View style={styles.createRow}>
        <TextInput
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
          placeholder="Nyt grupperum..."
          value={newRoomName}
          onChangeText={setNewRoomName}
        />
        <Pressable style={styles.btn} onPress={createRoom}>
          <Text style={styles.btnText}>Opret</Text>
        </Pressable>
      </View>

      <FlatList
        data={rooms}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingTop: 12 }}
        renderItem={({ item }) => (
          <Pressable
            style={styles.roomCard}
            onPress={() => navigation.navigate('ChatRoom', {
              roomId: item.id,
              roomName: item.navn,
              username,
            })}
          >
            <Text style={styles.roomName}>{item.navn}</Text>
            <Text style={styles.roomInfo}>Oprettet af {item.oprettetAf}</Text>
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
  title: {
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
  createRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  btn: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnDisabled: {
    backgroundColor: '#93c5fd',
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  roomCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  roomName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  roomInfo: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 4,
  },
});
