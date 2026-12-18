import { useEffect, useRef, useState } from 'react';
import {
  View, Text, FlatList, TextInput, Pressable,
  StyleSheet, KeyboardAvoidingView, Platform,
} from 'react-native';
import { collection, addDoc, onSnapshot, serverTimestamp, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase';

export default function ChatRoom({ route }) {
  const { roomId, username } = route.params;
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const listRef = useRef(null);

  useEffect(() => {
    const q = query(
      collection(db, 'rum', roomId, 'beskeder'),
      orderBy('tidspunkt', 'asc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMessages(data);
    });
    return unsubscribe;
  }, [roomId]);

  async function sendMessage() {
    if (!text.trim()) return;
    await addDoc(collection(db, 'rum', roomId, 'beskeder'), {
      tekst: text.trim(),
      afsender: username,
      tidspunkt: serverTimestamp(),
    });
    setText('');
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: 12 }}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          renderItem={({ item }) => {
            const isMe = item.afsender === username;
            return (
              <View style={[styles.messageWrapper, isMe && styles.myMessageWrapper]}>
                {!isMe && <Text style={styles.sender}>{item.afsender}</Text>}
                <View style={[styles.message, isMe && styles.myMessage]}>
                  <Text style={[styles.messageText, isMe && styles.myMessageText]}>
                    {item.tekst}
                  </Text>
                </View>
              </View>
            );
          }}
        />

        <View style={styles.inputRow}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Skriv en besked..."
            value={text}
            onChangeText={setText}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
          />
          <Pressable style={styles.sendBtn} onPress={sendMessage}>
            <Text style={styles.sendText}>Send</Text>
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
  messageWrapper: {
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  myMessageWrapper: {
    alignItems: 'flex-end',
  },
  sender: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 2,
    marginLeft: 4,
  },
  message: {
    backgroundColor: '#fff',
    padding: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    maxWidth: '75%',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  myMessage: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  messageText: {
    fontSize: 15,
    color: '#111827',
  },
  myMessageText: {
    color: '#fff',
  },
  inputRow: {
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
  sendBtn: {
    backgroundColor: '#2563eb',
    borderRadius: 20,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  sendText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});
