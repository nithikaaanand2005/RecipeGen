import { createContext, useContext, useState, useEffect } from "react";
import { db, auth } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { onAuthStateChanged } from "firebase/auth";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favs, setFavs] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper function to get user-specific localStorage key
  const getLocalStorageKey = (userEmail) => {
    return userEmail ? `favs_${userEmail}` : 'favs_guest';
  };

  // Load favorites from localStorage
  const loadFromLocalStorage = (userEmail) => {
    try {
      const key = getLocalStorageKey(userEmail);
      const saved = localStorage.getItem(key);
      const parsedFavs = saved ? JSON.parse(saved) : [];
      console.log('📱 Loaded from localStorage:', key, parsedFavs);
      return parsedFavs;
    } catch (error) {
      console.error('❌ Error loading from localStorage:', error);
      return [];
    }
  };

  // Save favorites to localStorage
  const saveToLocalStorage = (userEmail, favorites) => {
    try {
      const key = getLocalStorageKey(userEmail);
      localStorage.setItem(key, JSON.stringify(favorites));
      console.log('📱 Saved to localStorage:', key, favorites);
    } catch (error) {
      console.error('❌ Error saving to localStorage:', error);
    }
  };

  // Load favorites from Firestore
  const loadFromFirestore = async (userEmail) => {
    try {
      const userDoc = doc(db, 'users', userEmail);
          const userSnap = await getDoc(userDoc);
      
          if (userSnap.exists()) {
        const userData = userSnap.data();
        const firestoreFavs = userData.favorites || [];
        console.log('🔥 Loaded from Firestore:', userEmail, firestoreFavs);
        return firestoreFavs;
          } else {
        console.log('📄 No Firestore document for:', userEmail);
        return [];
      }
    } catch (error) {
      console.error('❌ Error loading from Firestore:', error);
      return [];
    }
  };

  // Save favorites to Firestore
  const saveToFirestore = async (userEmail, favorites) => {
    try {
      console.log('🔥 Attempting to save to Firestore for user:', userEmail);
      console.log('🔥 Favorites to save:', favorites);
      
      const userDoc = doc(db, 'users', userEmail);
      const userData = {
        favorites: favorites,
        email: userEmail,
        displayName: user?.displayName || userEmail,
        lastUpdated: new Date().toISOString(),
        updatedAt: new Date()
      };
      
      await setDoc(userDoc, userData, { merge: true });
      console.log('✅ Successfully saved to Firestore:', userEmail, favorites);
      
      // Verify the save by reading back
      const verifySnap = await getDoc(userDoc);
      if (verifySnap.exists()) {
        const savedData = verifySnap.data();
        console.log('✅ Verified save - Firestore data:', savedData.favorites);
        return true;
        } else {
        console.log('❌ Verification failed - document not found after save');
        return false;
      }
          } catch (error) {
      console.error('❌ Error saving to Firestore:', error);
      console.error('❌ Error code:', error.code);
      console.error('❌ Error message:', error.message);
      return false;
    }
  };

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log('🔐 Auth state changed:', firebaseUser?.email || 'No user');
      
      if (firebaseUser && firebaseUser.email) {
        // User logged in
        setUser(firebaseUser);
        
        console.log('🔥 Loading favorites from Firebase for user:', firebaseUser.email);
        
        // Load favorites from Firebase FIRST
        let userFavorites = await loadFromFirestore(firebaseUser.email);
        
        if (userFavorites.length === 0) {
          console.log('📄 No favorites found in Firebase, checking localStorage...');
          // Try localStorage as fallback
          userFavorites = loadFromLocalStorage(firebaseUser.email);
          if (userFavorites.length > 0) {
            console.log('📱 Found favorites in localStorage, migrating to Firebase...');
            // Migrate localStorage favorites to Firebase
            await saveToFirestore(firebaseUser.email, userFavorites);
          }
        }
        
        setFavs(userFavorites);
        console.log('✅ Loaded favorites for user:', firebaseUser.email, userFavorites);
        
      } else {
        // User logged out or no user
        setUser(null);
        
        // Load guest favorites from localStorage only
        const guestFavs = loadFromLocalStorage(null);
        setFavs(guestFavs);
        console.log('✅ Loaded guest favorites:', guestFavs);
      }
      
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, []);

  // Toggle favorite
  const toggle = async (id) => {
    if (!id) {
      console.error('❌ Invalid recipe ID provided to toggle');
      return;
    }

    console.log('🔄 Toggling favorite for recipe ID:', id);
    console.log('🔄 Current favorites:', favs);
    console.log('🔄 Current user:', user?.email || 'guest');

    let newFavs;
    if (favs.includes(id)) {
      newFavs = favs.filter(x => x !== id);
      console.log('➖ Removing recipe from favorites:', id);
    } else {
      newFavs = [...favs, id];
      console.log('➕ Adding recipe to favorites:', id);
    }
    
    // Update state immediately
    setFavs(newFavs);
    console.log('🔄 New favorites array:', newFavs);
    
    // For authenticated users, save to Firebase FIRST
    if (user && user.email) {
      console.log('🔥 Saving to Firebase for user:', user.email);
      const firestoreSuccess = await saveToFirestore(user.email, newFavs);
      
      if (firestoreSuccess) {
        console.log('✅ Successfully saved to Firebase');
        setError(null);
        // Also save to localStorage as backup
        saveToLocalStorage(user.email, newFavs);
      } else {
        console.log('❌ Failed to save to Firebase');
        setError('Failed to save to Firebase');
        // Still save to localStorage as fallback
        saveToLocalStorage(user.email, newFavs);
      }
    } else {
      // For guest users, save to localStorage only
      console.log('📱 Saving to localStorage for guest user');
      saveToLocalStorage(null, newFavs);
    }
  };

  // Clear all favorites
  const clearFavorites = async () => {
    console.log('🗑️ Clearing all favorites for user:', user?.email || 'guest');
    
    setFavs([]);
    
    if (user && user.email) {
      // For authenticated users, clear Firebase FIRST
      console.log('🔥 Clearing favorites from Firebase for user:', user.email);
      const firestoreSuccess = await saveToFirestore(user.email, []);
      
      if (firestoreSuccess) {
        console.log('✅ Successfully cleared from Firebase');
        setError(null);
      } else {
        console.log('❌ Failed to clear from Firebase');
        setError('Failed to clear from Firebase');
      }
      
      // Also clear localStorage as backup
      saveToLocalStorage(user.email, []);
    } else {
      // For guest users, clear localStorage only
      saveToLocalStorage(null, []);
    }
  };

  // Get user info
  const getUserInfo = () => {
    if (user) {
      return {
        email: user.email,
        displayName: user.displayName || user.email,
        isAuthenticated: true
      };
    }
    return {
      email: null,
      displayName: 'Guest User',
      isAuthenticated: false
    };
  };

  // Migrate guest favorites to user account
  const migrateGuestFavorites = async () => {
    if (!user || !user.email) {
      console.error('❌ No authenticated user to migrate favorites to');
      return;
    }

    console.log('🔄 Migrating guest favorites to user account:', user.email);

    try {
      const guestFavs = loadFromLocalStorage(null);
      if (guestFavs.length > 0) {
        const mergedFavs = [...new Set([...favs, ...guestFavs])]; // Remove duplicates
        
        console.log('🔄 Guest favorites:', guestFavs);
        console.log('🔄 Current user favorites:', favs);
        console.log('🔄 Merged favorites:', mergedFavs);
        
        setFavs(mergedFavs);
        saveToLocalStorage(user.email, mergedFavs);
        await saveToFirestore(user.email, mergedFavs);
        
        // Clear guest favorites
        saveToLocalStorage(null, []);
        console.log('✅ Successfully migrated guest favorites to user account:', user.email);
      } else {
        console.log('📱 No guest favorites found to migrate');
      }
    } catch (error) {
      console.error('❌ Error migrating guest favorites:', error);
      setError('Failed to migrate favorites: ' + error.message);
    }
  };

  // Debug function to show all localStorage favorites
  const debugLocalStorage = () => {
    const keys = Object.keys(localStorage);
    const favKeys = keys.filter(key => key.startsWith('favs_'));
    console.log('🔍 All localStorage favorites keys:', favKeys);
    favKeys.forEach(key => {
      const value = localStorage.getItem(key);
      console.log(`🔍 ${key}:`, value ? JSON.parse(value) : 'empty');
    });
  };

  // Manual sync function
  const syncFavorites = async () => {
    if (!user || !user.email) {
      console.log('❌ No authenticated user to sync favorites for');
      return;
    }

    console.log('🔄 Manually syncing favorites for:', user.email);
    
    // Save current favorites to both storage systems
    saveToLocalStorage(user.email, favs);
    const firestoreSuccess = await saveToFirestore(user.email, favs);
    
    if (firestoreSuccess) {
      console.log('✅ Favorites synced successfully');
      setError(null);
    } else {
      console.log('❌ Failed to sync to Firestore');
      setError('Failed to sync to Firestore');
    }
  };

  // Check if favorites are stored in Firebase
  const checkFirebaseStorage = async () => {
    if (!user || !user.email) {
      console.log('❌ No authenticated user to check');
      return false;
    }

    try {
      console.log('🔍 Checking Firebase storage for user:', user.email);
      const userDoc = doc(db, 'users', user.email);
      const userSnap = await getDoc(userDoc);
      
      if (userSnap.exists()) {
        const userData = userSnap.data();
        const firebaseFavorites = userData.favorites || [];
        console.log('✅ Found user document in Firebase');
        console.log('📋 Firebase favorites:', firebaseFavorites);
        console.log('📋 Current favorites:', favs);
        
        // Check if they match
        const match = JSON.stringify(firebaseFavorites) === JSON.stringify(favs);
        console.log('🔍 Favorites match:', match);
        
        return {
          exists: true,
          firebaseFavorites: firebaseFavorites,
          currentFavorites: favs,
          match: match
        };
      } else {
        console.log('❌ User document not found in Firebase');
        return {
          exists: false,
          firebaseFavorites: [],
          currentFavorites: favs,
          match: false
        };
      }
    } catch (error) {
      console.error('❌ Error checking Firebase storage:', error);
      return {
        exists: false,
        error: error.message,
        currentFavorites: favs,
        match: false
      };
    }
  };

  console.log('🔄 FavoritesContext render - favs:', favs, 'user:', user?.email, 'loading:', loading, 'error:', error);

  return (
    <FavoritesContext.Provider value={{ 
      favs, 
      toggle, 
      clearFavorites, 
      getUserInfo, 
      migrateGuestFavorites,
      loading, 
      error,
      user,
      debugLocalStorage,
      syncFavorites,
      checkFirebaseStorage
    }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavs = () => useContext(FavoritesContext);
