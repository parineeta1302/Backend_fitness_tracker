# QUICK VIVA REVISION - KEY POINTS

## 🔥 MOST IMPORTANT CONCEPTS FOR VIVA

### 1. YOUR PROJECT IN 30 SECONDS
- **Name**: Kaizen Fitness Tracker
- **Architecture**: Microservices (3 services + React frontend)
- **Services**: Auth (8081), Workout (8082), Diet (8083), Frontend (5174)
- **Database**: MongoDB (separate DB per service)
- **Authentication**: JWT tokens with stateless authentication

### 2. MONGODB CONNECTION - HOW IT WORKS

**Connection Configuration:**
```properties
# Auth Service
spring.data.mongodb.uri=mongodb://localhost:27017/kaizen-auth

# Workout & Diet Services  
spring.data.mongodb.database=kaizen-workout
spring.data.mongodb.database=kaizen-diet
```

**MongoDB Compass Connection:**
- Same connection string: `mongodb://localhost:27017`
- Shows 3 databases: `kaizen-auth`, `kaizen-workout`, `kaizen-diet`
- GUI to view data that your Spring Boot app creates

### 3. HIBERNATE/JPA - SIMPLIFIED
**In SQL databases**: Hibernate is ORM (Object-Relational Mapping)
**In your project**: Spring Data MongoDB (similar concept for NoSQL)

**Key annotations you use:**
- `@Document(collection = "workouts")` - Maps class to MongoDB collection
- `@Id` - Primary key
- `MongoRepository<Workout, String>` - Auto-generates CRUD methods

### 3. ARRAYLIST vs VECTOR - MEMORIZE THIS TABLE

| ArrayList | Vector |
|-----------|---------|
| NOT thread-safe | Thread-safe |
| Faster | Slower |
| Grows 50% | Grows 100% |
| Java 1.2 | Java 1.0 |

**When to use**: ArrayList for single-threaded (your project), Vector for multi-threaded

### 4. LAMBDA FUNCTIONS - ACTUAL EXAMPLES FROM YOUR CODE

```java
// Method reference (lambda shorthand)
.mapToInt(Workout::getCalories)

// Lambda expression
.orElseThrow(() -> new UsernameNotFoundException("User not found"))
```

### 5. SPRING BOOT ANNOTATIONS - MUST KNOW

```java
@RestController     // REST API controller
@RequestMapping     // URL mapping
@PostMapping       // HTTP POST
@GetMapping        // HTTP GET
@Autowired         // Dependency injection
@RequestBody       // JSON to Java object
@PathVariable      // URL parameter
@RequestHeader     // HTTP header value
```

### 6. MICROSERVICES BENEFITS - MEMORIZE

1. **Separation of concerns** - Each service has one job
2. **Independent deployment** - Update one without affecting others
3. **Scalability** - Scale services independently
4. **Technology diversity** - Different tech per service

### 7. JWT AUTHENTICATION FLOW - STEP BY STEP

1. User logs in → Auth service validates → Returns JWT
2. Frontend stores JWT in localStorage
3. For API calls → JWT decoded → User info in headers
4. Other services read headers → Know which user

### 8. DATABASE DESIGN

- **kaizen-auth** → User data
- **kaizen-workout** → Workout data
- **kaizen-diet** → Diet data

**Why separate databases?** Loose coupling, independent scaling

---

## 🎯 DEMO PREPARATION

### What to Show:
1. **Architecture diagram** - Draw microservices
2. **Start services** - Show terminal commands
3. **Register user** - Show JWT in network tab
4. **Add workout** - Show API call, database insert
5. **Show data persistence** - Refresh page, data remains

### Common Questions:
**Q: Why Spring Boot?**
A: Auto-configuration, embedded server, production-ready

**Q: Why MongoDB?**
A: Document structure fits JSON APIs, no complex joins needed

**Q: Why microservices?**
A: Scalability, maintainability, independent deployment

**Q: Explain this lambda:**
```java
.mapToInt(Workout::getCalories).sum()
```
A: Stream API converts list to stream, maps each workout to calories, sums them up

---

## 🚨 COMMON MISTAKES TO AVOID

1. Don't say "Hibernate" when you're using MongoDB - say "Spring Data MongoDB"
2. Don't confuse @Controller with @RestController
3. Know the difference between authentication and authorization
4. Understand that JWT is stateless (no server-side sessions)

---

## 📝 QUICK TECHNICAL TERMS

- **ORM**: Object-Relational Mapping
- **JPA**: Java Persistence API
- **JWT**: JSON Web Token
- **REST**: Representational State Transfer
- **CRUD**: Create, Read, Update, Delete
- **IoC**: Inversion of Control (Dependency Injection)
- **MVC**: Model-View-Controller

---

## 🔧 IF SOMETHING GOES WRONG IN DEMO

### Services won't start:
```bash
# Kill processes on ports
netstat -ano | findstr :8081
taskkill /F /PID [process_id]

# Start clean
cd backend/auth-service && mvn spring-boot:run
```

### Frontend can't connect:
- Check if all 3 backend services are running
- Check MongoDB is running
- Check CORS configuration

Remember: Stay calm, explain what you're doing, and show that you understand the underlying concepts!