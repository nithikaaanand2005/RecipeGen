import React, { useState } from 'react';
import { useFavs } from '../context/FavoritesContext';
import { auth } from '../firebase';

const FavoritesDebug = () => {
  const { favs, toggle, getUserInfo, checkFirebaseStorage } = useFavs();
  const [logs, setLogs] = useState([]);
  const [testRecipeId, setTestRecipeId] = useState('test-recipe-123');

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { message: `[${timestamp}] ${message}`, type }]);
  };

  const testToggle = async () => {
    addLog(`🔄 Testing toggle for recipe: ${testRecipeId}`, 'info');
    addLog(`📊 Current favorites count: ${favs.length}`, 'info');
    addLog(`📋 Current favorites: ${JSON.stringify(favs)}`, 'info');
    
    await toggle(testRecipeId);
    
    setTimeout(() => {
      addLog(`✅ Toggle completed. New favorites count: ${favs.length}`, 'success');
      addLog(`📋 New favorites: ${JSON.stringify(favs)}`, 'info');
    }, 1000);
  };

  const testFirebaseCheck = async () => {
    addLog('🔥 Testing Firebase storage check...', 'info');
    const result = await checkFirebaseStorage();
    addLog(`🔥 Firebase check result: ${result}`, 'info');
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
      <h2>Favorites Storage Debug</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Current User Info:</h3>
        <p><strong>Email:</strong> {auth.currentUser?.email || 'Not logged in'}</p>
        <p><strong>User ID:</strong> {auth.currentUser?.uid || 'N/A'}</p>
        <p><strong>Favorites Count:</strong> {favs.length}</p>
        <p><strong>Favorites:</strong> {JSON.stringify(favs)}</p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Test Controls:</h3>
        <div style={{ marginBottom: '10px' }}>
          <label>
            Test Recipe ID: 
            <input 
              type="text" 
              value={testRecipeId} 
              onChange={(e) => setTestRecipeId(e.target.value)}
              style={{ marginLeft: '10px', padding: '5px' }}
            />
          </label>
        </div>
        <button 
          onClick={testToggle}
          style={{ 
            marginRight: '10px', 
            padding: '10px 20px',
            backgroundColor: '#ff7043',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Test Toggle Favorite
        </button>
        <button 
          onClick={testFirebaseCheck}
          style={{ 
            marginRight: '10px', 
            padding: '10px 20px',
            backgroundColor: '#2196f3',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Check Firebase Storage
        </button>
        <button 
          onClick={clearLogs}
          style={{ 
            padding: '10px 20px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Clear Logs
        </button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Debug Logs:</h3>
        <div style={{ 
          height: '300px', 
          overflowY: 'auto', 
          border: '1px solid #ccc',
          padding: '10px',
          backgroundColor: '#f5f5f5',
          fontFamily: 'monospace',
          fontSize: '12px'
        }}>
          {logs.map((log, index) => (
            <div key={index} style={{ 
              marginBottom: '5px',
              color: log.type === 'error' ? 'red' : 
                     log.type === 'success' ? 'green' : 'black'
            }}>
              {log.message}
            </div>
          ))}
        </div>
      </div>

      <div style={{ 
        backgroundColor: '#e8f5e8', 
        padding: '15px', 
        borderRadius: '5px',
        border: '1px solid #4caf50'
      }}>
        <h3>How to Check Firebase Console:</h3>
        <ol>
          <li>Go to <a href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer">Firebase Console</a></li>
          <li>Select your project: <strong>recipie-radar-16cf9</strong></li>
          <li>Click on <strong>"Firestore Database"</strong> in the left sidebar</li>
          <li>Look for the <strong>"users"</strong> collection</li>
          <li>Find your email address as a document ID</li>
          <li>Check the <strong>"favorites"</strong> field in the document</li>
        </ol>
      </div>
    </div>
  );
};

export default FavoritesDebug; 