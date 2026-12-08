import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useBoards } from './boardsContext';

function BoardCard({ board, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.cardContent}>
        <View style={styles.cardText}>
          <Text style={styles.cardTitle}>{board.title}</Text>
          {board.description ? (
            <Text style={styles.cardDescription} numberOfLines={2}>
              {board.description}
            </Text>
          ) : null}
        </View>
        <Text style={styles.cardArrow}>›</Text>
      </View>
    </Pressable>
  );
}

function CreateBoardModal({ visible, onClose, onSubmit }) {
  const [title, setTitle] = useState('');

  function handleSubmit() {
    if (!title.trim()) return;
    onSubmit(title.trim());
    setTitle('');
  }

  function handleClose() {
    setTitle('');
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      <KeyboardAvoidingView
        style={styles.modalOverlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.modalBox}>
          <Text style={styles.modalTitle}>Ny opslagstavle</Text>
          <TextInput
            style={styles.input}
            placeholder="Navn på opslagstavle"
            placeholderTextColor="#9ca3af"
            value={title}
            onChangeText={setTitle}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
          />
          <View style={styles.modalButtons}>
            <Pressable onPress={handleClose} style={styles.btnSecondary}>
              <Text style={styles.btnSecondaryText}>Annuller</Text>
            </Pressable>
            <Pressable
              onPress={handleSubmit}
              style={[styles.btnPrimary, !title.trim() && styles.btnDisabled]}
              disabled={!title.trim()}
            >
              <Text style={styles.btnPrimaryText}>Opret</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export default function CanvasBoard({ navigation }) {
  const { boards, addBoard } = useBoards();
  const [modalVisible, setModalVisible] = useState(false);

  async function handleCreate(title) {
    const id = await addBoard(title);
    setModalVisible(false);
    navigation.navigate('BoardDetail', { boardId: id, boardTitle: title });
  }

  return (
    <>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
        {boards.map((board) => (
          <BoardCard
            key={board.id}
            board={board}
            onPress={() =>
              navigation.navigate('BoardDetail', {
                boardId: board.id,
                boardTitle: board.title,
              })
            }
          />
        ))}
        <Pressable
          onPress={() => setModalVisible(true)}
          style={({ pressed }) => [styles.newBoardBtn, pressed && styles.newBoardBtnPressed]}
        >
          <Text style={styles.newBoardBtnText}>+ Ny opslagstavle</Text>
        </Pressable>
      </ScrollView>
      <CreateBoardModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleCreate}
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
    gap: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardPressed: {
    backgroundColor: '#f9fafb',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  cardText: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
  },
  cardDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  cardArrow: {
    fontSize: 24,
    color: '#d1d5db',
  },
  newBoardBtn: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    borderStyle: 'dashed',
  },
  newBoardBtnPressed: {
    backgroundColor: '#f9fafb',
  },
  newBoardBtnText: {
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
