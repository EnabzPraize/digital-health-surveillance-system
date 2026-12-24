import { createContext, useContext, useEffect, useState } from 'react'
import { auth, db } from '../firebase'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'

const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [userRole, setUserRole] = useState(null)
  const [loading, setLoading] = useState(true)

  async function register(email, password, name, role, inviteCode) {
    const result = await createUserWithEmailAndPassword(auth, email, password)
    const userData = {
      name,
      email,
      role,
      status: 'active',
      createdAt: new Date()
    }
    if (role === 'health_worker') {
      userData.inviteCode = (inviteCode || '').trim().toUpperCase()
    }

    try {
      await setDoc(doc(db, 'users', result.user.uid), userData)
    } catch (error) {
      if (error.code === 'permission-denied') {
        await result.user.delete()
        throw new Error('Invalid invite code. Please contact your administrator.')
      }
      throw error
    }

    setUserRole(role)
    return result
  }

  async function login(email, password) {
    const result = await signInWithEmailAndPassword(auth, email, password)
    const docSnap = await getDoc(doc(db, 'users', result.user.uid))
    if (docSnap.exists() && docSnap.data().status === 'suspended') {
      await signOut(auth)
      throw new Error('Your account has been suspended. Contact an administrator.')
    }
    return result
  }

  async function logout() {
    return signOut(auth)
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const docSnap = await getDoc(doc(db, 'users', user.uid))
        if (docSnap.exists() && docSnap.data().status === 'suspended') {
          await signOut(auth)
          setCurrentUser(null)
          setUserRole(null)
        } else {
          setCurrentUser(user)
          setUserRole(docSnap.exists() ? docSnap.data().role : null)
        }
      } else {
        setCurrentUser(null)
        setUserRole(null)
      }
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const value = { currentUser, userRole, register, login, logout }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
