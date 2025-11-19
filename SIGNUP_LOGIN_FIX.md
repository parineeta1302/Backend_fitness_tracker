# 🚨 SIGNUP & LOGIN FAILING - ROOT CAUSE & FIX

## Issue Diagnosis

### What's Happening:
1. ✅ Backend services ARE running (all 3 on ports 8081, 8082, 8083)
2. ✅ MySQL database IS running  
3. ❌ Frontend cannot connect to backend due to HTTPS certificate issue
4. ❌ Signup/Login requests are being blocked by browser

### Why It's Failing:
- Backend uses **HTTPS with self-signed certificates**
- Browser doesn't trust self-signed certificates by default
- Requests get blocked with CORS/SSL errors
- Database never receives the signup/login data
- No error shown to user (silent failure)

---

## Step-by-Step Fix (15 minutes)

### STEP 1: Accept Backend Certificates (5 minutes)

This is the CRITICAL step. You MUST accept the certificates first.

#### For Chrome/Edge/Brave:
1. Open new tab
2. Type: `https://localhost:8081`
3. You'll see: "Your connection is not private" or certificate warning
4. Click "Advanced" button
5. Click "Proceed to localhost (unsafe)" button
6. Wait 5 seconds for page to load (you'll see Spring Boot page)
7. **Certificate is now accepted!**

8. **Repeat for second service:**
   - Type: `https://localhost:8082`
   - Click Advanced → Proceed
   - Wait for page

9. **Repeat for third service:**
   - Type: `https://localhost:8083`
   - Click Advanced → Proceed
   - Wait for page

✅ **All 3 certificates now trusted by browser**

#### For Firefox:
1. Open new tab
2. Type: `https://localhost:8081`
3. Click "Advanced" button
4. Click "Accept the Risk and Continue"
5. Wait for page to load

Repeat for 8082 and 8083.

---

### STEP 2: Clear All Browser Storage (3 minutes)

1. Go to: `http://localhost:5174` (the React app)
2. Press **F12** (Developer Tools open)
3. Click **"Application"** tab
4. Click **"Storage"** in left sidebar
5. Click **"Clear Site Data"** button (red button)
6. **OR** manually clear each:
   - Click LocalStorage → http://localhost:5174 → right-click "Clear All"
   - Click SessionStorage → http://localhost:5174 → right-click "Clear All"
   - Click Cookies → http://localhost:5174 → right-click "Clear All"

7. Close DevTools (press F12 again)
8. **Hard refresh:** Press **Ctrl+Shift+R** (not just Ctrl+R)

✅ **Cache completely cleared**

---

### STEP 3: Test Signup (3 minutes)

1. Go to: `http://localhost:5174/signup`
2. Fill in the form:
   ```
   Username:  testuser_001
   Email:     testuser001@test.com
   Password:  Test@12345
   ```
3. Click **"Sign Up"** button
4. Wait 2-3 seconds
5. You should see: **"Account created successfully! Redirecting to login..."**

✅ **Signup should work now**

---

### STEP 4: Test Login (2 minutes)

1. You'll automatically go to login page (or go to: `http://localhost:5174/login`)
2. Enter:
   ```
   Username:  testuser_001
   Password:  Test@12345
   ```
3. Click **"Sign In"** button
4. Wait 2-3 seconds
5. You should be redirected to dashboard

✅ **Login should work now**

---

### STEP 5: Test Admin Access (2 minutes)

1. In dashboard, click **Logout**
2. Open MySQL:
   ```bash
   mysql -u root -p
   ```
3. Run these commands:
   ```sql
   USE kaizen_auth;
   UPDATE users SET role = 'ADMIN' WHERE username = 'testuser_001';
   SELECT id, username, role FROM users WHERE username = 'testuser_001';
   EXIT;
   ```

4. Go back to `http://localhost:5174`
5. Click **Login**
6. Login with `testuser_001 / Test@12345`
7. You should see **🔐 Admin** link in header!
8. Click it to access admin dashboard

✅ **Everything working!**

---

## If It STILL Doesn't Work

### Check 1: Browser Console Errors

1. Press **F12** (Developer Tools)
2. Click **"Console"** tab
3. Look for red error messages
4. Screenshot the errors
5. Common errors:

   **Error: "Failed to fetch"**
   - Solution: You didn't accept the certificate. Go back to Step 1

   **Error: "401 Unauthorized"**
   - Solution: Credentials wrong or user not found
   
   **Error: "403 Forbidden"**
   - Solution: User doesn't have admin role
   
   **Error: "CORS error"**
   - Solution: Certificate not accepted. Go to Step 1

### Check 2: Network Tab

1. Open DevTools (F12)
2. Click **"Network"** tab
3. Try signup
4. Look at requests - should see `https://localhost:8081/auth/signup`
5. Click on it to see details
6. Check "Response" tab for error message from backend

### Check 3: Backend Logs

1. Look at terminal where auth-service is running
2. Should show recent requests
3. If nothing appears, requests never reached backend (certificate issue)

### Check 4: MySQL Status

```bash
# Check if MySQL is running
mysql -u root -p

# Check if databases exist
SHOW DATABASES;

# Check if tables exist
USE kaizen_auth;
SHOW TABLES;
SELECT COUNT(*) FROM users;
EXIT;
```

### Check 5: Services Running

```bash
# Check if services are on correct ports
netstat -an | findstr 8081
netstat -an | findstr 8082
netstat -an | findstr 8083

# You should see output like:
# TCP    127.0.0.1:8081    LISTENING
```

---

## Nuclear Option: Restart Everything

If nothing works, restart all services:

```bash
# 1. Kill all Java processes
taskkill /F /IM java.exe

# 2. Wait 5 seconds
# (Or close and reopen PowerShell windows)

# 3. Start auth-service (in one PowerShell):
cd C:\Users\Aavishka\OneDrive\Desktop\miu\backend\auth-service
java -jar target\auth-service-0.0.1-SNAPSHOT.jar

# 4. Start workout-service (in another PowerShell):
cd C:\Users\Aavishka\OneDrive\Desktop\miu\backend\workout-service
java -jar target\workout-service-0.0.1-SNAPSHOT.jar

# 5. Start diet-service (in another PowerShell):
cd C:\Users\Aavishka\OneDrive\Desktop\miu\backend\diet-service
java -jar target\diet-service-0.0.1-SNAPSHOT.jar

# 6. Start frontend (in another PowerShell):
cd C:\Users\Aavishka\OneDrive\Desktop\miu
npm run dev

# 7. Then follow the 5 steps above again
```

---

## Verification Checklist

After following all steps, verify:

- [ ] Can visit https://localhost:8081 without certificate warning
- [ ] Can visit https://localhost:8082 without certificate warning
- [ ] Can visit https://localhost:8083 without certificate warning
- [ ] Frontend loads at http://localhost:5174 without errors
- [ ] Can signup (see "Account created successfully" message)
- [ ] New user appears in MySQL: `SELECT * FROM users;`
- [ ] Can login with new credentials
- [ ] Dashboard loads after login
- [ ] Logout works
- [ ] Can make user admin via SQL
- [ ] 🔐 Admin link shows after re-login
- [ ] Admin dashboard loads with 4 tabs

---

## Quick Reference Commands

### Test Signup with Curl (bypass browser):
```bash
curl -k -X POST https://localhost:8081/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser123","email":"test@test.com","password":"Test@12345"}'
```

### Check Users in Database:
```bash
mysql -u root -p
USE kaizen_auth;
SELECT id, username, email, role, created_at FROM users;
```

### Make User Admin:
```bash
mysql -u root -p
USE kaizen_auth;
UPDATE users SET role = 'ADMIN' WHERE username = 'YOUR_USERNAME';
SELECT * FROM users WHERE username = 'YOUR_USERNAME';
```

### View Login Audit:
```bash
mysql -u root -p
USE kaizen_auth;
SELECT username, ip_address, status, login_time FROM login_audit ORDER BY login_time DESC LIMIT 10;
```

---

## Why Signup/Login Fails (Technical Details)

### The Problem:
1. Browser makes request to `https://localhost:8081/auth/signup`
2. TLS handshake starts
3. Backend sends self-signed certificate
4. Browser sees certificate not trusted
5. Browser **BLOCKS the entire request** before it reaches backend
6. Frontend never gets response
7. "Failed to fetch" error appears
8. User thinks backend is broken (but it's not!)

### The Solution:
When you visit `https://localhost:8081` in browser and click "Proceed", you're telling the browser:
> "I trust this self-signed certificate, allow requests to this server"

Once browser accepts it, ALL requests to that server will work:
- `https://localhost:8081/auth/signup` ✅
- `https://localhost:8081/auth/login` ✅
- `https://localhost:8081/auth/admin/*` ✅
- etc.

---

## Why This Happens

### Development vs Production:
- **Development:** We use self-signed certificates for free HTTPS testing
- **Production:** Would use real certificates from Certificate Authority (CA)
- **Browser:** By default doesn't trust self-signed certs (for security)
- **Our Fix:** Manually accept the cert (one-time, dev only)

---

## Don't Skip This Step!

The MOST COMMON mistake is skipping the certificate acceptance step. Many people think "Oh, I'll just ignore that" and then wonder why signup fails!

**You MUST visit and accept the cert on these 3 URLs:**
- https://localhost:8081 → Advanced → Proceed
- https://localhost:8082 → Advanced → Proceed
- https://localhost:8083 → Advanced → Proceed

Without this, nothing will work.

---

## Expected Behavior After Fix

### Signup:
1. Fill form
2. Click "Sign Up"
3. See: "Account created successfully! Redirecting to login..."
4. Auto-redirect to login page after 2 seconds

### Login:
1. Enter username/password
2. Click "Sign In"
3. See loading indicator
4. Redirect to dashboard
5. See username and "Logout" button

### Admin:
1. User is admin (role='ADMIN' in DB)
2. See 🔐 Admin link in header
3. Click link
4. Admin dashboard loads with 4 tabs
5. See users, statistics, login history, failed logins

---

**Follow these steps exactly and it will work! 🚀**

*Last Updated: November 19, 2025*
