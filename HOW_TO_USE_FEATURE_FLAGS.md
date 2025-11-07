# How to Use Your Feature Flag Dashboard

## 🌐 Access the Dashboard

**URL**: `http://localhost` or `http://127.0.0.1`

After logging in, you'll see the **Feature Flag Dashboard** where you can manage all your feature flags.

---

## 📋 Dashboard Features

### 1. **Main Dashboard** (`/`)
- **View All Flags**: See all your feature flags in a card-based layout
- **Search**: Search flags by name, key, or description
- **Filter**: Filter by status (Active, Draft, Archived)
- **Toggle Flags**: Quickly enable/disable flags with the toggle switch
- **Create New Flag**: Click the "+ New Flag" button

### 2. **Flag Detail/Edit Page** (`/flags/:key`)
- **View Flag Details**: See complete information about a flag
- **Edit Flag**: Modify name, description, targeting rules, tags
- **Activate Flag**: Change status from draft to active
- **Archive Flag**: Archive flags you no longer need
- **Targeting Rules**: Configure:
  - Environment (dev/stage/prod/all)
  - Rollout percentage (0-100%)
  - User roles, regions, plans, segments

### 3. **Audit Log** (`/audit`)
- **View Change History**: See who changed what and when
- **Filter Logs**: Filter by flag key, action, user, date range
- **View Diffs**: See exactly what changed with diff views
- **Track Actions**: Monitor create, update, activate, archive, enable, disable actions

### 4. **Simulate Tab** (`/simulate`)
- **Test Evaluations**: Test how flags evaluate for different contexts
- **Set Context**: Configure:
  - User ID
  - Environment (dev/stage/prod)
  - User role, region, plan
- **Evaluate Multiple Flags**: Test several flags at once
- **See Results**: View enabled/disabled status and values

---

## 🎯 How to Use Feature Flags

### Creating a New Flag

1. Click **"+ New Flag"** button on the dashboard
2. Fill in:
   - **Key**: Unique identifier (e.g., `new-checkout-flow`)
   - **Name**: Display name (e.g., "New Checkout Flow")
   - **Description**: What this flag controls
   - **Type**: Boolean or Multivariate
   - **Targeting Rules**: Who should see this feature
3. Click **"Save Flag"**

### Enabling/Disabling a Flag

**Quick Toggle:**
- On the dashboard, use the toggle switch on any flag card

**Or Edit:**
- Click on a flag card to open detail page
- Use the toggle or edit the `enabled` field

### Setting Up Targeting Rules

1. Open a flag's detail page
2. Scroll to **"Targeting Rules"** section
3. Configure:
   - **Environment**: Which environment (dev/stage/prod/all)
   - **Rollout Percentage**: What % of users should see it (0-100%)
   - **User Roles**: Which roles (admin, user, premium, etc.)
   - **User Regions**: Which regions (us-east, eu-west, etc.)
   - **User Plans**: Which plans (free, premium, enterprise)

### Testing Flag Evaluation

1. Go to **"Simulate"** tab
2. Set your test context:
   - User ID: `user-123`
   - Environment: `prod`
   - User Role: `premium`
   - etc.
3. Select flags to test
4. Click **"Evaluate Flags"**
5. See results showing which flags are enabled for that context

---

## 🔍 Example Use Cases

### Gradual Rollout
1. Create a flag with 0% rollout
2. Gradually increase to 10%, 25%, 50%, 100%
3. Monitor in production
4. If issues, quickly disable (set to 0%)

### A/B Testing
1. Create multivariate flag with variants
2. Set different weights (e.g., 50% variant A, 50% variant B)
3. Track which variant performs better
4. Adjust weights based on results

### Environment-Specific Features
1. Create flag with environment targeting
2. Enable only in `dev` and `stage`
3. Test thoroughly
4. Enable in `prod` when ready

### User Segment Targeting
1. Create flag targeting specific user roles
2. Enable for `beta` users first
3. Expand to `premium` users
4. Finally enable for all users

---

## 📊 Real-Time Updates

The dashboard uses **Server-Sent Events (SSE)** for real-time updates:
- When you change a flag, all connected users see the update instantly
- No need to refresh the page
- Changes propagate immediately across all instances

---

## 🔐 Role-Based Access

- **Admin**: Full access - create, edit, delete, view audit logs
- **Editor**: Can create and edit flags, view audit logs
- **Viewer**: Read-only access - can view flags but not modify

---

## 🚀 Using Flags in Your Application

### Backend API

Evaluate a flag in your Node.js application:

```javascript
// POST /api/evaluate
const response = await fetch('http://localhost:5000/api/evaluate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    flagKey: 'new-checkout-flow',
    context: {
      userId: 'user-123',
      environment: 'prod',
      userRole: 'premium'
    }
  })
});

const result = await response.json();
if (result.enabled) {
  // Show new checkout flow
} else {
  // Show old checkout flow
}
```

### Batch Evaluation

Evaluate multiple flags at once:

```javascript
// POST /api/evaluate/batch
const response = await fetch('http://localhost:5000/api/evaluate/batch', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    flagKeys: ['flag1', 'flag2', 'flag3'],
    context: {
      userId: 'user-123',
      environment: 'prod'
    }
  })
});
```

---

## 📍 Where Everything Is

| Feature | URL | Access |
|---------|-----|--------|
| **Dashboard** | `http://localhost/` | After login |
| **Create Flag** | `http://localhost/flags/new` | Admin/Editor |
| **Flag Detail** | `http://localhost/flags/:key` | All roles |
| **Audit Log** | `http://localhost/audit` | Admin/Editor |
| **Simulate** | `http://localhost/simulate` | All roles |
| **Backend API** | `http://localhost:5000/api` | With auth token |

---

## 🎉 You're All Set!

Your feature flag management system is fully operational. You can now:
- ✅ Create and manage feature flags
- ✅ Control feature rollouts
- ✅ Target specific user segments
- ✅ Test flag evaluations
- ✅ Track all changes in audit logs
- ✅ Use flags in your applications via API

Happy feature flagging! 🚀

