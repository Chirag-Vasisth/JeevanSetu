import admin from 'firebase-admin';

// NOTE: In a real scenario, you need to download a service account JSON file from Firebase Console
// and place it securely, then reference it here, or use environment variables.

try {
  // If FIREBASE_SERVICE_ACCOUNT is provided as a stringified JSON in .env
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
  } else {
    // Fallback/Mock initialization
    console.warn("⚠️ No Firebase credentials found. Using mock/unauthenticated app.");
    admin.initializeApp();
  }
} catch (error) {
  console.error("Firebase Admin Initialization Error", error);
}

export const db = admin.firestore();
export const auth = admin.auth();
