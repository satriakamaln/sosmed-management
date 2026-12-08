import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';
import type {
  BrandKit,
  ContentItem,
  ContentStatus,
  LeadSubmission,
} from '../types/agency';

const LOCAL_LEADS_KEY = 'trendontrack_demo_leads';
const LOCAL_CONTENT_KEY = 'trendontrack_demo_content';
const LOCAL_BRAND_KEY = 'trendontrack_demo_brand';

export async function submitLead(
  payload: Omit<LeadSubmission, 'id' | 'status' | 'createdAt'>
): Promise<{ id: string; mode: 'firebase' | 'demo' }> {
  if (isFirebaseConfigured && db) {
    const ref = await addDoc(collection(db, 'leads'), {
      ...payload,
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return { id: ref.id, mode: 'firebase' };
  }

  const existing: LeadSubmission[] = JSON.parse(
    localStorage.getItem(LOCAL_LEADS_KEY) || '[]'
  );
  const newLead: LeadSubmission = {
    ...payload,
    id: `local-${Date.now()}`,
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify([newLead, ...existing]));
  return { id: newLead.id!, mode: 'demo' };
}

export async function fetchBrandKit(uid: string): Promise<BrandKit | null> {
  if (isFirebaseConfigured && db) {
    const snap = await getDoc(doc(db, 'brand_kits', uid));
    return snap.exists() ? (snap.data() as BrandKit) : null;
  }
  const raw = localStorage.getItem(LOCAL_BRAND_KEY);
  return raw ? (JSON.parse(raw) as BrandKit) : null;
}

export async function saveBrandKit(uid: string, kit: BrandKit): Promise<void> {
  if (isFirebaseConfigured && db) {
    await setDoc(
      doc(db, 'brand_kits', uid),
      {
        ...kit,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return;
  }
  localStorage.setItem(LOCAL_BRAND_KEY, JSON.stringify(kit));
}

export async function fetchContentItems(uid: string): Promise<ContentItem[]> {
  if (isFirebaseConfigured && db) {
    const q = query(
      collection(db, 'content_items'),
      where('ownerUid', '==', uid),
      orderBy('scheduledDate', 'asc')
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ContentItem, 'id'>),
    }));
  }

  const raw = localStorage.getItem(LOCAL_CONTENT_KEY);
  return raw ? (JSON.parse(raw) as ContentItem[]) : [];
}

export async function createContentItem(
  item: Omit<ContentItem, 'id' | 'createdAt' | 'updatedAt'>
): Promise<ContentItem> {
  if (isFirebaseConfigured && db) {
    const ref = await addDoc(collection(db, 'content_items'), {
      ...item,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: ref.id, ...item };
  }

  const existing: ContentItem[] = JSON.parse(
    localStorage.getItem(LOCAL_CONTENT_KEY) || '[]'
  );
  const created: ContentItem = {
    ...item,
    id: `local-content-${Date.now()}`,
  };
  localStorage.setItem(
    LOCAL_CONTENT_KEY,
    JSON.stringify([created, ...existing])
  );
  return created;
}

export async function updateContentStatus(
  id: string,
  status: ContentStatus,
  revisionNote = ''
): Promise<void> {
  if (isFirebaseConfigured && db) {
    await updateDoc(doc(db, 'content_items', id), {
      status,
      revisionNote,
      updatedAt: serverTimestamp(),
    });
    return;
  }

  const existing: ContentItem[] = JSON.parse(
    localStorage.getItem(LOCAL_CONTENT_KEY) || '[]'
  );
  const updated = existing.map((item) =>
    item.id === id ? { ...item, status, revisionNote } : item
  );
  localStorage.setItem(LOCAL_CONTENT_KEY, JSON.stringify(updated));
}

export async function deleteContentItem(id: string): Promise<void> {
  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, 'content_items', id));
    return;
  }

  const existing: ContentItem[] = JSON.parse(
    localStorage.getItem(LOCAL_CONTENT_KEY) || '[]'
  );
  localStorage.setItem(
    LOCAL_CONTENT_KEY,
    JSON.stringify(existing.filter((item) => item.id !== id))
  );
}
