# Troubleshooting Signup & Admin Dashboard Issues

## Issue 1: Signup Failed

### Root Cause
The frontend was trying to connect to backend services via `http://localhost:8081`, but the services are running on **HTTPS** with self-signed certificates. The browser blocks the connection with a certificate error.

### Solution

#### Step 1: Accept Self-Signed Certificates
Before you can use the app, you need to accept the self-signed certificates in your browser.

1. **Open these URLs in your browser** (they will show certificate warnings):
   - https://localhost:8081 (Auth Service)
   - https://localhost:8082 (Workout Service)
   - https://localhost:8083 (Diet Service)

2. **For each URL:**
   - You'll see a security warning
   - Click "Advanced" or "Details"
   - Click "Proceed to localhost:8081" (or accept the certificate)
   - You should see a Spring Boot welcome page or error (that's fine!)

3. **Now the browser remembers the certificates**

#### Step 2: Clear Browser Cache & Refresh App
1. Go to http://localhost:5174
2. Press **Ctrl+Shift+Delete** to open DevTools
3. Click **Application** → **Storage** → **Clear Site Data**
4. Clear localStorage:
   ```javascript
   // Open browser console (F12) and run:
   localStorage.clear();
   sessionStorage.clear();
   ```
5. **Refresh the page** (Ctrl+R)

#### Step 3: Try Signup Again
1. Click "Get Started" on homepage
2. Fill in the form:
   - Username: `testuser123`
   - Email: `testuser@example.com`
   - Password: `Password123`
3. Click "Sign Up"

**If it still fails**, check the browser console:
- Press **F12** to open Developer Tools
- Click **Console** tab
- Look for red error messages
- Share the error message

---

## Issue 2: Can't See Admin Page / Admin Link Not Showing

### Root Cause 1: User is Not an Admin
The admin link only shows for users with the `ADMIN` role in the database.

### Solution 1: Make Yourself Admin

**Step 1: Open MySQL Client**
```bash
mysql -u root -p
# Enter your MySQL password when prompted
```

**Step 2: Switch to Auth Database**
```sql
USE kaizen_auth;
```

**Step 3: Check Your User Exists**
```sql
SELECT id, username, email, role FROM users WHERE username = 'testuser123';
```

You should see something like:
```
| 1 | testuser123 | testuser@example.com | USER |
```

**Step 4: Update Role to ADMIN**
```sql
UPDATE users SET role = 'ADMIN' WHERE username = 'testuser123';
```

**Step 5: Verify the Change**
```sql
SELECT id, username, email, role FROM users WHERE username = 'testuser123';
```

Now you should see:
```
| 1 | testuser123 | testuser@example.com | ADMIN |
```

**Step 6: Logout and Login Again**
1. Go to http://localhost:5174
2. Click "Logout" button
3. Login again with your credentials
4. Now you should see **🔐 Admin** in the header!

---

### Root Cause 2: Token Not Recognized
Sometimes the JWT token doesn't include the admin role even though the database is updated.

### Solution 2: Clear Token and Re-Login

**Step 1: Clear All Local Storage**
```javascript
// Open browser console (F12) and run:
localStorage.clear();
sessionStorage.clear();
document.cookie = '';
```

**Step 2: Refresh Page**
Press **Ctrl+R** to refresh

**Step 3: Login Again**
- Click "Login"
- Enter your admin credentials
- Click "Sign In"

**Step 4: Check Admin Link**
The **🔐 Admin** link should now appear in the header!

---

### Root Cause 3: AdminRoute Component Issue
The AdminRoute component checks for ADMIN role in the JWT token. If it's not decoded correctly, the redirect happens.

### Solution 3: Check Browser Console

**Step 1: Open Developer Tools**
Press **F12**

**Step 2: Go to Console Tab**
Click on "Console"

**Step 3: Run These Commands**
```javascript
// Check if token exists
console.log('Token:', localStorage.getItem('token'));

// Decode the token to see what's inside
const token = localStorage.getItem('token');
if (token) {
  const parts = token.split('.');
  const payload = JSON.parse(atob(parts[1]));
  console.log('Token Payload:', payload);
}
```

**Step 4: Verify the Output**
You should see `"authorities": ["ROLE_ADMIN"]` or similar in the payload.

If you don't see it, the backend didn't include the admin role when creating the JWT token.

---

## Step-by-Step Complete Fix

### If Nothing Works, Follow This:

**1. Accept Certificates (One-time)**
```
Go to:
- https://localhost:8081 → Accept certificate
- https://localhost:8082 → Accept certificate  
- https://localhost:8083 → Accept certificate
```

**2. Clear Everything in Browser**
```javascript
// Open F12 → Console and run:
localStorage.clear();
sessionStorage.clear();
document.cookie = '';
```

**3. Make User Admin in Database**
```bash
mysql -u root -p
USE kaizen_auth;
UPDATE users SET role = 'ADMIN' WHERE username = 'YOUR_USERNAME';
SELECT * FROM users WHERE username = 'YOUR_USERNAME';  # Verify
EXIT;
```

**4. Refresh Frontend**
- Go to http://localhost:5174
- Press **Ctrl+R** (hard refresh)
- Logout if logged in

**5. Login Again**
- Click Login
- Enter credentials
- Check if **🔐 Admin** link appears

**6. Click Admin Link**
- If it appears, click it
- You should see the admin dashboard with 4 tabs

---

## Verification Checklist

### Is Signup Working?
- [ ] No certificate errors in console
- [ ] User created in database: `SELECT COUNT(*) FROM users;`
- [ ] Can login with new credentials
- [ ] Token appears in localStorage

### Is Admin Page Accessible?
- [ ] User has `role = 'ADMIN'` in database
- [ ] 🔐 Admin link shows in header after login
- [ ] Can click admin link without redirect
- [ ] Admin dashboard loads with 4 tabs
- [ ] Can see users table
- [ ] Can see statistics

### Do Admin Features Work?
- [ ] Overview tab shows statistics
- [ ] Users tab shows user list
- [ ] Login History shows audit trail
- [ ] Failed Logins shows failed attempts
- [ ] Actions work (deactivate, promote, delete)

---

## Common Error Messages & Fixes

### "Error: Invalid username or password"
**Problem:** User doesn't exist or password is wrong
**Fix:** Create new account or verify credentials

### "Error: Username is already taken"
**Problem:** That username already exists
**Fix:** Use different username or login if existing user

### "Error: Email is already in use"
**Problem:** That email already exists
**Fix:** Use different email or login if existing user

### "401 Unauthorized" (Admin endpoints)
**Problem:** No valid JWT token
**Fix:** Login first

### "403 Forbidden" (Admin endpoints)
**Problem:** User doesn't have ADMIN role
**Fix:** Run UPDATE query to make user admin

### "Certificate error / CORS error"
**Problem:** Haven't accepted self-signed certificate
**Fix:** Visit https://localhost:8081, https://localhost:8082, https://localhost:8083 and accept

### "Network error / Failed to fetch"
**Problem:** Backend service not running
**Fix:** Check if auth-service, workout-service, diet-service terminals show "Started in X seconds"

---

## API Testing (Alternative to UI)

If you want to test without the UI:

### Test Signup with Curl
```bash
curl -X POST https://localhost:8081/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"testadmin","email":"admin@test.com","password":"Admin123"}' \
  -k
```

### Test Login with Curl
```bash
curl -X POST https://localhost:8081/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testadmin","password":"Admin123"}' \
  -k
```

Response will include JWT token like:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "id": 1,
  "username": "testadmin",
  "email": "admin@test.com"
}
```

### Test Admin Endpoint with Token
```bash
curl -X GET https://localhost:8081/auth/admin/statistics \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -k
```

---

## Database Verification Commands

### Check All Users
```sql
USE kaizen_auth;
SELECT id, username, email, role, is_active, created_at, last_login FROM users;
```

### Check Login Audit
```sql
USE kaizen_auth;
SELECT username, ip_address, status, login_time FROM login_audit ORDER BY login_time DESC LIMIT 10;
```

### Count Failed Logins
```sql
USE kaizen_auth;
SELECT username, COUNT(*) as failed_count FROM login_audit WHERE status='FAILED' GROUP BY username;
```

### Fix Missing Columns (if needed)
```sql
USE kaizen_auth;
ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at DATETIME DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_login DATETIME NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS login_count INT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(50) DEFAULT 'USER';
```

---

## Service Status Check

### Check if Services are Running
```bash
# Check Auth Service (8081)
netstat -an | findstr 8081

# Check Workout Service (8082)
netstat -an | findstr 8082

# Check Diet Service (8083)
netstat -an | findstr 8083

# Check MySQL (3306)
netstat -an | findstr 3306

# Check Redis (6379)
netstat -an | findstr 6379
```

### Restart Services if Needed
```bash
# Kill running services (if they hang)
taskkill /F /IM java.exe

# Then start them again:
# In separate terminals:
cd backend/auth-service; java -jar target/auth-service-0.0.1-SNAPSHOT.jar
cd backend/workout-service; java -jar target/workout-service-0.0.1-SNAPSHOT.jar
cd backend/diet-service; java -jar target/diet-service-0.0.1-SNAPSHOT.jar
cd .; npm run dev
```

---

## Browser Console Debugging

### Enable Detailed Logging
Open browser console (F12) and run:

```javascript
// Check all tokens
console.log('Token in storage:', localStorage.getItem('token'));
console.log('Username in storage:', localStorage.getItem('username'));

// Decode token if present
const token = localStorage.getItem('token');
if (token) {
  try {
    const parts = token.split('.');
    const header = JSON.parse(atob(parts[0]));
    const payload = JSON.parse(atob(parts[1]));
    console.log('JWT Header:', header);
    console.log('JWT Payload:', payload);
  } catch(e) {
    console.error('Error decoding token:', e);
  }
}

// Check network requests
// Look in Network tab for failed requests
```

---

## Contact Support

If you've tried all the above and it still doesn't work:

1. **Check the backend logs** - Terminal where services are running
2. **Check browser console** - F12 → Console tab
3. **Share the error message**
4. **Verify MySQL has data**: `SELECT COUNT(*) FROM users;`
5. **Verify services are running** on ports 8081, 8082, 8083

---

**Last Updated:** November 19, 2025
**Status:** All services running, certificates need browser acceptance
