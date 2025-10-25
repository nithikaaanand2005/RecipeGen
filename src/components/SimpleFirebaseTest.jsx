import React, { useState } from 'react';
import { db, auth } from '../firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';

const SimpleFirebaseTest = () => {
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    const logMessage = `[${timestamp}] ${message}`;
    setLogs(prev => [...prev, { message: logMessage, type }]);
    console.log(logMessage);
  };

  const testSimpleWrite = async () => {
    setIsLoading(true);
    addLog('🧪 Starting simple Firebase test...', 'info');
    
    try {
      // Test 1: Basic write to a simple document
      addLog('📝 Testing simple document write...', 'info');
      
      const testDocRef = doc(db, 'test', 'simple-test');
      const testData = {
        message: 'Hello Firebase!',
        timestamp: new Date().toISOString(),
        user: auth.currentUser?.email || 'unknown'
      };
      
      addLog('📤 Attempting to write data...', 'info');
      await setDoc(testDocRef, testData);
      addLog('✅ Write successful!', 'success');
      
      // Test 2: Read back the data
      addLog('📖 Testing read operation...', 'info');
      const docSnap = await getDoc(testDocRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        addLog('✅ Read successful!', 'success');
        addLog(`📋 Data: ${JSON.stringify(data)}`, 'info');
      } else {
        addLog('❌ Document not found after write', 'error');
      }
      
    } catch (error) {
      addLog(`❌ Error: ${error.message}`, 'error');
      addLog(`❌ Error code: ${error.code}`, 'error');
      
      // Provide specific guidance based on error
      if (error.code === 'permission-denied') {
        addLog('🔧 Solution: Check Firestore security rules', 'error');
        addLog('🔧 Set rules to allow authenticated users to read/write', 'error');
      } else if (error.code === 'unavailable') {
        addLog('🔧 Solution: Check internet connection and Firebase project status', 'error');
      } else if (error.code === 'not-found') {
        addLog('🔧 Solution: Firestore database might not be created', 'error');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const testUserDocument = async () => {
    if (!auth.currentUser) {
      addLog('❌ No user logged in', 'error');
      return;
    }
    
    setIsLoading(true);
    addLog('👤 Testing user document creation...', 'info');
    
    try {
      const userDocRef = doc(db, 'users', auth.currentUser.email);
      const userData = {
        email: auth.currentUser.email,
        favorites: ['test-recipe-1', 'test-recipe-2'],
        lastUpdated: new Date().toISOString()
      };
      
      await setDoc(userDocRef, userData, { merge: true });
      addLog('✅ User document created successfully!', 'success');
      
      // Verify
      const userSnap = await getDoc(userDocRef);
      if (userSnap.exists()) {
        const data = userSnap.data();
        addLog('✅ User document verified!', 'success');
        addLog(`📋 User favorites: ${JSON.stringify(data.favorites)}`, 'info');
      }
      
    } catch (error) {
      addLog(`❌ User document error: ${error.message}`, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const clearLogs = () => {
    setLogs([]);
  };

  return (
    <div style={{ 
      padding: '20px', 
      maxWidth: '800px', 
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2>Simple Firebase Test</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Current User:</h3>
        <p><strong>Email:</strong> {auth.currentUser?.email || 'Not logged in'}</p>
        <p><strong>User ID:</strong> {auth.currentUser?.uid || 'N/A'}</p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={testSimpleWrite}
          disabled={isLoading}
          style={{ 
            padding: '10px 20px',
            backgroundColor: isLoading ? '#ccc' : '#ff7043',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            marginRight: '10px'
          }}
        >
          {isLoading ? 'Testing...' : 'Test Simple Write'}
        </button>
        
        <button 
          onClick={testUserDocument}
          disabled={isLoading || !auth.currentUser}
          style={{ 
            padding: '10px 20px',
            backgroundColor: isLoading || !auth.currentUser ? '#ccc' : '#2196f3',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: isLoading || !auth.currentUser ? 'not-allowed' : 'pointer',
            marginRight: '10px'
          }}
        >
          Test User Document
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
          height: '300px', 
          overflowY: 'auto', 
          border: '1px solid #ccc',
          padding: '10px',
          backgroundColor: '#f5f5f5',
          fontFamily: 'monospace',
          fontSize: '12px'
        }}>
          {logs.length === 0 ? (
            <div style={{ color: '#666', fontStyle: 'italic' }}>
              Click "Test Simple Write" to start testing...
            </div>
          ) : (
            logs.map((log, index) => (
              <div key={index} style={{ 
                marginBottom: '5px',
                color: log.type === 'error' ? 'red' : 
                       log.type === 'success' ? 'green' : 'black'
              }}>
                {log.message}
              </div>
            ))
          )}
        </div>
      </div>

      <div style={{ 
        backgroundColor: '#fff3cd', 
        padding: '15px', 
        borderRadius: '5px',
        border: '1px solid #ffeaa7'
      }}>
        <h3>🔧 Quick Fix Steps:</h3>
        <ol>
          <li><strong>Check Firestore Database:</strong> Make sure it's created in Firebase Console</li>
          <li><strong>Update Security Rules:</strong> Set to allow authenticated users</li>
          <li><strong>Check Network:</strong> Ensure stable internet connection</li>
          <li><strong>Try Simple Test:</strong> Use the "Test Simple Write" button above</li>
        </ol>
      </div>
    </div>
  );
};

export default SimpleFirebaseTest; 