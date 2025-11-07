# How and Where Feature Flags Work

## 🎯 Overview

Feature flags work in **two places**:

1. **Management Dashboard** - Where you CREATE and MANAGE flags (what you see at `http://localhost`)
2. **Your Applications** - Where you USE flags to control features (via API calls)

---

## 📍 Where Feature Flags Work

### 1. **Feature Flag Management Dashboard** 
**Location**: `http://localhost` (the web interface you just logged into)

**What it does**:
- Create new feature flags
- Enable/disable flags
- Set targeting rules (who sees what)
- Monitor flag usage
- View audit logs

**This is the CONTROL CENTER** - you manage flags here, but they don't directly affect your app.

---

### 2. **Your Applications** (Backend/Frontend/Mobile)
**Location**: Your actual application code

**What it does**:
- Checks flag status via API
- Conditionally shows/hides features
- Controls application behavior

**This is where flags actually WORK** - your app queries the API to decide what to show.

---

## 🔧 How Feature Flags Work

### Step-by-Step Flow:

```
1. You create a flag in Dashboard
   ↓
2. Flag is stored in MongoDB
   ↓
3. Your application code calls the API
   ↓
4. API evaluates the flag based on context
   ↓
5. API returns enabled/disabled
   ↓
6. Your app shows/hides the feature
```

---

## 💻 How to Use Feature Flags in Your Code

### Example 1: Backend Node.js/Express

```javascript
// In your Express route
app.get('/checkout', async (req, res) => {
  const userId = req.user.id;
  
  // Check if new checkout is enabled for this user
  const response = await fetch('http://localhost:5000/api/evaluate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${req.token}`
    },
    body: JSON.stringify({
      flagKey: 'new-checkout-flow',
      context: {
        userId: userId,
        environment: process.env.NODE_ENV,
        userRole: req.user.role
      }
    })
  });
  
  const result = await response.json();
  
  if (result.enabled) {
    // Show new checkout flow
    res.render('checkout-new');
  } else {
    // Show old checkout flow
    res.render('checkout-old');
  }
});
```

### Example 2: Frontend React

```javascript
// In your React component
import { useState, useEffect } from 'react';

function CheckoutPage() {
  const [useNewCheckout, setUseNewCheckout] = useState(false);
  
  useEffect(() => {
    const checkFlag = async () => {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          flagKey: 'new-checkout-flow',
          context: {
            userId: getCurrentUserId(),
            environment: 'prod',
            userRole: getUserRole()
          }
        })
      });
      
      const result = await response.json();
      setUseNewCheckout(result.enabled);
    };
    
    checkFlag();
  }, []);
  
  return (
    <div>
      {useNewCheckout ? (
        <NewCheckoutComponent />
      ) : (
        <OldCheckoutComponent />
      )}
    </div>
  );
}
```

### Example 3: Express Middleware (Recommended)

```javascript
// Create a middleware to check flags
async function checkFeatureFlag(flagKey) {
  return async (req, res, next) => {
    try {
      const response = await fetch('http://localhost:5000/api/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': req.headers.authorization
        },
        body: JSON.stringify({
          flagKey: flagKey,
          context: {
            userId: req.user?.id,
            environment: process.env.NODE_ENV,
            userRole: req.user?.role
          }
        })
      });
      
      const result = await response.json();
      
      if (result.enabled) {
        req.featureFlags = req.featureFlags || {};
        req.featureFlags[flagKey] = true;
        next();
      } else {
        res.status(403).json({ error: 'Feature not available' });
      }
    } catch (error) {
      next(error);
    }
  };
}

// Use in routes
app.get('/new-feature', 
  authenticate, 
  checkFeatureFlag('new-feature'),
  (req, res) => {
    res.json({ message: 'New feature is enabled!' });
  }
);
```

---

## 🎨 Real-World Use Cases

### Use Case 1: Gradual Feature Rollout

**Scenario**: You want to show a new feature to 10% of users first

1. **In Dashboard**: Create flag `new-dashboard` with 10% rollout
2. **In Your App**:
```javascript
const result = await evaluateFlag('new-dashboard', {
  userId: currentUser.id,
  environment: 'prod'
});

if (result.enabled) {
  // Show new dashboard to 10% of users
  showNewDashboard();
} else {
  // Show old dashboard to 90% of users
  showOldDashboard();
}
```

### Use Case 2: A/B Testing

**Scenario**: Test two different checkout designs

1. **In Dashboard**: Create multivariate flag with variants
2. **In Your App**:
```javascript
const result = await evaluateFlag('checkout-design', {
  userId: currentUser.id
});

if (result.variant === 'design-a') {
  renderDesignA();
} else if (result.variant === 'design-b') {
  renderDesignB();
}
```

### Use Case 3: Environment-Specific Features

**Scenario**: Enable feature only in development

1. **In Dashboard**: Set targeting to `environment: 'dev'`
2. **In Your App**:
```javascript
const result = await evaluateFlag('debug-mode', {
  environment: process.env.NODE_ENV
});

if (result.enabled) {
  // Show debug tools only in dev
  showDebugPanel();
}
```

### Use Case 4: User Role-Based Features

**Scenario**: Premium feature for premium users only

1. **In Dashboard**: Set targeting to `userPlans: ['premium']`
2. **In Your App**:
```javascript
const result = await evaluateFlag('premium-feature', {
  userId: currentUser.id,
  userPlan: currentUser.plan
});

if (result.enabled) {
  showPremiumFeature();
} else {
  showUpgradePrompt();
}
```

---

## 🔌 API Endpoints for Using Flags

### Single Flag Evaluation
```bash
POST http://localhost:5000/api/evaluate
Content-Type: application/json
Authorization: Bearer YOUR_TOKEN

{
  "flagKey": "new-dashboard",
  "context": {
    "userId": "user-123",
    "environment": "prod",
    "userRole": "premium"
  }
}

Response:
{
  "enabled": true,
  "value": true,
  "reason": "enabled"
}
```

### Batch Evaluation (Multiple Flags)
```bash
POST http://localhost:5000/api/evaluate/batch
Content-Type: application/json
Authorization: Bearer YOUR_TOKEN

{
  "flagKeys": ["flag1", "flag2", "flag3"],
  "context": {
    "userId": "user-123",
    "environment": "prod"
  }
}

Response:
{
  "flag1": { "enabled": true, "value": true },
  "flag2": { "enabled": false, "value": false },
  "flag3": { "enabled": true, "value": "variant-a" }
}
```

---

## 📊 Where Flags Are Stored

1. **MongoDB** - Primary storage (source of truth)
   - All flag definitions
   - Audit logs
   - User data

2. **Redis** - Cache layer (for fast reads)
   - Cached flag evaluations
   - Real-time updates via pub/sub

3. **Your Application** - Runtime evaluation
   - Queries API when needed
   - Can cache results locally

---

## 🚀 Integration Checklist

To use feature flags in your application:

- [ ] Get API token (login to dashboard)
- [ ] Make API calls to `/api/evaluate` endpoint
- [ ] Pass user context (userId, environment, role, etc.)
- [ ] Handle enabled/disabled responses
- [ ] Show/hide features based on flag status
- [ ] Cache results to reduce API calls (optional)

---

## 🎯 Quick Start Integration

### 1. Create a Flag in Dashboard
- Go to `http://localhost`
- Click "+ New Flag"
- Create flag with key: `my-new-feature`

### 2. Use in Your Code
```javascript
// Simple check
const response = await fetch('http://localhost:5000/api/evaluate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_TOKEN'
  },
  body: JSON.stringify({
    flagKey: 'my-new-feature',
    context: { userId: 'user-123' }
  })
});

const { enabled } = await response.json();

if (enabled) {
  // Feature is ON
} else {
  // Feature is OFF
}
```

### 3. Control from Dashboard
- Toggle flag on/off
- Change rollout percentage
- Update targeting rules
- Changes take effect immediately!

---

## 📝 Summary

**Where flags work:**
- ✅ **Dashboard** (`http://localhost`) - Manage flags
- ✅ **Your Apps** (via API) - Use flags to control features

**How they work:**
1. Create flag in dashboard
2. Your app queries API with user context
3. API evaluates based on targeting rules
4. Your app shows/hides features accordingly

**The power**: Change features instantly without deploying code!

