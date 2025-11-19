# 🔧 TROUBLESHOOTING GUIDE - Redis, Caching & HTTPS

## Redis Issues

### ❌ Problem: Redis Connection Refused
```
Error: Unable to connect to Redis at localhost:6379
```

**Solutions:**
1. Check if Redis is running:
   ```bash
   redis-cli ping
   ```
2. If not running, start it:
   ```bash
   # Using Docker
   docker run -d -p 6379:6379 --name redis redis:alpine
   
   # Or manually
   redis-server
   ```
3. Check port is not blocked:
   ```bash
   netstat -ano | findstr :6379
   ```

---

### ❌ Problem: Connection Timeout
```
Error: Connect timed out after 2000ms
```

**Solutions:**
1. Verify Redis is listening:
   ```bash
   redis-cli -h localhost -p 6379 ping
   ```
2. Try different port (if 6379 is used):
   ```properties
   spring.redis.port=6380
   ```
3. Increase connection timeout:
   ```properties
   spring.redis.timeout=5000ms
   ```

---

### ❌ Problem: Cache Not Working
```
Data not being cached, hitting database every time
```

**Solutions:**
1. Verify `@Cacheable` annotation exists:
   ```java
   @Cacheable(value = "users", key = "#username")
   public User findUser(String username) { ... }
   ```
2. Check Redis is actually storing data:
   ```bash
   redis-cli KEYS *
   ```
3. Verify cache manager is initialized (check logs):
   ```
   INFO: Cache manager initialized with Redis
   ```
4. Clear cache and try again:
   ```bash
   redis-cli FLUSHDB
   ```

---

### ❌ Problem: Out of Memory Error
```
Error: OOM command not allowed when used memory > 'maxmemory' policy
```

**Solutions:**
1. Check Redis memory usage:
   ```bash
   redis-cli INFO memory
   ```
2. Increase maxmemory:
   ```bash
   redis-cli CONFIG SET maxmemory 256mb
   ```
3. Clear old data:
   ```bash
   redis-cli FLUSHALL
   ```
4. Reduce TTL (time-to-live):
   ```properties
   spring.cache.redis.time-to-live=300000  # 5 minutes instead of 10
   ```

---

## SSL/HTTPS Issues

### ❌ Problem: Certificate Not Found
```
Error: java.io.FileNotFoundException: keystore.p12
```

**Solutions:**
1. Verify file exists:
   ```bash
   Get-Item backend/auth-service/src/main/resources/keystore.p12
   ```
2. If missing, regenerate:
   ```bash
   cd backend/auth-service/src/main/resources
   keytool -genkey -v -keystore keystore.p12 -storetype PKCS12 \
     -keyalg RSA -keysize 2048 -storepass kaizen123 \
     -keypass kaizen123 -alias tomcat \
     -dname "CN=localhost, OU=Kaizen, O=Kaizen, L=Tech, ST=Tech, C=US" \
     -validity 365
   ```

---

### ❌ Problem: Wrong Certificate Password
```
Error: failed to decrypt safe contents entry: javax.crypto.BadPaddingException
```

**Solutions:**
1. Verify password in application.properties:
   ```properties
   server.ssl.key-store-password=kaizen123
   ```
2. Create new certificate with correct password:
   ```bash
   keytool -delete -alias tomcat -keystore keystore.p12 -storepass kaizen123
   # Then regenerate with correct password
   ```

---

### ❌ Problem: SSL Handshake Failed
```
Error: javax.net.ssl.SSLHandshakeException
```

**Solutions:**
1. Clear browser cache and cookies
2. Try different browser
3. Verify certificate validity:
   ```bash
   keytool -list -v -keystore keystore.p12 -storepass kaizen123 | grep -A2 "Valid"
   ```
4. Check certificate expiration date

---

### ❌ Problem: Browser Shows "NET::ERR_CERT_AUTHORITY_INVALID"
```
This is expected for self-signed certificates!
```

**Solutions:**
1. In Chrome: Click "Advanced" → "Proceed to localhost"
2. In Firefox: Click "Advanced" → "Accept the Risk and Continue"
3. In Edge: Click "Details" → "Go on to the webpage"

This is **normal and expected** for development. Only concerns in production.

---

### ❌ Problem: Mixed Content Warning (HTTP Resources on HTTPS)
```
Error: Mixed Content: The page at was loaded over HTTPS, 
but requested an insecure resource
```

**Solutions:**
1. Update all API URLs to HTTPS:
   ```javascript
   // Before
   const API_BASE = 'http://localhost:8081';
   
   // After
   const API_BASE = 'https://localhost:8081';
   ```
2. Ensure all external resources use HTTPS
3. Check browser console (F12) for specific URLs

---

## Performance Issues

### ❌ Problem: Slow API Responses
```
APIs taking 1-2 seconds to respond
```

**Solutions:**
1. Verify Redis cache is working:
   ```bash
   redis-cli INFO stats | grep hits
   ```
2. Add caching to expensive queries:
   ```java
   @Cacheable(value = "heavyData", key = "#id")
   public HeavyData getHeavyData(Long id) { ... }
   ```
3. Check database slow query log
4. Monitor Redis key size:
   ```bash
   redis-cli DBSIZE
   ```

---

### ❌ Problem: High Memory Usage
```
Java process using 2GB+ RAM
```

**Solutions:**
1. Increase JVM heap size:
   ```bash
   java -Xmx512m -Xms256m -jar auth-service-0.0.1-SNAPSHOT.jar
   ```
2. Enable garbage collection monitoring:
   ```bash
   java -XX:+PrintGCDetails -jar auth-service-0.0.1-SNAPSHOT.jar
   ```
3. Reduce cache TTL
4. Clear cache periodically

---

### ❌ Problem: Startup Hangs
```
Application taking 5+ minutes to start
```

**Solutions:**
1. Check if Redis is available:
   ```bash
   redis-cli ping
   ```
2. Verify database is accessible:
   ```bash
   mysql -u root -p -h localhost -e "SELECT 1;"
   ```
3. Check Spring Boot logs for specific errors
4. Increase startup timeout:
   ```properties
   spring.mvc.async.request-timeout=60000
   ```

---

## Port Issues

### ❌ Problem: "Address already in use"
```
Error: Caused by: java.net.BindException: Address already in use
```

**Solutions:**
1. Find process using the port:
   ```bash
   netstat -ano | findstr :8081
   ```
2. Kill the process:
   ```bash
   taskkill /PID [PID] /F
   ```
3. Or change port in application.properties:
   ```properties
   server.port=8091  # Instead of 8081
   ```
4. Wait 30 seconds for port to be released by OS

---

### ❌ Problem: Port Blocked by Firewall
```
Cannot connect to localhost:8081
```

**Solutions:**
1. Check Windows Firewall:
   ```bash
   Get-NetFirewallRule -DisplayName "*Java*"
   ```
2. Allow Java through firewall:
   - Windows Defender Firewall → Allow app through firewall
   - Add your Java installation folder
3. Or temporarily disable firewall (dev only):
   ```bash
   Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled $false
   ```

---

## Dependency Issues

### ❌ Problem: Maven Dependency Download Fails
```
Error: Failed to read artifact descriptor for org.springframework.boot:...
```

**Solutions:**
1. Check internet connection
2. Clear Maven cache:
   ```bash
   mvn clean
   ```
3. Update Maven repositories:
   ```bash
   mvn dependency:resolve-plugins
   ```
4. Use different Maven repository in pom.xml:
   ```xml
   <repositories>
       <repository>
           <id>alimaven</id>
           <url>http://maven.aliyun.com/nexus/content/groups/public/</url>
       </repository>
   </repositories>
   ```

---

### ❌ Problem: Jar File Not Found After Build
```
Error: target/auth-service-0.0.1-SNAPSHOT.jar not found
```

**Solutions:**
1. Rebuild the project:
   ```bash
   mvn clean package
   ```
2. Verify build was successful:
   ```bash
   mvn verify
   ```
3. Check if compilation failed:
   ```bash
   mvn compile
   ```
4. Look for errors in Maven output

---

## Browser & Frontend Issues

### ❌ Problem: CORS Error on HTTPS
```
Error: No 'Access-Control-Allow-Origin' header
```

**Solutions:**
1. Verify CORS configuration in WebConfig:
   ```java
   registry.addMapping("/**")
           .allowedOrigins("https://localhost:5174")  // Update to HTTPS
           .allowedMethods("GET", "POST", "PUT", "DELETE")
           .allowCredentials(true);
   ```
2. Clear browser cache: Ctrl+Shift+Delete
3. Check Network tab in DevTools for actual error

---

### ❌ Problem: JWT Token Not Being Saved
```
Login successful but token doesn't persist in localStorage
```

**Solutions:**
1. Verify token is returned from login:
   ```javascript
   console.log(response.token);
   ```
2. Check if localStorage is enabled:
   ```javascript
   localStorage.setItem('test', 'value');
   ```
3. Ensure token is saved after login:
   ```javascript
   localStorage.setItem('token', response.token);
   ```
4. Check browser console for errors (F12)

---

### ❌ Problem: Request Takes Too Long
```
Requests timing out after 30 seconds
```

**Solutions:**
1. Verify Redis is caching data:
   ```bash
   redis-cli MONITOR
   ```
2. Check database query performance:
   ```properties
   spring.jpa.show-sql=true  # See SQL execution
   ```
3. Increase timeout in frontend:
   ```javascript
   fetch(url, { signal: AbortSignal.timeout(60000) })
   ```
4. Add database indexes to frequently queried fields

---

## Diagnostic Commands

### Check All Services Status
```bash
# Check if services are running
netstat -ano | findstr :8081
netstat -ano | findstr :8082
netstat -ano | findstr :8083
netstat -ano | findstr :6379

# Or using PowerShell
Get-NetTCPConnection -LocalPort 8081
Get-NetTCPConnection -LocalPort 6379
```

### View Spring Boot Logs
```bash
# Real-time logs
tail -f logs/application.log

# Search for errors
grep ERROR logs/application.log
```

### Test Endpoints
```bash
# Test auth service
curl -k https://localhost:8081/auth/user/summary

# Test with authentication
curl -k -H "Authorization: Bearer YOUR_TOKEN" https://localhost:8081/api/protected

# Check response headers
curl -i https://localhost:8081/auth/login
```

### Redis Diagnostics
```bash
redis-cli
> INFO
> INFO stats
> INFO memory
> KEYS *
> DBSIZE
> MONITOR
> SLOWLOG GET
```

---

## Getting Help

1. **Check Logs First**
   - Spring Boot console output
   - Redis logs (if using Docker)
   - Browser DevTools (F12)

2. **Search for Error Message**
   - Stack trace often points to exact issue
   - Look for root cause (usually last line)

3. **Verify Prerequisites**
   - Redis running: `redis-cli ping`
   - Database accessible: `mysql -u root -p`
   - Ports available: `netstat -ano`

4. **Documentation**
   - PRODUCTION_FEATURES_GUIDE.md
   - IMPLEMENTATION_CHECKLIST.md
   - Spring Boot official docs

---

## Performance Tuning

### Optimize Redis
```properties
# Increase pool size
spring.redis.jedis.pool.max-active=20
spring.redis.jedis.pool.max-idle=10
spring.redis.jedis.pool.min-idle=5

# Reduce latency
spring.redis.timeout=2000ms
```

### Optimize Database
```properties
# Connection pool
spring.datasource.hikari.maximum-pool-size=20
spring.datasource.hikari.minimum-idle=5

# Query optimization
spring.jpa.properties.hibernate.generate_statistics=true
```

### Optimize JVM
```bash
java -Xms256m -Xmx512m \
     -XX:+UseG1GC \
     -XX:+PrintGCDetails \
     -jar auth-service-0.0.1-SNAPSHOT.jar
```

---

**Last Updated**: November 19, 2025
**For Issues**: Check specific section above first!
