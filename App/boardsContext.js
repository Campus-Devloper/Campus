import { createContext, useContext, useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../firebase';
import { SEED_BOARD } from './boardsData';

const BoardsContext = createContext(null);

async function seedIfNeeded() {
  const boardRef = doc(db, 'boards', SEED_BOARD.id);
  const snap = await getDoc(boardRef);
  if (snap.exists()) return;

  await setDoc(boardRef, {
    title: SEED_BOARD.title,
    description: SEED_BOARD.description,
    createdAt: serverTimestamp(),
  });

  const batch = writeBatch(db);
  SEED_BOARD.items.forEach((item) => {
    const itemRef = doc(collection(db, 'boards', SEED_BOARD.id, 'items'));
    batch.set(itemRef, {
      name: item.name,
      link: item.link ?? null,
      createdAt: serverTimestamp(),
    });
  });
  await batch.commit();
}

export function BoardsProvider({ children }) {
  const [boards, setBoards] = useState([]);

  useEffect(() => {
    seedIfNeeded();

    const q = query(collection(db, 'boards'), orderBy('createdAt', 'asc'));
    return onSnapshot(q, (snapshot) => {
      setBoards(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  }, []);

  async function addBoard(title) {
    const ref = await addDoc(collection(db, 'boards'), {
      title: title.trim(),
      description: '',
      createdAt: serverTimestamp(),
    });
    return ref.id;
  }

  return (
    <BoardsContext.Provider value={{ boards, addBoard }}>
      {children}
    </BoardsContext.Provider>
  );
}

export function useBoards() {
  return useContext(BoardsContext);
}
