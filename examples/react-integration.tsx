/**
 * Example: React integration for feature flags
 */

import React, { useState, useEffect } from 'react';

// Hook to check a feature flag
function useFeatureFlag(flagKey: string, context: any) {
  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const checkFlag = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/evaluate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            flagKey,
            context
          })
        });
        
        const result = await response.json();
        setEnabled(result.enabled);
      } catch (error) {
        console.error('Error checking feature flag:', error);
        setEnabled(false);
      } finally {
        setLoading(false);
      }
    };
    
    checkFlag();
  }, [flagKey, JSON.stringify(context)]);
  
  return { enabled, loading };
}

// Example component using feature flag
function CheckoutPage() {
  const userId = 'user-123'; // Get from auth context
  const { enabled: newCheckoutEnabled } = useFeatureFlag('new-checkout-flow', {
    userId,
    environment: 'prod',
    userRole: 'premium'
  });
  
  return (
    <div>
      {newCheckoutEnabled ? (
        <NewCheckoutComponent />
      ) : (
        <OldCheckoutComponent />
      )}
    </div>
  );
}

// Example: Conditional rendering
function Dashboard() {
  const { enabled: darkModeEnabled } = useFeatureFlag('dark-mode', {
    userId: getCurrentUserId()
  });
  
  return (
    <div className={darkModeEnabled ? 'dark-theme' : 'light-theme'}>
      <h1>Dashboard</h1>
      {/* Rest of dashboard */}
    </div>
  );
}

// Example: Multiple flags
function App() {
  const userId = getCurrentUserId();
  const context = { userId, environment: 'prod' };
  
  const { enabled: newDashboard } = useFeatureFlag('new-dashboard', context);
  const { enabled: chatFeature } = useFeatureFlag('chat-feature', context);
  
  return (
    <div>
      {newDashboard ? <NewDashboard /> : <OldDashboard />}
      
      {chatFeature && <ChatWidget />}
    </div>
  );
}

// Helper functions (implement based on your auth system)
function getCurrentUserId(): string {
  // Get from auth context or localStorage
  return localStorage.getItem('userId') || 'anonymous';
}

// Placeholder components
function NewCheckoutComponent() {
  return <div>New Checkout Flow</div>;
}

function OldCheckoutComponent() {
  return <div>Old Checkout Flow</div>;
}

function NewDashboard() {
  return <div>New Dashboard</div>;
}

function OldDashboard() {
  return <div>Old Dashboard</div>;
}

function ChatWidget() {
  return <div>Chat Widget</div>;
}

export { useFeatureFlag, CheckoutPage, Dashboard, App };

