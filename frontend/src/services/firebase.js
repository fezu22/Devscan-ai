import { initializeApp } from 'firebase/app'
import { getAnalytics } from 'firebase/analytics'
import { getAuth, GoogleAuthProvider, GithubAuthProvider, setPersistence, browserLocalPersistence } from 'firebase/auth'
import { getFirestore, initializeFirestore, persistentLocalCache } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyBScK4FjQ_TeBN3p6cT1u7Zu_EqCDIvpGw",
  authDomain: "devscan-ai.firebaseapp.com",
  projectId: "devscan-ai",
  storageBucket: "devscan-ai.firebasestorage.app",
  messagingSenderId: "973120120262",
  appId: "1:973120120262:web:5b97c8684a66fc88defec7",
  measurementId: "G-P2Z0EHGEHY"
}

const app = initializeApp(firebaseConfig)

// Initialize Analytics only in browser environment
let analytics
if (typeof window !== 'undefined') {
  try {
    analytics = getAnalytics(app)
  } catch (error) {
    console.warn('Failed to initialize Firebase Analytics:', error.message)
  }
}

// Initialize Auth with persistence
export const auth = getAuth(app)
setPersistence(auth, browserLocalPersistence).catch((error) => {
  console.warn('Failed to set auth persistence:', error)
})

// Initialize Firestore with offline persistence (using new API)
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache()
})

export const storage = getStorage(app)
export const googleProvider = new GoogleAuthProvider()
export const githubProvider = new GithubAuthProvider()

export { analytics }
export default app
