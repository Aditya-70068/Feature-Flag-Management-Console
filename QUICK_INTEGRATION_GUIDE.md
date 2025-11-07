# Quick Integration Guide

## 🎯 Where Feature Flags Work

### 1. **Management Dashboard** 
📍 **URL**: `http://localhost`

**What you do here:**
- Create flags
- Enable/disable flags  
- Set targeting rules
- View audit logs

**This is your CONTROL PANEL** - manage flags here.

---

### 2. **Your Applications**
📍 **Location**: Your code (Node.js, React, Python, etc.)

**What you do here:**
- Call the API to check flag status
- Show/hide features based on flag value
- Control application behavior

**This is where flags actually WORK** - your app uses flags here.

---

## 🚀 Quick Integration (3 Steps)

### Step 1: Get an API Token

```javascript
// Login to get token
const loginResponse = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'admin@example.com',
    password: 'admin123'
  })
});

const { token } = await loginResponse.json();
// Save token for future requests
```

### Step 2: Check a Flag

```javascript
// Check if feature is enabled
const response = await fetch('http://localhost:5000/api/evaluate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    flagKey: 'new-dashboard',
    context: {
      userId: 'user-123',
      environment: 'prod',
      userRole: 'premium'
    }
  })
});

const result = await response.json();
// result.enabled = true/false
```

### Step 3: Use the Result

```javascript
if (result.enabled) {
  // Show new feature
  showNewDashboard();
} else {
  // Show old feature
  showOldDashboard();
}
```

---

## 📍 Where to Use Flags

### In Your Backend (Node.js/Express)

```javascript
// routes/checkout.js
app.get('/checkout', async (req, res) => {
  const flagResult = await checkFlag('new-checkout', {
    userId: req.user.id,
    environment: 'prod'
  });
  
  if (flagResult.enabled) {
    res.render('checkout-new');
  } else {
    res.render('checkout-old');
  }
});
```

### In Your Frontend (React)

```javascript
// components/Dashboard.jsx
function Dashboard() {
  const [newDashboard, setNewDashboard] = useState(false);
  
  useEffect(() => {
    checkFlag('new-dashboard', { userId: currentUser.id })
      .then(result => setNewDashboard(result.enabled));
  }, []);
  
  return newDashboard ? <NewDashboard /> : <OldDashboard />;
}
```

### In Your Mobile App

```javascript
// Check flag before showing feature
const flagEnabled = await checkFlag('mobile-feature', {
  userId: user.id,
  environment: 'prod'
});

if (flagEnabled) {
  navigation.navigate('NewFeature');
}
```

---

## 🎨 Real Examples

### Example 1: Show/Hide Button

```javascript
// Check flag
const showButton = await checkFlag('show-new-button', {
  userId: user.id
});

// Render conditionally
{showButton && <NewButton />}
```

### Example 2: A/B Test

```javascript
// Check variant
const result = await checkFlag('checkout-design', {
  userId: user.id
});

// Show different design
if (result.variant === 'design-a') {
  renderDesignA();
} else {
  renderDesignB();
}
```

### Example 3: Gradual Rollout

```javascript
// Flag set to 25% rollout in dashboard
const enabled = await checkFlag('new-feature', {
  userId: user.id
});

// 25% of users will see this
if (enabled) {
  showNewFeature();
}
```

---

## 🔗 API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/evaluate` | POST | Check single flag |
| `/api/evaluate/batch` | POST | Check multiple flags |
| `/api/flags` | GET | List all flags |
| `/api/flags/:key` | GET | Get single flag |

---

## 📚 See Examples

Check the `examples/` folder for:
- `integration-example.js` - Node.js/Express examples
- `react-integration.tsx` - React hook examples

---

## ✅ Summary

**Where flags work:**
1. **Dashboard** (`http://localhost`) - Create & manage flags
2. **Your Apps** - Use flags via API calls

**How to use:**
1. Call `/api/evaluate` with flag key and context
2. Get back `{ enabled: true/false }`
3. Show/hide features based on result

**That's it!** Your features are now controlled by flags. 🎉

