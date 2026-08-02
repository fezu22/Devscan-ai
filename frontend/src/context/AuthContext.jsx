import { createContext, useState, useEffect } from 'react'
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  signOut
} from 'firebase/auth'
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db, googleProvider, githubProvider } from '../services/firebase'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Timeout to prevent infinite loading
    const timeoutId = setTimeout(() => {
      console.warn('Auth state check timed out, setting loading to false')
      setLoading(false)
    }, 5000) // 5 second timeout

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log('Auth state changed:', user ? 'Logged in' : 'Logged out')
      clearTimeout(timeoutId) // Clear timeout when auth state changes
      
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid))
          if (!userDoc.exists()) {
            await setDoc(doc(db, 'users', user.uid), {
              email: user.email,
              displayName: user.displayName,
              photoURL: user.photoURL,
              createdAt: serverTimestamp(),
              scanCount: 0,
              projects: []
            })
          }
          setUser(user)
        } catch (error) {
          console.error('Error fetching user document:', error)
          // Set user even if firestore fails (offline mode)
          setUser(user)
        }
      } else {
        setUser(null)
      }
      setLoading(false)
      console.log('Loading state set to false')
    })

    return () => {
      unsubscribe()
      clearTimeout(timeoutId)
    }
  }, [])

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider)
      return result.user
    } catch (error) {
      throw error
    }
  }

  const logout = async () => {
    try {
      await signOut(auth)
    } catch (error) {
      throw error
    }
  }

  const value = {
    user,
    loading,
    signInWithGoogle,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
