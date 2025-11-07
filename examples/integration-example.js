/**
 * Example: How to integrate feature flags into your application
 * 
 * This shows how to use the feature flag API in a Node.js/Express application
 */

// Example 1: Simple flag check
async function checkFeatureFlag(flagKey, context) {
  const response = await fetch('http://localhost:5000/api/evaluate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.API_TOKEN}`
    },
    body: JSON.stringify({
      flagKey: flagKey,
      context: context
    })
  });
  
  const result = await response.json();
  return result.enabled;
}

// Example 2: Express route with feature flag
const express = require('express');
const app = express();

app.get('/new-feature', async (req, res) => {
  const userId = req.user?.id || 'anonymous';
  
  const flagResult = await checkFeatureFlag('new-feature', {
    userId: userId,
    environment: process.env.NODE_ENV,
    userRole: req.user?.role
  });
  
  if (flagResult) {
    res.json({ message: 'New feature is enabled!' });
  } else {
    res.status(403).json({ error: 'Feature not available' });
  }
});

// Example 3: React component
/*
import { useState, useEffect } from 'react';

function MyComponent() {
  const [featureEnabled, setFeatureEnabled] = useState(false);
  
  useEffect(() => {
    async function checkFlag() {
      const response = await fetch('http://localhost:5000/api/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          flagKey: 'new-feature',
          context: {
            userId: getCurrentUserId(),
            environment: 'prod'
          }
        })
      });
      
      const result = await response.json();
      setFeatureEnabled(result.enabled);
    }
    
    checkFlag();
  }, []);
  
  return (
    <div>
      {featureEnabled ? (
        <NewFeatureComponent />
      ) : (
        <OldFeatureComponent />
      )}
    </div>
  );
}
*/

// Example 4: Batch evaluation (check multiple flags at once)
async function checkMultipleFlags(flagKeys, context) {
  const response = await fetch('http://localhost:5000/api/evaluate/batch', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.API_TOKEN}`
    },
    body: JSON.stringify({
      flagKeys: flagKeys,
      context: context
    })
  });
  
  const results = await response.json();
  return results;
}

// Usage
async function example() {
  const flags = await checkMultipleFlags(
    ['new-dashboard', 'dark-mode', 'chat-feature'],
    {
      userId: 'user-123',
      environment: 'prod',
      userRole: 'premium'
    }
  );
  
  console.log('New Dashboard:', flags['new-dashboard'].enabled);
  console.log('Dark Mode:', flags['dark-mode'].enabled);
  console.log('Chat Feature:', flags['chat-feature'].enabled);
}

module.exports = { checkFeatureFlag, checkMultipleFlags };

