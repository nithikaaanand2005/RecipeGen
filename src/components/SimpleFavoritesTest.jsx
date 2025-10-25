import React, { useState, useEffect } from 'react';
import { useFavs } from '../context/FavoritesContext';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import Navbar from './Navbar';

export default function SimpleFavoritesTest() {
  const { favs, toggle, getUserInfo } = useFavs();
  const [user, setUser] = useState(null);
  const [testResults, setTestResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      console.log('🔐 Auth state changed in test:', firebaseUser?.email);
    });
    return () => unsubscribe();
  }, []);

  const addResult = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setTestResults(prev => [...prev, { message, type, timestamp }]);
    console.log(`[${timestamp}] ${message}`);
  };

  const testDirectFirestore = async () => {
    setLoading(true);
    addResult('🧪 Testing direct Firestore operations...', 'info');

    if (!user || !user.email) {
      addResult('❌ No authenticated user found', 'error');
      setLoading(false);
      return;
    }

    const userEmail = user.email;
    addResult(`👤 Testing for user: ${userEmail}`, 'info');

    try {
      // Test 1: Direct Firestore write
      const userDoc = doc(db, 'users', userEmail);
      const testData = {
        favorites: ['test-recipe-1', 'test-recipe-2'],
        email: userEmail,
        displayName: userEmail,
        createdAt: new Date().toISOString(),
        testTimestamp: Date.now()
      };

      addResult('📝 Writing test data to Firestore...', 'info');
      await setDoc(userDoc, testData);
      addResult('✅ Successfully wrote to Firestore', 'success');

      // Test 2: Direct Firestore read
      addResult('📖 Reading data from Firestore...', 'info');
      const userSnap = await getDoc(userDoc);
      
      if (userSnap.exists()) {
        const userData = userSnap.data();
        addResult(`✅ Firestore read successful: ${JSON.stringify(userData)}`, 'success');
      } else {
        addResult('❌ Firestore document does not exist after write', 'error');
      }

      // Test 3: Update operation
      addResult('🔄 Testing update operation...', 'info');
      await updateDoc(userDoc, {
        favorites: ['test-recipe-1', 'test-recipe-2', 'test-recipe-3'],
        lastUpdated: new Date().toISOString()
      });
      addResult('✅ Update operation successful', 'success');

      // Test 4: Read after update
      const updatedSnap = await getDoc(userDoc);
      if (updatedSnap.exists()) {
        const updatedData = updatedSnap.data();
        addResult(`✅ Updated data: ${JSON.stringify(updatedData.favorites)}`, 'success');
      }

    } catch (error) {
      addResult(`❌ Firestore test failed: ${error.message}`, 'error');
      console.error('Firestore error details:', error);
    } finally {
      setLoading(false);
    }
  };

  const testLocalStorage = () => {
    setLoading(true);
    addResult('🧪 Testing localStorage operations...', 'info');

    const userEmail = user?.email || 'guest';
    const storageKey = `favs_${userEmail}`;
    
    addResult(`📱 Testing localStorage key: ${storageKey}`, 'info');

    // Test 1: Write to localStorage
    const testFavorites = ['local-test-1', 'local-test-2'];
    localStorage.setItem(storageKey, JSON.stringify(testFavorites));
    addResult(`✅ Wrote to localStorage: ${JSON.stringify(testFavorites)}`, 'success');

    // Test 2: Read from localStorage
    const readData = localStorage.getItem(storageKey);
    const parsedData = readData ? JSON.parse(readData) : [];
    addResult(`✅ Read from localStorage: ${JSON.stringify(parsedData)}`, 'success');

    // Test 3: Check all localStorage keys
    const allKeys = Object.keys(localStorage).filter(key => key.startsWith('favs_'));
    addResult(`📋 All favorites keys: ${allKeys.join(', ')}`, 'info');

    setLoading(false);
  };

  const testCurrentState = () => {
    addResult('🧪 Testing current application state...', 'info');
    
    const userInfo = getUserInfo();
    addResult(`👤 Current user: ${userInfo.email || 'guest'}`, 'info');
    addResult(`📊 Current favorites count: ${favs.length}`, 'info');
    addResult(`📋 Current favorites: ${favs.join(', ') || 'None'}`, 'info');
    
    // Check localStorage for current user
    const userEmail = userInfo.email || 'guest';
    const storageKey = `favs_${userEmail}`;
    const localData = localStorage.getItem(storageKey);
    addResult(`📱 localStorage for current user: ${localData || 'None'}`, 'info');
  };

  const clearResults = () => {
    setTestResults([]);
  };

  const userInfo = getUserInfo();

  return (
    <>
      <Navbar />
      <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
        <h2>Simple Favorites Storage Test</h2>
        
        <div style={{ marginBottom: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
          <h3>Current State</h3>
          <p><strong>User:</strong> {userInfo.email || 'Not logged in'}</p>
          <p><strong>Favorites Count:</strong> {favs.length}</p>
          <p><strong>Favorites:</strong> {favs.join(', ') || 'None'}</p>
        </div>

        <div style={{ marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button 
            onClick={testDirectFirestore}
            disabled={loading || !user}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: user ? '#28a745' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: (loading || !user) ? 'not-allowed' : 'pointer'
            }}
          >
            Test Firestore
          </button>
          
          <button 
            onClick={testLocalStorage}
            disabled={loading}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: '#17a2b8',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            Test localStorage
          </button>
          
          <button 
            onClick={testCurrentState}
            disabled={loading}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: '#ffc107',
              color: 'black',
              border: 'none',
              borderRadius: '5px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            Test Current State
          </button>
          
          <button 
            onClick={clearResults}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Clear Results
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
          {testResults.length === 0 ? (
            <p style={{ color: '#6c757d', fontStyle: 'italic' }}>
              Click a test button to start debugging...
            </p>
          ) : (
            testResults.map((result, index) => (
              <div 
                key={index} 
                style={{ 
                  marginBottom: '0.5rem',
                  padding: '0.5rem',
                  backgroundColor: 
                    result.type === 'success' ? '#d4edda' :
                    result.type === 'error' ? '#f8d7da' :
                    result.type === 'info' ? '#d1ecf1' : '#fff3cd',
                  border: 
                    result.type === 'success' ? '1px solid #c3e6cb' :
                    result.type === 'error' ? '1px solid #f5c6cb' :
                    result.type === 'info' ? '1px solid #bee5eb' : '1px solid #ffeaa7',
                  borderRadius: '4px',
                  fontSize: '0.9rem',
                  fontFamily: 'monospace'
                }}
              >
                <span style={{ fontWeight: 'bold', color: '#495057' }}>
                  [{result.timestamp}]
                </span> {result.message}
              </div>
            ))
          )}
        </div>

        <div style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#6c757d' }}>
          <h3>Debugging Steps</h3>
          <ol>
            <li><strong>Test Current State:</strong> Check what the app thinks the current state is</li>
            <li><strong>Test localStorage:</strong> Verify localStorage operations work</li>
            <li><strong>Test Firestore:</strong> Verify Firestore connection and operations work</li>
            <li><strong>Check Console:</strong> Look for any error messages in browser console</li>
          </ol>
        </div>
      </div>
    </>
  );
} 