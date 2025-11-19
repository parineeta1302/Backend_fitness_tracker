# Admin Dashboard Setup & Testing Guide

## Overview
The Admin Dashboard has been fully implemented with role-based access control. Only users with the `ADMIN` role can access the admin panel at `/admin`.

## ✅ Implementation Complete

### Backend Changes (auth-service)
- ✅ **User.java** - Enhanced with tracking fields (createdAt, lastLogin, isActive, loginCount, role)
- ✅ **LoginAudit.java** - New entity for audit trail tracking
- ✅ **LoginAuditRepository.java** - Custom queries for login history
- ✅ **AdminUserResponse.java** - DTO for admin viewing
- ✅ **AdminController.java** - 10 RESTful endpoints with @PreAuthorize checks
- ✅ **AuthController.java** - Modified to track login attempts (IP, timestamp, status)

### Frontend Changes (React)
- ✅ **AdminDashboard.jsx** - Main dashboard component (4 tabs)
- ✅ **AdminRoute.jsx** - Route guard for role-based access
- ✅ **Header.jsx** - Updated with admin link (visible only to admins)
- ✅ **App.jsx** - Admin route configured at `/admin`
- ✅ **admin.css** - Professional styling with gradients and responsive design

## 🚀 How to Set Up Admin Access

### Step 1: Create Database (MySQL)
The database schema needs to be updated with new columns and tables. Run these SQL commands:

```sql
-- Add new columns to users table in kaizen_auth database
USE kaizen_auth;

ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_login TIMESTAMP NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS login_count INT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(50) DEFAULT 'USER';

-- Create login_audit table
CREATE TABLE IF NOT EXISTS login_audit (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL,
  login_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ip_address VARCHAR(45),
  status VARCHAR(20) NOT NULL,
  reason VARCHAR(255),
  user_agent TEXT,
  INDEX idx_username (username),
  INDEX idx_login_time (login_time)
);

-- Set first user as admin (replace 'your_username' with actual username)
UPDATE users SET role = 'ADMIN' WHERE username = 'your_username';
```

### Step 2: Start Backend Services
```bash
# Build and run auth-service with new schema
cd backend/auth-service
mvn clean package
java -jar target/auth-service-0.0.1-SNAPSHOT.jar
```

### Step 3: Start Frontend
```bash
npm install          # Ensure jwt-decode is installed
npm run dev          # Start Vite dev server
```

### Step 4: Login as Admin
1. Open browser: `http://localhost:5174`
2. Login with your admin user credentials
3. If successful, you'll see **🔐 Admin** link in the header (desktop) or in mobile menu

### Step 5: Access Admin Dashboard
- Click **🔐 Admin** link in the header
- Or navigate directly to: `https://localhost:8081/auth/admin/` (backend)
- Frontend: `http://localhost:5174/admin`

## 📊 Admin Dashboard Features

### Tab 1: Overview
Displays system statistics:
- **Total Users** - Count of all users
- **Active Users** - Users with isActive = true
- **Inactive Users** - Users with isActive = false
- **Logins (Last 24h)** - Recent login attempts
- **Successful Logins** - Successful attempts in last 24h
- **Failed Logins** - Failed attempts in last 24h
- **Avg Logins/User** - Average login count across users

### Tab 2: Users
Table with all users:
- **Columns:** ID, Username, Email, Role, Created, Last Login, Logins, Status, Actions
- **Actions:**
  - 🔒 **Deactivate** - Disable user account
  - 🔓 **Activate** - Enable user account
  - 🎖️ **Make Admin** - Promote to admin role
  - 👤 **Remove Admin** - Demote to user role
  - 🗑️ **Delete** - Permanently delete user

### Tab 3: Login History
Paginated table of all login attempts:
- **Columns:** Username, IP Address, Status (SUCCESS/FAILED), Timestamp, User-Agent
- Shows last 50 attempts by default
- Sorted reverse-chronologically

### Tab 4: Failed Logins
Filtered table showing only failed login attempts:
- Same columns as Login History
- Helps identify suspicious activity
- Shows reason for failure if available

## 🔐 Admin API Endpoints

All endpoints require `Authorization: Bearer <JWT_TOKEN>` header and `@PreAuthorize("hasRole('ADMIN')")`.

### User Management
```
GET    /auth/admin/users                 - List all users
GET    /auth/admin/users/{userId}        - Get single user
PUT    /auth/admin/users/{userId}/status - Toggle active/inactive
PUT    /auth/admin/users/{userId}/make-admin    - Promote to admin
PUT    /auth/admin/users/{userId}/remove-admin  - Demote from admin
DELETE /auth/admin/users/{userId}        - Delete user
```

### Login Tracking
```
GET    /auth/admin/login-history                     - All login attempts (pageable)
GET    /auth/admin/login-history/{username}          - User-specific history
GET    /auth/admin/failed-logins                     - Failed attempts only
GET    /auth/admin/statistics                        - System statistics
```

### Response Examples

**GET /auth/admin/statistics**
```json
{
  "totalUsers": 15,
  "activeUsers": 12,
  "inactiveUsers": 3,
  "lastDayLogins": 48,
  "successfulLogins": 45,
  "failedLogins": 3,
  "averageLoginCount": 3.2
}
```

**GET /auth/admin/users**
```json
[
  {
    "id": 1,
    "username": "admin_user",
    "email": "admin@kaizen.com",
    "createdAt": "2025-01-15T10:30:00",
    "lastLogin": "2025-01-19T14:22:15",
    "isActive": true,
    "loginCount": 12,
    "role": "ADMIN"
  },
  {
    "id": 2,
    "username": "regular_user",
    "email": "user@kaizen.com",
    "createdAt": "2025-01-16T09:15:00",
    "lastLogin": "2025-01-19T11:45:30",
    "isActive": true,
    "loginCount": 5,
    "role": "USER"
  }
]
```

## 🧪 Testing Checklist

### Access Control
- [ ] Non-admin user cannot access `/admin` (redirects to `/dashboard`)
- [ ] No admin link visible in header for non-admin users
- [ ] Admin user sees 🔐 Admin link in header
- [ ] Admin can successfully access `/admin` page

### Dashboard Functionality
- [ ] Overview tab loads and displays stats
- [ ] Users tab loads table with all users
- [ ] Login History tab displays audit trail
- [ ] Failed Logins tab shows only failed attempts
- [ ] Statistics refresh when data changes
- [ ] Pagination works on login history

### User Management Actions
- [ ] Can deactivate user (sets isActive = false)
- [ ] Can activate user (sets isActive = true)
- [ ] Can promote user to admin (sets role = ADMIN)
- [ ] Can demote admin to user (sets role = USER)
- [ ] Can delete user (removes from database)
- [ ] Confirmation dialog shows before delete

### Login Audit Trail
- [ ] Failed login creates audit record with status = FAILED
- [ ] Successful login creates audit record with status = SUCCESS
- [ ] IP address captured correctly
- [ ] User-Agent captured from request header
- [ ] Timestamp recorded accurately

## 🐛 Troubleshooting

### "Admin link not showing in header"
**Cause:** User doesn't have ADMIN role  
**Solution:** 
1. Check database: `SELECT * FROM users WHERE username = 'your_username';`
2. Update role: `UPDATE users SET role = 'ADMIN' WHERE username = 'your_username';`
3. Re-login (token cache issue)

### "Access denied to admin endpoints"
**Cause:** JWT token doesn't have ROLE_ADMIN in authorities  
**Solution:**
1. Check UserDetailsImpl service - ensure role is included in JWT
2. Verify JWT encoding includes: `authorities: ['ROLE_ADMIN']`
3. Check @PreAuthorize annotation - should match role format

### "Login audit not recording"
**Cause:** LoginAudit table doesn't exist  
**Solution:** Run database migration SQL above

### "JWT decode error in header"
**Cause:** jwt-decode package not installed  
**Solution:** Run `npm install jwt-decode`

### "/admin route redirects to /login"
**Cause:** Token not in localStorage or expired  
**Solution:**
1. Check browser DevTools → Application → Local Storage
2. Verify token exists and is valid
3. Login again if expired

## 📝 Database Schema

### Updated users table
```sql
CREATE TABLE users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP NULL,
  is_active BOOLEAN DEFAULT TRUE,
  login_count INT DEFAULT 0,
  role VARCHAR(50) DEFAULT 'USER'
);
```

### New login_audit table
```sql
CREATE TABLE login_audit (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL,
  login_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ip_address VARCHAR(45),
  status VARCHAR(20) NOT NULL,
  reason VARCHAR(255),
  user_agent TEXT,
  INDEX idx_username (username),
  INDEX idx_login_time (login_time)
);
```

## 🔄 Next Steps

1. **Database Migration:** Run SQL commands to create new schema
2. **First Admin User:** Create initial admin user in database
3. **Testing:** Follow testing checklist above
4. **Deployment:** Build and deploy updated services
5. **Monitoring:** Use admin dashboard to monitor user activity

## 📞 Support

For issues or questions:
1. Check TROUBLESHOOTING.md
2. Review browser console for JavaScript errors
3. Check backend logs: `tail -f logs/auth-service.log`
4. Verify all dependencies are installed: `npm list` and `mvn dependency:tree`

---

**Implementation Status:** ✅ Complete and ready for testing
**Last Updated:** January 19, 2025
