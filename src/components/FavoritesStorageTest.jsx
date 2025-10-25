import React, { useState, useEffect } from 'react';
import { useFavs } from '../context/FavoritesContext';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc, collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import Navbar from './Navbar';

export default function FavoritesStorageTest() {
  const { favs, toggle, getUserInfo } = useFavs();
  const [user, setUser] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      addLog(`🔐 Auth changed: ${firebaseUser?.email || 'No user'}`);
    });
    return () => unsubscribe();
  }, []);

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { message, timestamp, type }]);
    console.log(`[${timestamp}] ${message}`);
  };

  const testFirebaseConnection = async () => {
    setLoading(true);
    addLog('🧪 Testing Firebase connection...', 'info');

    try {
      // Test 1: Basic Firebase connection
      addLog('📡 Testing basic Firebase connection...', 'info');
      const testDoc = doc(db, 'test', 'connection');
      await setDoc(testDoc, {
        timestamp: new Date().toISOString(),
        message: 'Connection test successful'
      });
      addLog('✅ Basic Firebase connection successful', 'success');

      // Test 2: Read from test document
      const testSnap = await getDoc(testDoc);
      if (testSnap.exists()) {
        addLog('✅ Firebase read operation successful', 'success');
      } else {
        addLog('❌ Firebase read operation failed', 'error');
      }

    } catch (error) {
      addLog(`❌ Firebase connection failed: ${error.message}`, 'error');
      addLog(`❌ Error code: ${error.code}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const testUserDocument = async () => {
    if (!user) {
      addLog('❌ No user logged in', 'error');
      return;
    }

    setLoading(true);
    addLog(`🧪 Testing user document for: ${user.email}`, 'info');

    try {
      // Test 1: Check if user document exists
      const userDoc = doc(db, 'users', user.email);
      const userSnap = await getDoc(userDoc);
      
      if (userSnap.exists()) {
        const userData = userSnap.data();
        addLog('✅ User document exists in Firebase', 'success');
        addLog(`📋 User data: ${JSON.stringify(userData)}`, 'info');
      } else {
        addLog('📄 User document does not exist, creating one...', 'info');
        
        // Create user document
        await setDoc(userDoc, {
          email: user.email,
          displayName: user.displayName || user.email,
          favorites: [],
          createdAt: new Date().toISOString()
        });
        addLog('✅ User document created successfully', 'success');
      }

      // Test 2: Write favorites to user document
      const testFavorites = [`test-${Date.now()}`, 'recipe-1', 'recipe-2'];
      await setDoc(userDoc, {
        favorites: testFavorites,
        lastUpdated: new Date().toISOString()
      }, { merge: true });
      addLog(`✅ Wrote favorites to Firebase: ${JSON.stringify(testFavorites)}`, 'success');

      // Test 3: Read favorites back
      const updatedSnap = await getDoc(userDoc);
      if (updatedSnap.exists()) {
        const updatedData = updatedSnap.data();
        addLog(`✅ Read favorites from Firebase: ${JSON.stringify(updatedData.favorites)}`, 'success');
      }

    } catch (error) {
      addLog(`❌ User document test failed: ${error.message}`, 'error');
      addLog(`❌ Error code: ${error.code}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const testToggleFunction = async () => {
    if (!user) {
      addLog('❌ No user logged in', 'error');
      return;
    }

    setLoading(true);
    addLog('🧪 Testing toggle function...', 'info');

    try {
      // Test 1: Add a favorite using toggle
      const testId = `toggle-test-${Date.now()}`;
      addLog(`➕ Adding favorite: ${testId}`, 'info');
      
      await toggle(testId);
      addLog(`✅ Toggle completed. Current count: ${favs.length}`, 'success');
      addLog(`📋 Current favorites: ${favs.join(', ')}`, 'info');

      // Test 2: Check if it's saved to Firebase
      await new Promise(resolve => setTimeout(resolve, 1000)); // Wait a bit
      
      const userDoc = doc(db, 'users', user.email);
      const userSnap = await getDoc(userDoc);
      
      if (userSnap.exists()) {
        const userData = userSnap.data();
        const firebaseFavorites = userData.favorites || [];
        addLog(`🔥 Firebase favorites: ${JSON.stringify(firebaseFavorites)}`, 'info');
        
        if (firebaseFavorites.includes(testId)) {
          addLog('✅ Favorite successfully saved to Firebase!', 'success');
        } else {
          addLog('❌ Favorite NOT found in Firebase', 'error');
        }
      } else {
        addLog('❌ User document not found in Firebase', 'error');
      }

    } catch (error) {
      addLog(`❌ Toggle test failed: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const checkAllUsers = async () => {
    setLoading(true);
    addLog('🧪 Checking all users in Firebase...', 'info');

    try {
      const usersCollection = collection(db, 'users');
      const usersSnap = await getDocs(usersCollection);
      
      addLog(`📊 Found ${usersSnap.size} users in Firebase`, 'info');
      
      usersSnap.forEach((doc) => {
        const userData = doc.data();
        addLog(`👤 User: ${doc.id}`, 'info');
        addLog(`📋 Favorites: ${JSON.stringify(userData.favorites || [])}`, 'info');
      });

    } catch (error) {
      addLog(`❌ Failed to check users: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const checkLocalStorage = () => {
    addLog('🧪 Checking localStorage...', 'info');
    
    const keys = Object.keys(localStorage);
    const favKeys = keys.filter(key => key.startsWith('favs_'));
    
    addLog(`📱 Found ${favKeys.length} favorites keys in localStorage`, 'info');
    
    favKeys.forEach(key => {
      const value = localStorage.getItem(key);
      const parsed = value ? JSON.parse(value) : [];
      addLog(`📱 ${key}: ${parsed.length} favorites`, 'info');
      addLog(`📋 Values: ${parsed.join(', ') || 'empty'}`, 'info');
    });
  };

  const clearLogs = () => {
    setLogs([]);
  };

  const userInfo = getUserInfo();

  return (
    <>
      <Navbar />
      <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2>Favorites Storage Test</h2>
        
        <div style={{ marginBottom: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
          <h3>Current State</h3>
          <p><strong>User:</strong> {userInfo.email || 'Not logged in'}</p>
          <p><strong>Favorites Count:</strong> {favs.length}</p>
          <p><strong>Favorites:</strong> {favs.join(', ') || 'None'}</p>
          <p><strong>Firebase Project:</strong> recipie-radar-16cf9</p>
        </div>

        <div style={{ marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button 
            onClick={testFirebaseConnection}
            disabled={loading}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: loading ? '#6c757d' : '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            Test Firebase Connection
          </button>
          
          <button 
            onClick={testUserDocument}
            disabled={loading || !user}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: (loading || !user) ? '#6c757d' : '#17a2b8',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: (loading || !user) ? 'not-allowed' : 'pointer'
            }}
          >
            Test User Document
          </button>
          
          <button 
            onClick={testToggleFunction}
            disabled={loading || !user}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: (loading || !user) ? '#6c757d' : '#ffc107',
              color: 'black',
              border: 'none',
              borderRadius: '5px',
              cursor: (loading || !user) ? 'not-allowed' : 'pointer'
            }}
          >
            Test Toggle Function
          </button>
          
          <button 
            onClick={checkAllUsers}
            disabled={loading}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: loading ? '#6c757d' : '#6f42c1',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            Check All Users
          </button>
          
          <button 
            onClick={checkLocalStorage}
            disabled={loading}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: loading ? '#6c757d' : '#fd7e14',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            Check localStorage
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
          maxHeight: '500px',
          overflow: 'auto',
          border: '1px solid #dee2e6'
        }}>
          <h3>Test Results</h3>
          {logs.length === 0 ? (
            <p style={{ color: '#6c757d', fontStyle: 'italic' }}>
              Click buttons to test favorites storage...
            </p>
          ) : (
            logs.map((log, index) => (
              <div 
                key={index} 
                style={{ 
                  marginBottom: '0.5rem',
                  padding: '0.5rem',
                  backgroundColor: 
                    log.type === 'success' ? '#d4edda' :
                    log.type === 'error' ? '#f8d7da' :
                    log.type === 'info' ? '#d1ecf1' : '#fff3cd',
                  border: 
                    log.type === 'success' ? '1px solid #c3e6cb' :
                    log.type === 'error' ? '1px solid #f5c6cb' :
                    log.type === 'info' ? '1px solid #bee5eb' : '1px solid #ffeaa7',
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
          <h3>Testing Steps</h3>
          <ol>
            <li><strong>Test Firebase Connection:</strong> Verifies basic Firebase connectivity</li>
            <li><strong>Test User Document:</strong> Checks if user document exists and can be written to</li>
            <li><strong>Test Toggle Function:</strong> Tests the actual favorites toggle functionality</li>
            <li><strong>Check All Users:</strong> Shows all users and their favorites in Firebase</li>
            <li><strong>Check localStorage:</strong> Shows what's stored locally</li>
          </ol>
          
          <h3>Common Issues</h3>
          <ul>
            <li><strong>Firebase Rules:</strong> Check if Firestore security rules allow read/write</li>
            <li><strong>Authentication:</strong> Make sure user is properly authenticated</li>
            <li><strong>Network:</strong> Check browser console for network errors</li>
            <li><strong>Firebase Config:</strong> Verify Firebase configuration is correct</li>
          </ul>
        </div>
      </div>
    </>
  );
} 