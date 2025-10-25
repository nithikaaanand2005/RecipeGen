import React, { useState } from 'react';
import { db, auth } from '../firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';

const FirebaseConnectionTest = () => {
  const [logs, setLogs] = useState([]);
  const [user, setUser] = useState(null);
  const [testResult, setTestResult] = useState(null);

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { message: `[${timestamp}] ${message}`, type }]);
    console.log(`[${timestamp}] ${message}`);
  };

  const testFirebaseConnection = async () => {
    addLog('🧪 Starting Firebase connection test...', 'info');
    
    try {
      // Test 1: Check if Firebase is initialized
      addLog('📡 Testing Firebase initialization...', 'info');
      if (!db) {
        addLog('❌ Firebase database not initialized', 'error');
        return;
      }
      addLog('✅ Firebase database initialized successfully', 'success');

      // Test 2: Check authentication state
      addLog('🔐 Checking authentication state...', 'info');
      const currentUser = auth.currentUser;
      if (currentUser) {
        addLog(`✅ User authenticated: ${currentUser.email}`, 'success');
        setUser(currentUser);
      } else {
        addLog('⚠️ No user authenticated - favorites will use localStorage only', 'warning');
      }

      // Test 3: Test Firestore write operation
      if (currentUser) {
        addLog('🔥 Testing Firestore write operation...', 'info');
        const testDoc = doc(db, 'test', 'connection-test');
        const testData = {
          timestamp: new Date().toISOString(),
          user: currentUser.email,
          test: true
        };
        
        await setDoc(testDoc, testData);
        addLog('✅ Firestore write test successful', 'success');

        // Test 4: Test Firestore read operation
        addLog('📖 Testing Firestore read operation...', 'info');
        const readSnap = await getDoc(testDoc);
        if (readSnap.exists()) {
          addLog('✅ Firestore read test successful', 'success');
          addLog(`📋 Read data: ${JSON.stringify(readSnap.data())}`, 'info');
        } else {
          addLog('❌ Firestore read test failed - document not found', 'error');
        }

        // Test 5: Test user document creation
        addLog('👤 Testing user document creation...', 'info');
        const userDoc = doc(db, 'users', currentUser.email);
        const userData = {
          email: currentUser.email,
          displayName: currentUser.displayName || currentUser.email,
          testFavorites: ['test-recipe-1', 'test-recipe-2'],
          lastUpdated: new Date().toISOString()
        };
        
        await setDoc(userDoc, userData, { merge: true });
        addLog('✅ User document creation test successful', 'success');

        // Verify user document
        const userSnap = await getDoc(userDoc);
        if (userSnap.exists()) {
          const savedData = userSnap.data();
          addLog('✅ User document verification successful', 'success');
          addLog(`📋 User favorites: ${JSON.stringify(savedData.testFavorites)}`, 'info');
          setTestResult('success');
        } else {
          addLog('❌ User document verification failed', 'error');
          setTestResult('failed');
        }
      } else {
        addLog('⚠️ Skipping Firestore tests - no authenticated user', 'warning');
        setTestResult('no-user');
      }

    } catch (error) {
      addLog(`❌ Firebase test failed: ${error.message}`, 'error');
      addLog(`❌ Error code: ${error.code}`, 'error');
      setTestResult('error');
    }
  };

  const clearLogs = () => {
    setLogs([]);
    setTestResult(null);
  };

  return (
    <div style={{ 
      padding: '20px', 
      maxWidth: '800px', 
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2>Firebase Connection Test</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Current Status:</h3>
        <p><strong>User:</strong> {user?.email || 'Not logged in'}</p>
        <p><strong>Test Result:</strong> {testResult || 'Not tested'}</p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={testFirebaseConnection}
          style={{ 
            padding: '10px 20px',
            backgroundColor: '#ff7043',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            marginRight: '10px'
          }}
        >
          Test Firebase Connection
        </button>
        <button 
          onClick={clearLogs}
          style={{ 
            padding: '10px 20px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Clear Logs
        </button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Test Logs:</h3>
        <div style={{ 
          height: '400px', 
          overflowY: 'auto', 
          border: '1px solid #ccc',
          padding: '10px',
          backgroundColor: '#f5f5f5',
          fontFamily: 'monospace',
          fontSize: '12px'
        }}>
          {logs.length === 0 ? (
            <div style={{ color: '#666', fontStyle: 'italic' }}>
              Click "Test Firebase Connection" to start testing...
            </div>
          ) : (
            logs.map((log, index) => (
              <div key={index} style={{ 
                marginBottom: '5px',
                color: log.type === 'error' ? 'red' : 
                       log.type === 'success' ? 'green' : 
                       log.type === 'warning' ? 'orange' : 'black'
              }}>
                {log.message}
              </div>
            ))
          )}
        </div>
      </div>

      <div style={{ 
        backgroundColor: '#e8f5e8', 
        padding: '15px', 
        borderRadius: '5px',
        border: '1px solid #4caf50'
      }}>
        <h3>What This Test Does:</h3>
        <ol>
          <li><strong>Firebase Initialization:</strong> Checks if Firebase is properly set up</li>
          <li><strong>Authentication:</strong> Verifies if user is logged in</li>
          <li><strong>Firestore Write:</strong> Tests writing data to Firestore</li>
          <li><strong>Firestore Read:</strong> Tests reading data from Firestore</li>
          <li><strong>User Document:</strong> Tests creating/updating user favorites document</li>
        </ol>
        
        <h3>Expected Results:</h3>
        <ul>
          <li><strong>Success:</strong> All tests pass - favorites should work</li>
          <li><strong>No User:</strong> User not logged in - favorites will use localStorage only</li>
          <li><strong>Error:</strong> Firebase configuration issue - check console for details</li>
        </ul>
      </div>
    </div>
  );
};

export default FirebaseConnectionTest; 