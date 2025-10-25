import React, { useState, useEffect } from 'react';
import { useFavs } from '../context/FavoritesContext';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import Navbar from './Navbar';

export default function EmailFavoritesTest() {
  const { favs, toggle, getUserInfo, debugLocalStorage, ensureFavoritesStored } = useFavs();
  const [user, setUser] = useState(null);
  const [testResults, setTestResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
    });
    return () => unsubscribe();
  }, []);

  const addTestResult = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setTestResults(prev => [...prev, { message, type, timestamp }]);
  };

  const testEmailBasedStorage = async () => {
    setLoading(true);
    addTestResult('🧪 Starting email-based favorites test...', 'info');

    if (!user || !user.email) {
      addTestResult('❌ No authenticated user found. Please log in first.', 'error');
      setLoading(false);
      return;
    }

    const userEmail = user.email;
    addTestResult(`👤 Testing for user: ${userEmail}`, 'info');

    try {
      // Test 1: Check current favorites
      addTestResult(`📊 Current favorites count: ${favs.length}`, 'info');
      addTestResult(`📋 Current favorites: ${favs.join(', ') || 'None'}`, 'info');

      // Test 2: Add a test favorite
      const testRecipeId = `test-recipe-${Date.now()}`;
      addTestResult(`➕ Adding test recipe: ${testRecipeId}`, 'info');
      await toggle(testRecipeId);

      // Test 3: Check localStorage
      const localStorageKey = `favs_${userEmail}`;
      const localStorageData = localStorage.getItem(localStorageKey);
      addTestResult(`📱 localStorage key: ${localStorageKey}`, 'info');
      addTestResult(`📱 localStorage data: ${localStorageData || 'None'}`, 'info');

      // Test 4: Check Firestore
      const userDoc = doc(db, 'users', userEmail);
      const userSnap = await getDoc(userDoc);
      
      if (userSnap.exists()) {
        const userData = userSnap.data();
        addTestResult(`🔥 Firestore document exists for: ${userEmail}`, 'success');
        addTestResult(`🔥 Firestore favorites: ${userData.favorites?.join(', ') || 'None'}`, 'info');
        addTestResult(`🔥 Firestore email: ${userData.email}`, 'info');
      } else {
        addTestResult(`❌ Firestore document does not exist for: ${userEmail}`, 'error');
      }

      // Test 5: Verify favorites are user-specific
      addTestResult('🔍 Checking if favorites are user-specific...', 'info');
      const allLocalStorageKeys = Object.keys(localStorage).filter(key => key.startsWith('favs_'));
      addTestResult(`🔍 All localStorage favorites keys: ${allLocalStorageKeys.join(', ')}`, 'info');

      // Test 6: Remove test favorite
      addTestResult(`➖ Removing test recipe: ${testRecipeId}`, 'info');
      await toggle(testRecipeId);

      addTestResult('✅ Email-based favorites test completed!', 'success');

    } catch (error) {
      addTestResult(`❌ Test failed: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const testMultipleUsers = async () => {
    setLoading(true);
    addTestResult('🧪 Testing multiple user scenarios...', 'info');

    // Test with different email addresses
    const testEmails = ['user1@test.com', 'user2@test.com', 'user3@test.com'];

    for (const testEmail of testEmails) {
      addTestResult(`\n👤 Testing with email: ${testEmail}`, 'info');

      // Simulate different favorites for each user
      const testFavorites = [`recipe-${testEmail}-1`, `recipe-${testEmail}-2`];
      
      // Create test document in Firestore
      try {
        const userDoc = doc(db, 'users', testEmail);
        await setDoc(userDoc, {
          favorites: testFavorites,
          email: testEmail,
          displayName: testEmail,
          createdAt: new Date().toISOString()
        });
        addTestResult(`✅ Created test document for ${testEmail}`, 'success');
      } catch (error) {
        addTestResult(`❌ Failed to create test document for ${testEmail}: ${error.message}`, 'error');
      }
    }

    addTestResult('✅ Multiple user test completed!', 'success');
    setLoading(false);
  };

  const testFavoritesPersistence = async () => {
    setLoading(true);
    addTestResult('🧪 Testing favorites persistence across login/logout...', 'info');

    if (!user || !user.email) {
      addTestResult('❌ Please log in first to test persistence', 'error');
      setLoading(false);
      return;
    }

    const userEmail = user.email;
    addTestResult(`👤 Testing persistence for user: ${userEmail}`, 'info');

    try {
      // Step 1: Add some test favorites
      const testRecipeIds = [`persist-test-1-${Date.now()}`, `persist-test-2-${Date.now()}`];
      addTestResult(`➕ Adding test favorites: ${testRecipeIds.join(', ')}`, 'info');
      
      for (const recipeId of testRecipeIds) {
        await toggle(recipeId);
      }

      // Step 2: Check current state
      addTestResult(`📊 Current favorites count: ${favs.length}`, 'info');
      addTestResult(`📋 Current favorites: ${favs.join(', ')}`, 'info');

      // Step 3: Check localStorage
      const localStorageKey = `favs_${userEmail}`;
      const localStorageData = localStorage.getItem(localStorageKey);
      addTestResult(`📱 localStorage key: ${localStorageKey}`, 'info');
      addTestResult(`📱 localStorage data: ${localStorageData || 'None'}`, 'info');

      // Step 4: Check Firestore
      const userDoc = doc(db, 'users', userEmail);
      const userSnap = await getDoc(userDoc);
      
      if (userSnap.exists()) {
        const userData = userSnap.data();
        addTestResult(`🔥 Firestore document exists for: ${userEmail}`, 'success');
        addTestResult(`🔥 Firestore favorites: ${userData.favorites?.join(', ') || 'None'}`, 'info');
      } else {
        addTestResult(`❌ Firestore document does not exist for: ${userEmail}`, 'error');
      }

      addTestResult('✅ Favorites persistence test completed!', 'success');
      addTestResult('💡 Now try logging out and back in to see if favorites persist', 'info');

    } catch (error) {
      addTestResult(`❌ Test failed: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const syncFavorites = async () => {
    setLoading(true);
    addTestResult('🔄 Manually syncing favorites to storage...', 'info');

    if (!user || !user.email) {
      addTestResult('❌ Please log in first to sync favorites', 'error');
      setLoading(false);
      return;
    }

    try {
      await ensureFavoritesStored();
      addTestResult('✅ Favorites synced successfully!', 'success');
      addTestResult(`📊 Current favorites count: ${favs.length}`, 'info');
      addTestResult(`📋 Current favorites: ${favs.join(', ') || 'None'}`, 'info');
    } catch (error) {
      addTestResult(`❌ Sync failed: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const clearTestResults = () => {
    setTestResults([]);
  };

  const userInfo = getUserInfo();

  return (
    <>
      <Navbar />
      <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
        <h2>Email-Based Favorites Storage Test</h2>
        
        <div style={{ marginBottom: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
          <h3>Current User Status</h3>
          <p><strong>Email:</strong> {userInfo.email || 'Not logged in'}</p>
          <p><strong>Display Name:</strong> {userInfo.displayName}</p>
          <p><strong>Authenticated:</strong> {userInfo.isAuthenticated ? 'Yes' : 'No'}</p>
          <p><strong>Current Favorites Count:</strong> {favs.length}</p>
        </div>

        <div style={{ marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button 
            onClick={testEmailBasedStorage}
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
            Test Email-Based Storage
          </button>
          
          <button 
            onClick={testMultipleUsers}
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
            Test Multiple Users
          </button>
          
          <button 
            onClick={testFavoritesPersistence}
            disabled={loading || !user}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: user ? '#6f42c1' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: (loading || !user) ? 'not-allowed' : 'pointer'
            }}
          >
            Test Persistence
          </button>
          
          <button 
            onClick={debugLocalStorage}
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
            Debug localStorage
          </button>
          
          <button 
            onClick={clearTestResults}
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
              Click a test button to start testing email-based favorites storage...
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
                  fontSize: '0.9rem'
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
          <h3>How Email-Based Storage Works</h3>
          <ul>
            <li><strong>Firestore:</strong> Documents stored with email as document ID: <code>users/{"{email}"}</code></li>
            <li><strong>localStorage:</strong> Keys stored as <code>favs_{"{email}"}</code> for authenticated users</li>
            <li><strong>Guest Users:</strong> Stored as <code>favs_guest</code> in localStorage</li>
            <li><strong>User Switching:</strong> Favorites are cleared and reloaded when user changes</li>
            <li><strong>Real-time Sync:</strong> Changes sync immediately across devices for authenticated users</li>
          </ul>
        </div>
      </div>
    </>
  );
} 