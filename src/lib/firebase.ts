import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Test Connection
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'system', 'connection-test'));
    console.log('Firebase connection successful');
  } catch (error: any) {
    if (error.message?.includes('the client is offline') || error.message?.includes('permission-denied')) {
      console.warn('Initial connection test failed (expected if rules are strict and no test doc exists), proceeding...');
    }
  }
}
testConnection();
