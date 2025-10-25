import React, { useState, useEffect } from 'react';
import { useFavs } from '../context/FavoritesContext';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import Navbar from './Navbar';

export default function StorageTest() {
  const { favs, toggle, getUserInfo } = useFavs();
  const [user, setUser] = useState(null);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      addLog(`Auth changed: ${firebaseUser?.email || 'No user'}`);
    });
    return () => unsubscribe();
  }, []);

  const addLog = (message) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { message, timestamp }]);
    console.log(`[${timestamp}] ${message}`);
  };

  const testAddFavorite = async () => {
    if (!user) {
      addLog('❌ No user logged in');
      return;
    }

    const testId = `test-${Date.now()}`;
    addLog(`➕ Adding favorite: ${testId}`);
    
    try {
      await toggle(testId);
      addLog(`✅ Toggle completed. Current count: ${favs.length}`);
      addLog(`📋 Current favorites: ${favs.join(', ')}`);
    } catch (error) {
      addLog(`❌ Error: ${error.message}`);
    }
  };

  const checkStorage = async () => {
    if (!user) {
      addLog('❌ No user logged in');
      return;
    }

    const userEmail = user.email;
    addLog(`🔍 Checking storage for: ${userEmail}`);

    // Check localStorage
    const localKey = `favs_${userEmail}`;
    const localData = localStorage.getItem(localKey);
    addLog(`📱 localStorage key: ${localKey}`);
    addLog(`📱 localStorage data: ${localData || 'None'}`);

    // Check Firestore
    try {
      const userDoc = doc(db, 'users', userEmail);
      const userSnap = await getDoc(userDoc);
      
      if (userSnap.exists()) {
        const userData = userSnap.data();
        addLog(`🔥 Firestore exists: ${JSON.stringify(userData.favorites)}`);
      } else {
        addLog(`❌ Firestore document does not exist`);
      }
    } catch (error) {
      addLog(`❌ Firestore error: ${error.message}`);
    }
  };

  const forceSave = async () => {
    if (!user) {
      addLog('❌ No user logged in');
      return;
    }

    const userEmail = user.email;
    addLog(`💾 Force saving favorites for: ${userEmail}`);

    try {
      // Save to Firestore
      const userDoc = doc(db, 'users', userEmail);
      await setDoc(userDoc, {
        favorites: favs,
        email: userEmail,
        displayName: user.displayName || userEmail,
        lastUpdated: new Date().toISOString()
      }, { merge: true });
      addLog(`✅ Saved to Firestore: ${JSON.stringify(favs)}`);

      // Save to localStorage
      const localKey = `favs_${userEmail}`;
      localStorage.setItem(localKey, JSON.stringify(favs));
      addLog(`✅ Saved to localStorage: ${JSON.stringify(favs)}`);

    } catch (error) {
      addLog(`❌ Save error: ${error.message}`);
    }
  };

  const clearLogs = () => {
    setLogs([]);
  };

  const userInfo = getUserInfo();

  return (
    <>
      <Navbar />
      <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
        <h2>Storage Test</h2>
        
        <div style={{ marginBottom: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
          <h3>Current State</h3>
          <p><strong>User:</strong> {userInfo.email || 'Not logged in'}</p>
          <p><strong>Favorites Count:</strong> {favs.length}</p>
          <p><strong>Favorites:</strong> {favs.join(', ') || 'None'}</p>
        </div>

        <div style={{ marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button 
            onClick={testAddFavorite}
            disabled={!user}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: user ? '#28a745' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: user ? 'pointer' : 'not-allowed'
            }}
          >
            Add Test Favorite
          </button>
          
          <button 
            onClick={checkStorage}
            disabled={!user}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: user ? '#17a2b8' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: user ? 'pointer' : 'not-allowed'
            }}
          >
            Check Storage
          </button>
          
          <button 
            onClick={forceSave}
            disabled={!user}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: user ? '#ffc107' : '#6c757d',
              color: 'black',
              border: 'none',
              borderRadius: '5px',
              cursor: user ? 'pointer' : 'not-allowed'
            }}
          >
            Force Save
          </button>
          
          <button 
            onClick={clearLogs}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Clear Logs
          </button>
        </div>

        <div style={{ 
          backgroundColor: '#f8f9fa', 
          padding: '1rem', 
          borderRadius: '8px',
          maxHeight: '400px',
          overflow: 'auto',
          border: '1px solid #dee2e6'
        }}>
          <h3>Logs</h3>
          {logs.length === 0 ? (
            <p style={{ color: '#6c757d', fontStyle: 'italic' }}>
              Click buttons to see logs...
            </p>
          ) : (
            logs.map((log, index) => (
              <div 
                key={index} 
                style={{ 
                  marginBottom: '0.5rem',
                  padding: '0.5rem',
                  backgroundColor: '#fff',
                  border: '1px solid #dee2e6',
                  borderRadius: '4px',
                  fontSize: '0.9rem',
                  fontFamily: 'monospace'
                }}
              >
                <span style={{ fontWeight: 'bold', color: '#495057' }}>
                  [{log.timestamp}]
                </span> {log.message}
              </div>
            ))
          )}
        </div>

        <div style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#6c757d' }}>
          <h3>Instructions</h3>
          <ol>
            <li><strong>Add Test Favorite:</strong> Adds a test recipe to favorites</li>
            <li><strong>Check Storage:</strong> Verifies if data is saved to both localStorage and Firestore</li>
            <li><strong>Force Save:</strong> Manually saves current favorites to both storage systems</li>
            <li><strong>Refresh Page:</strong> After adding favorites, refresh to see if they persist</li>
          </ol>
        </div>
      </div>
    </>
  );
} 