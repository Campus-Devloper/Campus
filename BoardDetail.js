import { useEffect, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';

function useBoardItems(boardId) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!boardId) return;
    const q = query(
      collection(db, 'boards', boardId, 'items'),
      orderBy('createdAt', 'asc')
    );
    return onSnapshot(q, (snap) => {
      setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  }, [boardId]);

  return items;
}

function ItemImage({ item }) {
  if (item.image) {
    return <Image source={{ uri: item.image }} style={styles.itemImage} />;
  }
  return (
    <View style={styles.itemInitial}>
      <Text style={styles.itemInitialText}>{item.name.charAt(0)}</Text>
    </View>
  );
}

function BoardItem({ item, isLast }) {
  const content = (
    <View style={[styles.item, !isLast && styles.itemBorder]}>
      <ItemImage item={item} />
      <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
      {item.link && <Text style={styles.itemArrow}>→</Text>}
    </View>
  );

  if (item.link) {
    return (
      <Pressable
        onPress={() => Linking.openURL(item.link)}
        style={({ pressed }) => pressed && styles.itemPressed}
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

function AddItemModal({ visible, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [link, setLink] = useState('');

  function handleSubmit() {
    if (!name.trim()) return;
    onSubmit(name.trim(), link.trim() || null);
    setName('');
    setLink('');
  }

  function handleClose() {
    setName('');
    setLink('');
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      <KeyboardAvoidingView
        style={styles.modalOverlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.modalBox}>
          <Text style={styles.modalTitle}>Nyt element</Text>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Navn *</Text>
            <TextInput
              style={styles.input}
              placeholder="f.eks. Spotify Student"
              placeholderTextColor="#9ca3af"
              value={name}
              onChangeText={setName}
              autoFocus
              returnKeyType="next"
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Link (valgfrit)</Text>
            <TextInput
              style={styles.input}
              placeholder="https://..."
              placeholderTextColor="#9ca3af"
              value={link}
              onChangeText={setLink}
              keyboardType="url"
              autoCapitalize="none"
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />
          </View>
          <View style={styles.modalButtons}>
            <Pressable onPress={handleClose} style={styles.btnSecondary}>
              <Text style={styles.btnSecondaryText}>Annuller</Text>
            </Pressable>
            <Pressable
              onPress={handleSubmit}
              style={[styles.btnPrimary, !name.trim() && styles.btnDisabled]}
              disabled={!name.trim()}
            >
              <Text style={styles.btnPrimaryText}>Tilføj</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export default function BoardDetail({ route }) {
  const boardId = route.params?.boardId;
  const items = useBoardItems(boardId);
  const [modalVisible, setModalVisible] = useState(false);

  async function handleAddItem(name, link) {
    await addDoc(collection(db, 'boards', boardId, 'items'), {
      name,
      link: link ?? null,
      createdAt: serverTimestamp(),
    });
    setModalVisible(false);
  }

  return (
    <>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
        {items.length > 0 ? (
          <View style={styles.list}>
            {items.map((item, index) => (
              <BoardItem
                key={item.id}
                item={item}
                isLast={index === items.length - 1}
              />
            ))}
          </View>
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Ingen elementer endnu.</Text>
            <Text style={styles.emptyHint}>
              Tryk "+ Tilføj element" for at komme i gang.
            </Text>
          </View>
        )}
        <Pressable
          onPress={() => setModalVisible(true)}
          style={({ pressed }) => [styles.addBtn, pressed && styles.addBtnPressed]}
        >
          <Text style={styles.addBtnText}>+ Tilføj element</Text>
        </Pressable>
      </ScrollView>
      <AddItemModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleAddItem}
      />
    </>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  container: {
    padding: 16,
    gap: 16,
  },
  list: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  itemBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e7eb',
  },
  itemPressed: {
    backgroundColor: '#f9fafb',
  },
  itemImage: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  itemInitial: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemInitialText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2563eb',
  },
  itemName: {
    flex: 1,
    fontSize: 15,
    color: '#111827',
  },
  itemArrow: {
    fontSize: 15,
    color: '#9ca3af',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 8,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
  },
  emptyHint: {
    fontSize: 14,
    color: '#9ca3af',
  },
  addBtn: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    borderStyle: 'dashed',
  },
  addBtnPressed: {
    backgroundColor: '#f9fafb',
  },
  addBtnText: {
    fontSize: 15,
    color: '#2563eb',
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 24,
  },
  modalBox: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    gap: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  inputGroup: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#111827',
    backgroundColor: '#f9fafb',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  btnSecondary: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  btnSecondaryText: {
    fontSize: 15,
    color: '#374151',
    fontWeight: '500',
  },
  btnPrimary: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#2563eb',
  },
  btnDisabled: {
    backgroundColor: '#93c5fd',
  },
  btnPrimaryText: {
    fontSize: 15,
    color: '#ffffff',
    fontWeight: '600',
  },
});
