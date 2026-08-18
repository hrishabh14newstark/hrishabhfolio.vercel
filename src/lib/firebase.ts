import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  doc,
  setDoc,
  getDoc,
  addDoc, 
  query, 
  orderBy, 
  limit, 
  onSnapshot, 
  serverTimestamp, 
  Timestamp,
  updateDoc,
  deleteField,
  getDocFromServer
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

// Test connection on boot
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'profile', 'main'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firestore offline status:', error.message);
    }
  }
}
testConnection();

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
          console.warn('Firebase anonymous auth status:', error);
          resolve(null);
        }
      }
    });
  });
};

// Auto-trigger auth init
initAuth().catch(console.warn);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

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

export interface PersistentProfile {
  avatarUrl?: string;
  name?: string;
  title?: string;
  bio?: string;
  summary?: string;
  phone?: string;
  email?: string;
  location?: string;
  status?: string;
  updatedAt?: Timestamp | Date | any;
}

/**
 * Compresses an image File or Data URL to a square 400x400 WebP/JPEG data URL (<100KB)
 */
export async function compressProfileImage(fileOrDataUrl: File | string, maxDimension = 400, quality = 0.85): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      // Crop to center square
      const minSide = Math.min(width, height);
      const startX = (width - minSide) / 2;
      const startY = (height - minSide) / 2;

      canvas.width = Math.min(minSide, maxDimension);
      canvas.height = Math.min(minSide, maxDimension);

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context not available'));
        return;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Draw cropped and scaled image
      ctx.drawImage(
        img,
        startX,
        startY,
        minSide,
        minSide,
        0,
        0,
        canvas.width,
        canvas.height
      );

      // Try WebP first for optimal compression, fallback to JPEG
      try {
        const webpDataUrl = canvas.toDataURL('image/webp', quality);
        if (webpDataUrl.startsWith('data:image/webp')) {
          resolve(webpDataUrl);
          return;
        }
      } catch (e) {
        // Fall through
      }

      const jpegDataUrl = canvas.toDataURL('image/jpeg', quality);
      resolve(jpegDataUrl);
    };

    img.onerror = (err) => reject(err);

    if (typeof fileOrDataUrl === 'string') {
      img.src = fileOrDataUrl;
    } else {
      const reader = new FileReader();
      reader.onload = (e) => {
        img.src = e.target?.result as string;
      };
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(fileOrDataUrl);
    }
  });
}

/**
 * Save profile details & avatar permanently to Firestore
 */
export async function saveProfileToFirestore(data: PersistentProfile) {
  const path = 'profile/main';
  try {
    if (!currentUser) {
      await initAuth();
    }

    const profileDocRef = doc(db, 'profile', 'main');
    await setDoc(profileDocRef, {
      ...data,
      updatedAt: serverTimestamp(),
    }, { merge: true });

    // Also update local cache for instant zero-latency loading
    if (data.avatarUrl !== undefined) {
      if (data.avatarUrl) {
        localStorage.setItem('custom_portfolio_avatar', data.avatarUrl);
      } else {
        localStorage.removeItem('custom_portfolio_avatar');
      }
    }

    if (data.name) localStorage.setItem('custom_portfolio_name', data.name);
    if (data.title) localStorage.setItem('custom_portfolio_title', data.title);
    if (data.phone) localStorage.setItem('custom_portfolio_phone', data.phone);
    if (data.email) localStorage.setItem('custom_portfolio_email', data.email);
    if (data.location) localStorage.setItem('custom_portfolio_location', data.location);

    // Notify listeners
    window.dispatchEvent(new CustomEvent('profileUpdated', { detail: data }));
    window.dispatchEvent(new Event('avatarUpdated'));

    return { success: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

/**
 * Remove avatar from Firestore & reset to default
 */
export async function removeProfileAvatarFromFirestore() {
  const path = 'profile/main';
  try {
    if (!currentUser) {
      await initAuth();
    }

    const profileDocRef = doc(db, 'profile', 'main');
    await updateDoc(profileDocRef, {
      avatarUrl: deleteField(),
      updatedAt: serverTimestamp(),
    });

    localStorage.removeItem('custom_portfolio_avatar');
    window.dispatchEvent(new Event('avatarUpdated'));
    window.dispatchEvent(new CustomEvent('profileUpdated', { detail: { avatarUrl: null } }));

    return { success: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

/**
 * Subscribe to real-time profile changes from Firestore
 */
export function subscribeToProfile(callback: (profile: PersistentProfile | null) => void) {
  const path = 'profile/main';
  const profileDocRef = doc(db, 'profile', 'main');

  return onSnapshot(profileDocRef, (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.data() as PersistentProfile;
      if (data.avatarUrl) {
        localStorage.setItem('custom_portfolio_avatar', data.avatarUrl);
      } else if (data.avatarUrl === null) {
        localStorage.removeItem('custom_portfolio_avatar');
      }
      callback(data);
    } else {
      callback(null);
    }
  }, (error) => {
    handleFirestoreError(error, OperationType.GET, path);
  });
}

/**
 * Fetch profile once from Firestore
 */
export async function getProfileFromFirestore(): Promise<PersistentProfile | null> {
  const path = 'profile/main';
  try {
    const profileDocRef = doc(db, 'profile', 'main');
    const snap = await getDoc(profileDocRef);
    if (snap.exists()) {
      return snap.data() as PersistentProfile;
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

/**
 * Submit contact inquiry to Firestore
 */
export async function sendInquiryToFirestore(data: Omit<InquiryMessage, 'status' | 'createdAt'>) {
  const path = 'inquiries';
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
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Submit an endorsement/recommendation to Firestore
 */
export async function addVisitorEndorsement(data: Omit<VisitorEndorsement, 'createdAt'>) {
  const path = 'endorsements';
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
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Subscribe to real-time visitor endorsements
 */
export function subscribeToEndorsements(callback: (items: VisitorEndorsement[]) => void) {
  const path = 'endorsements';
  const endorsementsRef = collection(db, 'endorsements');
  const q = query(endorsementsRef, orderBy('createdAt', 'desc'), limit(20));

  return onSnapshot(q, (snapshot) => {
    const items: VisitorEndorsement[] = [];
    snapshot.forEach((doc) => {
      items.push({ id: doc.id, ...(doc.data() as Omit<VisitorEndorsement, 'id'>) });
    });
    callback(items);
  }, (error) => {
    handleFirestoreError(error, OperationType.GET, path);
  });
}
