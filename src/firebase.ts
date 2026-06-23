import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore, collection, addDoc, getDocs, query, where, orderBy, serverTimestamp, doc, getDoc, updateDoc, getDocFromServer, setDoc, deleteDoc } from "firebase/firestore";
import firebaseConfig from "../firebase-applet-config.json";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const googleProvider = new GoogleAuthProvider();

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
    userId?: string;
    email?: string | null;
    emailVerified?: boolean;
    isAnonymous?: boolean;
    tenantId?: string | null;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if(error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration. ");
    }
  }
}
testConnection();

let signInPromise: Promise<any> | null = null;

export const signInWithGoogle = async () => {
  if (signInPromise) {
    console.warn("A Google sign-in operation is already in progress. Reusing existing request.");
    return signInPromise;
  }

  signInPromise = (async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error: any) {
      if (error.code === 'auth/popup-closed-by-user') {
        console.log('User closed the sign-in popup.');
        return null;
      }
      if (error.code === 'auth/cancelled-popup-request') {
        console.log('Suppressed concurrent popup request error.');
        return null;
      }
      console.error("Error signing in with Google:", error);
      throw error;
    } finally {
      signInPromise = null;
    }
  })();

  return signInPromise;
};

export const logout = () => signOut(auth);

// Helper functions for Firestore
export const saveInterview = async (interviewData: any) => {
  const path = "interviews";
  try {
    return await addDoc(collection(db, path), {
      ...interviewData,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
};

export const getInterviews = async (userId: string) => {
  const path = "interviews";
  try {
    const q = query(
      collection(db, path),
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
};

export const updateInterview = async (id: string, data: any) => {
  const path = `interviews/${id}`;
  try {
    const docRef = doc(db, "interviews", id);
    return await updateDoc(docRef, data);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
};

export const saveInterviewDraft = async (
  userId: string,
  company: string,
  role: string,
  code: string,
  languageId: string,
  extra?: { activeStageIndex?: number; messages?: any[]; timeLeft?: number; currentQuestion?: any }
) => {
  const sanitize = (str: string) => str.replace(/[^a-zA-Z0-9_-]/g, "");
  const draftId = `${sanitize(company)}_${sanitize(role)}`;
  const path = `users/${userId}/drafts/${draftId}`;
  try {
    const docRef = doc(db, "users", userId, "drafts", draftId);
    await setDoc(docRef, {
      userId,
      company,
      role,
      code,
      languageId,
      ...(extra || {}),
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
};

export const getInterviewDraft = async (userId: string, company: string, role: string) => {
  const sanitize = (str: string) => str.replace(/[^a-zA-Z0-9_-]/g, "");
  const draftId = `${sanitize(company)}_${sanitize(role)}`;
  const path = `users/${userId}/drafts/${draftId}`;
  try {
    const docRef = doc(db, "users", userId, "drafts", draftId);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return snap.data();
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
};

export const deleteInterviewDraft = async (userId: string, company: string, role: string) => {
  const sanitize = (str: string) => str.replace(/[^a-zA-Z0-9_-]/g, "");
  const draftId = `${sanitize(company)}_${sanitize(role)}`;
  const path = `users/${userId}/drafts/${draftId}`;
  try {
    const docRef = doc(db, "users", userId, "drafts", draftId);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
};

