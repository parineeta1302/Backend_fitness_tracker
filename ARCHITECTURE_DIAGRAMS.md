# Architecture & Flow Diagrams

## System Architecture Overview

```
┌──────────────────────────────────────────────────────────────────┐
│                         KAIZEN SYSTEM                            │
└──────────────────────────────────────────────────────────────────┘

┌──────────────────────────────┐
│   CLIENT LAYER               │
├──────────────────────────────┤
│  Browser                     │
│  - React Frontend            │
│  - localhost:5174            │
│  - Receives Cache Headers    │
│  - HTTPS Support             │
└──────────────────────────────┘
           ↓ HTTPS (Encrypted)
           ↓ Cache-Control: max-age=300
           ↓ Security Headers
           
┌──────────────────────────────────────────────────────────────────┐
│   GATEWAY LAYER (Optional)                                       │
│   - Load Balancer                                                │
│   - API Gateway                                                  │
└──────────────────────────────────────────────────────────────────┘
           ↓ HTTPS SSL/TLS 1.2+
           ↓ Port: 443 or 8081/8082/8083
           
┌──────────────────────────────────────────────────────────────────┐
│   API LAYER - SPRING BOOT MICROSERVICES                          │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────┐  ┌────────────────────────┐          │
│  │  AUTH SERVICE          │  │  DIET SERVICE          │          │
│  │  Port: 8081 (HTTPS)    │  │  Port: 8083 (HTTPS)    │          │
│  ├────────────────────────┤  ├────────────────────────┤          │
│  │ Features:              │  │ Features:              │          │
│  │ ✅ JWT Authentication │  │ ✅ Meal Planning      │          │
│  │ ✅ User Management     │  │ ✅ Nutrition Tracking │          │
│  │ ✅ Password Encoding   │  │ ✅ Calorie Count      │          │
│  ├────────────────────────┤  ├────────────────────────┤          │
│  │ Caching:               │  │ Caching:               │          │
│  │ • Redis DB: 0          │  │ • Redis DB: 1          │          │
│  │ • TTL: 10 min          │  │ • TTL: 10 min          │          │
│  │ • Entries: Users, Tokens│ │ • Entries: Meals, Plans│          │
│  └────────────────────────┘  └────────────────────────┘          │
│                                                                  │
│  ┌────────────────────────┐                                      │
│  │  WORKOUT SERVICE       │                                      │
│  │  Port: 8082 (HTTPS)    │                                      │
│  ├────────────────────────┤                                      │
│  │ Features:              │                                      │
│  │ ✅ Workout Logging     │                                      │
│  │ ✅ Progress Tracking   │                                      │
│  │ ✅ Exercise Database   │                                      │
│  ├────────────────────────┤                                      │
│  │ Caching:               │                                      │
│  │ • Redis DB: 2          │                                      │
│  │ • TTL: 10 min          │                                      │
│  │ • Entries: Workouts    │                                      │
│  └────────────────────────┘                                      │
│                                                                  │
│  Security Features (All Services):                               │
│  ✅ HTTPS/TLS 1.2 Encryption                                    │
│  ✅ JWT Token Authentication                                    │
│  ✅ CORS Protection                                             │
│  ✅ Security Headers (HSTS, CSP, etc.)                          │
│  ✅ HTTP→HTTPS Redirect                                         │
│                                                                  │
│  Caching Strategy (All Services):                                │
│  ✅ 30-day: Static assets (.js, .css, .img)                    │
│  ✅ 5-min: API responses                                        │
│  ✅ No-cache: Auth endpoints & modifications                    │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
           ↓                    ↓                    ↓
           
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│  CACHE LAYER     │  │  CACHE LAYER     │  │  CACHE LAYER     │
│  REDIS           │  │  REDIS           │  │  REDIS           │
│  Port: 6379      │  │  Port: 6379      │  │  Port: 6379      │
│  Database: 0     │  │  Database: 1     │  │  Database: 2     │
│  ├─ Users        │  │  ├─ Meals        │  │  ├─ Workouts     │
│  ├─ Tokens       │  │  ├─ Plans        │  │  ├─ Exercises    │
│  ├─ Sessions     │  │  └─ Nutrition    │  │  └─ Progress     │
│  └─ Auth Data    │  │                  │  │                  │
│  TTL: 10 min     │  │  TTL: 10 min     │  │  TTL: 10 min     │
│  Performance:    │  │  Performance:    │  │  Performance:    │
│  < 5ms lookup    │  │  < 5ms lookup    │  │  < 5ms lookup    │
└──────────────────┘  └──────────────────┘  └──────────────────┘
           ↓                    ↓                    ↓
           └────────┬───────────┴────────┬──────────┘
                    ↓
┌──────────────────────────────┐
│   DATABASE LAYER - MySQL     │
├──────────────────────────────┤
│  Databases:                  │
│  ├─ kaizen_auth              │
│  │  ├─ users table           │
│  │  └─ sessions table        │
│  ├─ kaizen_diet              │
│  │  ├─ meals table           │
│  │  ├─ nutrition_plans table │
│  │  └─ ingredients table     │
│  └─ kaizen_workout           │
│     ├─ workouts table        │
│     ├─ exercises table       │
│     └─ progress table        │
│                              │
│  Port: 3306 (TCP)            │
│  Persistence: Disk           │
└──────────────────────────────┘
```

---

## Request Flow - Login Process

```
BROWSER (Client)
    │
    ├─ 1. POST /auth/login (HTTPS)
    │   └─ { username, password }
    │
    ↓
SPRING BOOT (Auth Service - Port 8081)
    │
    ├─ 2. Decode credentials
    │
    ├─ 3. Check Redis Cache (DB: 0)
    │   └─ If found: Return cached user (< 1ms) ⚡
    │
    ├─ 4. Query MySQL Database
    │   └─ If not cached: Fetch from DB (50-200ms)
    │
    ├─ 5. Verify password
    │
    ├─ 6. Generate JWT Token
    │
    ├─ 7. Store in Redis Cache
    │   └─ TTL: 10 minutes
    │   └─ Key: users:username
    │
    ├─ 8. Response with Cache Headers
    │   ├─ Cache-Control: public, max-age=300
    │   ├─ X-Content-Type-Options: nosniff
    │   ├─ X-Frame-Options: DENY
    │   └─ Strict-Transport-Security: ...
    │
    ↓
BROWSER (Client)
    │
    ├─ Receives JWT Token
    │ (Response Headers: Cache-Control, Security Headers)
    │
    ├─ Stores Token in localStorage
    │
    ├─ Browser Caches Response
    │ └─ For 5 minutes (API cache)
    │
    └─ Redirects to Dashboard (HTTPS)

Timeline:
❌ First Request:  200ms (database query)
✅ Cached Request: 50ms  (Redis cache hit)
⚡ Performance:    75% faster with cache
```

---

## Caching Strategy - Multi-Level

```
REQUEST RECEIVED (HTTPS)
    ↓
    ├─ Is Browser Cache Valid?
    │  ├─ YES → Serve from Browser Cache (0ms) ⚡
    │  └─ NO → Continue to next level
    │
    ├─ Is Redis Cache Valid?
    │  ├─ YES → Return from Redis (< 5ms) ⚡
    │  │   └─ Update Browser Cache Headers
    │  └─ NO → Continue to database
    │
    ├─ Query MySQL Database (50-200ms)
    │  └─ Expensive operation
    │
    ├─ Store in Redis Cache
    │  ├─ Database: Based on service (0, 1, 2)
    │  └─ TTL: 10 minutes
    │
    └─ Send Response with Cache Headers
       ├─ Static Files: Cache-Control: max-age=2592000
       ├─ API Data: Cache-Control: max-age=300
       └─ Auth: Cache-Control: no-cache
```

---

## SSL/TLS Handshake Flow

```
CLIENT (Browser)
    │
    ├─ 1. Connects to https://localhost:8081
    │
    ├─ 2. Sends ClientHello
    │   └─ Supported protocols, cipher suites
    │
    ↓ HTTPS Connection
    
SPRING BOOT (Auth Service)
    │
    ├─ 3. Sends ServerHello + Certificate
    │   └─ keystore.p12 (2048-bit RSA)
    │
    ├─ 4. Server authenticates with private key
    │
    ├─ 5. Exchanges session keys
    │
    ├─ 6. Establishes TLS connection
    │
    ↓ ENCRYPTED TUNNEL ESTABLISHED
    
DATA TRANSMISSION
    │
    ├─ All data encrypted with symmetric key
    ├─ 256-bit AES encryption
    ├─ Authenticated with HMAC
    ├─ Perfect Forward Secrecy (if supported)
    │
    └─ Browser shows 🔒 (Lock Icon)
       └─ Indicates secure connection

Supported Protocols:
✅ TLS 1.2 (Minimum for security)
✅ TLS 1.3 (If available)
❌ SSL 3.0, TLS 1.0, TLS 1.1 (Disabled)
```

---

## Data Flow - API Request with Caching

```
1. BROWSER REQUEST
   GET /api/user/profile (HTTPS)
   Headers: Authorization: Bearer <JWT>
   
   ↓
   
2. NETWORK TRANSMISSION (Encrypted)
   - TLS 1.2/1.3 encryption
   - Certificate verification
   - Session established
   
   ↓
   
3. SPRING BOOT RECEIVES REQUEST
   WebConfig (CacheHeaderInterceptor)
   - Identifies endpoint type
   - Determines cache strategy
   
   ↓
   
4. CACHE CHECK
   @Cacheable(value = "users", key = "#userId")
   
   ┌─ Redis Cache Hit (< 5ms) ⚡
   │  └─ Return cached data
   │     Response Headers:
   │     - Cache-Control: public, max-age=300
   │     - ETag: "v1"
   │
   └─ Cache Miss
      - Query MySQL Database (50-200ms)
      - Store in Redis (TTL: 10 min)
      - Return to client
   
   ↓
   
5. RESPONSE SENT (HTTPS)
   Headers:
   - Cache-Control: public, max-age=300
   - X-Content-Type-Options: nosniff
   - X-Frame-Options: DENY
   - Strict-Transport-Security: max-age=31536000
   - Content-Type: application/json
   
   Body: JSON data (encrypted)
   
   ↓
   
6. BROWSER RECEIVES
   - Decrypts response
   - Stores in browser cache (5 minutes)
   - Updates UI
   - Shows 🔒 secure indicator
   
   ↓
   
7. SUBSEQUENT REQUEST (within 5 min)
   Browser uses cached response
   (No network request needed!)
   Performance: ~0ms
```

---

## Performance Comparison

```
SCENARIO 1: No Caching (Before)
─────────────────────────────────
User Request → Network (10ms) → Database Query (200ms) → Process (30ms) → Response (10ms)
Total: ~250ms ⏱️

└─ Result: Slow, Database overloaded, High bandwidth


SCENARIO 2: With Redis Caching (After)
─────────────────────────────────────
User Request → Redis Hit (< 5ms) → Return Cached Data → Response (5ms)
Total: ~10ms ⚡

└─ Result: Super fast (25x faster!), Database relief, Low bandwidth


SCENARIO 3: Browser Cache (Repeat Request within 5 min)
──────────────────────────────────────────────────────
User Request → Browser Cache Hit (0ms) → Instant response
Total: ~0ms ⚡⚡⚡

└─ Result: Instant (No network request), Best UX, Zero bandwidth
```

---

## Redis Database Distribution

```
REDIS SERVER (localhost:6379)
├─ Database 0: AUTH SERVICE
│  ├─ users:john_doe → User object
│  ├─ users:jane_smith → User object
│  ├─ tokens:abc123def → JWT token
│  ├─ sessions:xyz789 → Session data
│  └─ [Max ~1000 entries, TTL: 10 min each]
│     Memory: ~50MB
│
├─ Database 1: DIET SERVICE
│  ├─ meals:breakfast_1 → Meal object
│  ├─ meals:lunch_2 → Meal object
│  ├─ plans:user_123 → Nutrition plan
│  ├─ nutrition:id_456 → Nutrition data
│  └─ [Max ~2000 entries, TTL: 10 min each]
│     Memory: ~100MB
│
└─ Database 2: WORKOUT SERVICE
   ├─ workouts:user_456 → Workout data
   ├─ exercises:ex_789 → Exercise info
   ├─ progress:user_456 → Progress tracking
   ├─ stats:user_456 → User statistics
   └─ [Max ~1500 entries, TTL: 10 min each]
      Memory: ~75MB

Total Memory Usage: ~225MB (Example)
Hit Rate: 60-80% (targets)
Eviction: LRU (Least Recently Used) when full
```

---

## Service Interaction Flow

```
FRONTEND REQUEST
    │
    ├─ Login Flow:
    │  POST /auth/login
    │  └─ Auth Service (8081)
    │     └─ Returns: JWT Token
    │
    ├─ User Profile:
    │  GET /user/profile
    │  └─ Auth Service (8081)
    │     └─ Requires: Valid JWT
    │        Returns: User Data (Cached in Redis DB:0)
    │
    ├─ Diet Operations:
    │  GET/POST /api/diet/*
    │  └─ Diet Service (8083)
    │     ├─ Verifies JWT with Auth Service
    │     └─ Returns: Diet Data (Cached in Redis DB:1)
    │
    └─ Workout Operations:
       GET/POST /api/workout/*
       └─ Workout Service (8082)
          ├─ Verifies JWT with Auth Service
          └─ Returns: Workout Data (Cached in Redis DB:2)

All Services:
├─ HTTPS Enabled (TLS 1.2/1.3)
├─ JWT Authentication Required
├─ CORS Configured
├─ Response Headers Set
└─ Cache-Control Applied
```

---

## SSL Certificate Lifecycle

```
CERTIFICATE GENERATION (Day 1)
│
├─ Algorithm: RSA 2048-bit
├─ Format: PKCS12 (.p12)
├─ Validity: 365 days
├─ Password: kaizen123
├─ Alias: tomcat
│
└─ Generated Files:
   ├─ auth-service/src/main/resources/keystore.p12
   ├─ diet-service/src/main/resources/keystore.p12
   └─ workout-service/src/main/resources/keystore.p12

CERTIFICATE USAGE (Daily)
│
├─ Spring Boot loads certificate on startup
├─ TLS handshake: Browser ↔ Server
├─ Session keys established
├─ All traffic encrypted
│
└─ Verification:
   $ keytool -list -v -keystore keystore.p12

CERTIFICATE EXPIRATION (Day 365)
│
├─ ⚠️ Warning: Certificate expires soon
├─ 🔴 Critical: Certificate expired
├─ ❌ Browser shows: NET::ERR_CERT_AUTHORITY_INVALID
│
└─ Action Required:
   Regenerate certificate:
   $ keytool -genkey -v -keystore keystore.p12 ...

CERTIFICATE REPLACEMENT (Production)
│
├─ 1. Obtain Real Certificate (Let's Encrypt, AWS)
├─ 2. Convert to PKCS12 format
├─ 3. Update keystore file
├─ 4. Update password in properties
├─ 5. Restart Spring Boot service
│
└─ Result: No browser warnings ✅
```

---

## Error Handling Flow

```
REQUEST RECEIVED
    │
    ├─ Authentication Check
    │  ├─ ❌ Invalid JWT
    │  │  └─ Response: 401 Unauthorized
    │  │     Headers: No-Cache
    │  │     (Not cached)
    │  │
    │  └─ ✅ Valid JWT
    │     └─ Continue to authorization
    │
    ├─ Authorization Check
    │  ├─ ❌ Insufficient Permissions
    │  │  └─ Response: 403 Forbidden
    │  │     Headers: No-Cache
    │  │
    │  └─ ✅ Authorized
    │     └─ Continue to handler
    │
    ├─ Cache Lookup
    │  ├─ ❌ Cache Miss
    │  │  └─ Query Database
    │  │
    │  └─ ✅ Cache Hit
    │     └─ Return Cached Data
    │
    ├─ Database Query
    │  ├─ ❌ Not Found
    │  │  └─ Response: 404 Not Found
    │  │
    │  ├─ ❌ Query Error
    │  │  └─ Response: 500 Internal Server Error
    │  │
    │  └─ ✅ Data Found
    │     └─ Continue
    │
    ├─ Response Preparation
    │  ├─ Add Cache Headers
    │  ├─ Add Security Headers
    │  ├─ Add HSTS Header
    │  └─ Encrypt with TLS
    │
    └─ Send Response
       ├─ Status Code (200, 401, 403, 404, 500)
       ├─ Headers (Cache-Control, Security Headers, etc.)
       └─ Body (JSON or Error Message)
```

---

**Diagrams Generated**: November 19, 2025
**Architecture Version**: 2.0 (Production Ready)
