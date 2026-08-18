import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  limit, 
  onSnapshot, 
  serverTimestamp, 
  Timestamp 
} from 'firebase/firestore';
import { getAuth, signInAnonymously, onAuthStateChanged, User } from 'firebase/auth';
import firebaseConfigData from '../../firebase-applet-config.json';

const firebaseConfig = {
  apiKey: firebaseConfigData.apiKey,
  authDomain: firebaseConfigData.authDomain,
  projectId: firebaseConfigData.projectId,
  storageBucket: firebaseConfigData.storageBucket,
  messagingSenderId: firebaseConfigData.messagingSenderId,
  appId: firebaseConfigData.appId,
};

// Initialize Firebase App
export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore with custom database ID
export const db = getFirestore(app, firebaseConfigData.firestoreDatabaseId || '(default)');

// Initialize Auth
export const auth = getAuth(app);

// Anonymous Authentication helper to ensure secure writes
let currentUser: User | null = null;

export const initAuth = async (): Promise<User | null> => {
  return new Promise((resolve) => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        currentUser = user;
        resolve(user);
      } else {
        try {
          const cred = await signInAnonymously(auth);
          currentUser = cred.user;
          resolve(cred.user);
        } catch (error) {
          console.warn('Firebase anonymous auth warning:', error);
          resolve(null);
        }
      }
    });
  });
};

// Auto-trigger auth init
initAuth().catch(console.warn);

export interface InquiryMessage {
  id?: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt?: Timestamp | Date | any;
  status: 'new' | 'read' | 'replied';
  userId?: string;
}

export interface VisitorEndorsement {
  id?: string;
  name: string;
  role: string;
  company?: string;
  relationship: string;
  note: string;
  rating: number;
  avatarSeed?: string;
  createdAt?: Timestamp | Date | any;
}

/**
 * Submit contact inquiry to Firestore
 */
export async function sendInquiryToFirestore(data: Omit<InquiryMessage, 'status' | 'createdAt'>) {
  try {
    if (!currentUser) {
      await initAuth();
    }

    const inquiriesRef = collection(db, 'inquiries');
    const docRef = await addDoc(inquiriesRef, {
      ...data,
      userId: currentUser?.uid || 'anonymous',
      status: 'new',
      createdAt: serverTimestamp(),
    });

    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error saving inquiry to Firestore:', error);
    throw error;
  }
}

/**
 * Submit an endorsement/recommendation to Firestore
 */
export async function addVisitorEndorsement(data: Omit<VisitorEndorsement, 'createdAt'>) {
  try {
    if (!currentUser) {
      await initAuth();
    }

    const endorsementsRef = collection(db, 'endorsements');
    const docRef = await addDoc(endorsementsRef, {
      ...data,
      userId: currentUser?.uid || 'anonymous',
      createdAt: serverTimestamp(),
    });

    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding endorsement to Firestore:', error);
    throw error;
  }
}

/**
 * Subscribe to real-time visitor endorsements
 */
export function subscribeToEndorsements(callback: (items: VisitorEndorsement[]) => void) {
  const endorsementsRef = collection(db, 'endorsements');
  const q = query(endorsementsRef, orderBy('createdAt', 'desc'), limit(20));

  return onSnapshot(q, (snapshot) => {
    const items: VisitorEndorsement[] = [];
    snapshot.forEach((doc) => {
      items.push({ id: doc.id, ...(doc.data() as Omit<VisitorEndorsement, 'id'>) });
    });
    callback(items);
  }, (error) => {
    console.warn('Endorsements snapshot error:', error);
  });
}
