import { createContext, useContext, useState, useEffect } from 'react';
import { auth as firebaseAuth, googleProvider, signInWithPopup, signOut as firebaseSignOut, getAuth } from '../firebase';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing token on mount
    const token = localStorage.getItem('token');
    if (token) {
      authAPI.getProfile()
        .then((data) => {
          setUser(data.user);
        })
        .catch(() => {
          localStorage.removeItem('token');
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const response = await authAPI.login({ email, password });
    if (response.token) {
      localStorage.setItem('token', response.token);
      setUser(response.user);
    }
    return response;
  };

  const signup = async (name, email, password) => {
    const response = await authAPI.register({ name, email, password });
    if (response.token) {
      localStorage.setItem('token', response.token);
      setUser(response.user);
    }
    return response;
  };

  const googleLogin = async () => {
    try {
      // Sign in with Google using Firebase
      const auth = getAuth();
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;

      // Get the Google ID token
      const idToken = await firebaseUser.getIdToken();

      // Send the Google user info to backend to create/sync user
      const response = await authAPI.googleLogin({
        email: firebaseUser.email,
        name: firebaseUser.displayName,
        photoURL: firebaseUser.photoURL,
        uid: firebaseUser.uid,
        idToken: idToken
      });

      if (response.token) {
        localStorage.setItem('token', response.token);
        setUser(response.user);
      }

      return response;
    } catch (error) {
      console.error('Google login error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      // Sign out from Firebase
      const auth = getAuth();
      await firebaseSignOut(auth);
    } catch (err) {
      // Ignore Firebase errors
    }
    try {
      await authAPI.logout();
    } catch (err) {
      // Ignore errors, just clear local state
    }
    localStorage.removeItem('token');
    setUser(null);
  };

  const value = { user, loading, login, signup, googleLogin, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
