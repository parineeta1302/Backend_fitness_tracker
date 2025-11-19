# KAIZEN FITNESS TRACKER - COMPLETE VIVA PREPARATION GUIDE

## 1. JDBC vs HIBERNATE - COMPLETE COMPARISON

### What is JDBC?
JDBC (Java Database Connectivity) is a Java API that allows Java applications to interact with databases using SQL queries directly.

### What is Hibernate?
Hibernate is an Object-Relational Mapping (ORM) framework for Java that provides a framework for mapping object-oriented domain models to relational databases.

### Key Differences:

| Feature | JDBC | Hibernate |
|---------|------|-----------|
| **Type** | Low-level API | High-level ORM framework |
| **Code Required** | More boilerplate code | Less code, more automated |
| **SQL Queries** | Manual SQL writing | Auto-generated SQL |
| **Object Mapping** | Manual mapping | Automatic object-relational mapping |
| **Database Independence** | Database-specific SQL | Database-independent HQL/JPQL |
| **Caching** | No built-in caching | First-level and second-level cache |
| **Transaction Management** | Manual | Automatic |
| **Performance** | Faster for simple queries | Can be slower due to overhead |
| **Learning Curve** | Easier to learn | Steeper learning curve |
| **Exception Handling** | Checked exceptions | Runtime exceptions |

### JDBC Example:
```java
// Traditional JDBC approach
Connection conn = DriverManager.getConnection(url, user, password);
String sql = "INSERT INTO workouts (user_id, type, duration, calories) VALUES (?, ?, ?, ?)";
PreparedStatement stmt = conn.prepareStatement(sql);
stmt.setString(1, workout.getUserId());
stmt.setString(2, workout.getType());
stmt.setInt(3, workout.getDuration());
stmt.setInt(4, workout.getCalories());
stmt.executeUpdate();
stmt.close();
conn.close();
```

### Hibernate Example:
```java
// Hibernate approach
Session session = sessionFactory.getCurrentSession();
session.save(workout);  // That's it!
```

### JPA (Java Persistence API)
JPA is a specification that describes the management of relational data in Java applications. Hibernate implements JPA.

### HIBERNATE & JPA CONCEPTS IN YOUR PROJECT

### What is Hibernate?
Hibernate is an Object-Relational Mapping (ORM) framework for Java that provides a framework for mapping object-oriented domain models to relational databases.

### JPA (Java Persistence API)
JPA is a specification that describes the management of relational data in Java applications. Hibernate implements JPA.

### Your Project Uses Spring Data MongoDB (Not Hibernate)
Your project uses **Spring Data MongoDB**, which provides similar ORM-like functionality but for NoSQL MongoDB databases instead of SQL databases.

### Why Not JDBC in Your Project?
- **JDBC** would require manual SQL queries and result set mapping
- **Spring Data MongoDB** provides automatic object-document mapping
- **Repository pattern** eliminates boilerplate CRUD code
- **Query methods** are auto-generated from method names

### JDBC vs Hibernate vs Spring Data MongoDB:

| Approach | Your Project's Choice | Why? |
|----------|----------------------|------|
| **JDBC** | ❌ Not used | Too much boilerplate code |
| **Hibernate (JPA)** | ❌ Not used | Your project uses MongoDB (NoSQL) |
| **Spring Data MongoDB** | ✅ Used | Perfect for MongoDB, less code |

### Benefits of Your Choice (Spring Data MongoDB):
```java
// Instead of writing complex JDBC code, you get:
public interface WorkoutRepository extends MongoRepository<Workout, String> {
    List<Workout> findByUserId(String userId);  // Auto-implemented!
}
```
Your project uses **Spring Data MongoDB**, which is similar to JPA but for NoSQL databases. Here's how it works:

#### 1. Entity/Document Mapping (@Document)
```java
@Document(collection = "workouts")  // Maps to MongoDB collection
public class Workout {
    @Id  // Primary key annotation
    private String id;
    private String userId;
    private String username;
    // ... other fields
}
```

#### 2. Repository Pattern
```java
public interface WorkoutRepository extends MongoRepository<Workout, String> {
    List<Workout> findByUserId(String userId);  // Query method
}
```

### Key Hibernate/JPA Annotations (if using SQL database):
- `@Entity` - Marks class as JPA entity
- `@Table` - Specifies table name
- `@Id` - Primary key
- `@GeneratedValue` - Auto-generated values
- `@Column` - Column mapping
- `@OneToMany`, `@ManyToOne` - Relationships

---

## 2. MONGODB CONNECTION & COMPASS INTEGRATION

### How Your Project Connects to MongoDB

#### 1. MongoDB Configuration in application.properties:

**Auth Service (Port 8081):**
```properties
server.port=8081
spring.data.mongodb.uri=mongodb://localhost:27017/kaizen-auth
```

**Workout Service (Port 8082):**
```properties
server.port=8082
spring.data.mongodb.database=kaizen-workout
```

**Diet Service (Port 8083):**
```properties
server.port=8083
spring.data.mongodb.database=kaizen-diet
```

#### 2. Spring Boot Auto-Configuration:
Spring Boot automatically creates MongoDB connections based on these properties:
- **Default connection**: `mongodb://localhost:27017` (MongoDB default port)
- **Database per service**: Each microservice uses its own database
- **No manual connection code needed**: Spring Data MongoDB handles everything

#### 3. MongoDB Compass Connection:
MongoDB Compass connects to the same MongoDB instance:
- **Connection String**: `mongodb://localhost:27017`
- **Databases visible in Compass**:
  - `kaizen-auth` (User authentication data)
  - `kaizen-workout` (Workout tracking data)  
  - `kaizen-diet` (Diet tracking data)

#### 4. How Data Flows:
```
Spring Boot App → Spring Data MongoDB → MongoDB Server ← MongoDB Compass
```

#### 5. Key Points for Viva:
- **No manual connection code**: Spring Boot auto-configures based on properties
- **Database-per-service pattern**: Microservices isolation
- **MongoDB Compass**: GUI tool to view the same data your app uses
- **Default MongoDB port**: 27017
- **Localhost connection**: Both app and Compass connect to local MongoDB

### MongoDB vs SQL Database Connection:

| MongoDB (Your Project) | SQL Database (JDBC/Hibernate) |
|------------------------|--------------------------------|
| `spring.data.mongodb.uri` | `spring.datasource.url` |
| `MongoRepository` | `JpaRepository` |
| Document collections | Tables with rows |
| No SQL queries needed | SQL/HQL queries |
| JSON-like documents | Relational structure |

### Spring Data MongoDB Benefits:
- **Auto-configuration**: No manual connection setup
- **Repository pattern**: CRUD operations auto-generated
- **Query methods**: `findByUserId()` auto-implemented
- **Document mapping**: Java objects ↔ MongoDB documents

---

## 3. ARRAYLIST vs VECTOR - COMPLETE COMPARISON

### ArrayList
```java
List<Workout> workouts = new ArrayList<>();
```

### Vector
```java
List<Workout> workouts = new Vector<>();
```

### Key Differences:

| Feature | ArrayList | Vector |
|---------|-----------|--------|
| **Synchronization** | Not synchronized (not thread-safe) | Synchronized (thread-safe) |
| **Performance** | Faster | Slower due to synchronization |
| **Growth** | Grows by 50% when full | Grows by 100% when full |
| **Introduction** | Java 1.2 (newer) | Java 1.0 (legacy) |
| **Iterator** | Fail-fast iterator | Fail-fast iterator |
| **Memory** | More memory efficient | Less memory efficient |

### When to Use:
- **ArrayList**: Single-threaded applications (most common)
- **Vector**: Multi-threaded applications (or use Collections.synchronizedList())

### Example in Your Project Context:
```java
// In WorkoutController
@GetMapping("/user/{userId}")
public List<Workout> getWorkoutsByUserId(@PathVariable String userId) {
    List<Workout> workouts = workoutRepository.findByUserId(userId);
    // This returns ArrayList by default from MongoDB
    return workouts;
}
```

---

## 3. LAMBDA FUNCTIONS & FUNCTIONAL PROGRAMMING

### What are Lambda Functions?
Lambda expressions are anonymous functions introduced in Java 8 that enable functional programming.

### Syntax:
```java
(parameters) -> expression
(parameters) -> { statements; }
```

### ACTUAL Examples from Your Project:

#### 1. Method Reference (Lambda Shorthand) in WorkoutController:
```java
@GetMapping("/user/{userId}/total-calories")
public TotalCaloriesResponse getTotalCaloriesBurned(@PathVariable String userId) {
    List<Workout> workouts = workoutRepository.findByUserId(userId);
    
    // Method reference - lambda shorthand!
    int totalCalories = workouts.stream()
            .mapToInt(Workout::getCalories)  // This is Workout::getCalories method reference
            .sum();
    
    return new TotalCaloriesResponse(totalCalories);
}
```

#### 2. Lambda Expression in Auth Service:
```java
@Override
public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
    User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("User Not Found with username: " + username));
            // Lambda: () -> new UsernameNotFoundException(...)
    return UserDetailsImpl.build(user);
}
```

#### 3. Same Pattern in Diet Service:
```java
int totalCalories = diets.stream()
        .mapToInt(Diet::getCalories)  // Method reference
        .sum();
```

### More Lambda Examples:
```java
// Traditional way
workouts.forEach(new Consumer<Workout>() {
    public void accept(Workout w) {
        System.out.println(w.getType());
    }
});

// Lambda way
workouts.forEach(w -> System.out.println(w.getType()));

// Filtering with lambda
List<Workout> runningWorkouts = workouts.stream()
    .filter(w -> w.getType().equals("RUNNING"))
    .collect(Collectors.toList());
```

### Stream API with Lambdas:
```java
// Calculate average calories burned
double avgCalories = workouts.stream()
    .mapToInt(Workout::getCaloriesBurned)
    .average()
    .orElse(0.0);

// Group workouts by type
Map<String, List<Workout>> groupedByType = workouts.stream()
    .collect(Collectors.groupingBy(Workout::getType));
```

---

## 4. YOUR PROJECT ARCHITECTURE EXPLAINED

### Overall Architecture: Microservices
Your project follows a **microservices architecture** with:

1. **Frontend**: React.js (Port 5174)
2. **Auth Service**: Spring Boot (Port 8081)
3. **Workout Service**: Spring Boot (Port 8082)
4. **Diet Service**: Spring Boot (Port 8083)
5. **Database**: MongoDB (separate databases per service)

### Technology Stack Breakdown:

#### Backend Technologies:
1. **Spring Boot 2.7.5**
   - Auto-configuration
   - Embedded Tomcat server
   - Starter dependencies

2. **Spring Data MongoDB**
   - Repository pattern
   - Query methods
   - Document mapping

3. **Spring Web**
   - REST controllers
   - Request/Response handling
   - HTTP methods

4. **Maven**
   - Dependency management
   - Build lifecycle
   - Project structure

#### Key Spring Annotations in Your Project:
```java
@RestController        // Combines @Controller + @ResponseBody
@RequestMapping       // URL mapping
@PostMapping         // HTTP POST
@GetMapping          // HTTP GET
@RequestBody         // JSON to object conversion
@RequestHeader       // Extract header values
@PathVariable        // URL parameter extraction
@Autowired           // Dependency injection
```

### Data Flow:
1. **Frontend** → Makes HTTP request
2. **Controller** → Receives request, validates
3. **Service** → Business logic (if any)
4. **Repository** → Data access layer
5. **MongoDB** → Data persistence

---

## 5. VIVA QUESTIONS & ANSWERS

### Spring Boot Questions:

**Q: What is Spring Boot and why did you use it?**
A: Spring Boot is a framework that makes it easy to create stand-alone, production-grade Spring applications. I used it because:
- Auto-configuration reduces boilerplate code
- Embedded server (Tomcat) - no need for external deployment
- Starter dependencies simplify Maven configuration
- Production-ready features like health checks

**Q: Explain dependency injection in your project.**
A: Dependency injection is achieved using `@Autowired`:
```java
@Autowired
private WorkoutRepository workoutRepository;
```
Spring automatically creates and injects the repository instance.

**Q: What is the difference between @RestController and @Controller?**
A: 
- `@Controller` returns view names (for web pages)
- `@RestController` = `@Controller` + `@ResponseBody` (returns JSON/XML data)

### MongoDB Questions:

**Q: Why did you choose MongoDB over SQL databases?**
A: 
- Document-based storage fits well with JSON APIs
- Schema flexibility for evolving requirements
- No complex joins needed for this application
- Easy integration with Spring Data MongoDB

**Q: Explain the repository pattern in your project.**
A: The repository pattern abstracts data access:
```java
public interface WorkoutRepository extends MongoRepository<Workout, String> {
    List<Workout> findByUserId(String userId);
}
```
Spring Data automatically implements this interface.

### Architecture Questions:

**Q: Why microservices architecture?**
A: 
- **Separation of concerns**: Each service has single responsibility
- **Independent deployment**: Can update auth without affecting workout service
- **Scalability**: Can scale individual services based on load
- **Technology diversity**: Could use different databases per service

**Q: How do services communicate?**
A: Via REST APIs over HTTP. Frontend sends JWT token, which is decoded and user info is passed in headers.

**Q: Explain JWT authentication flow.**
A: 
1. User logs in → Auth service validates → Returns JWT
2. Frontend stores JWT in localStorage
3. For subsequent requests → JWT is decoded → User info added to headers
4. Other services read headers to identify user

### Java 8+ Features:

**Q: What Java 8+ features did you use?**
A: 
- **Lambda expressions**: For stream operations
- **Stream API**: For data processing
- **Method references**: `Workout::getCaloriesBurned`
- **Optional**: For null-safe operations

**Q: Explain the Stream API usage in your project.**
A: 
```java
int totalCalories = workouts.stream()
        .mapToInt(Workout::getCaloriesBurned)
        .sum();
```
This converts List to Stream, maps each workout to its calories, then sums them.

### Design Patterns:

**Q: What design patterns did you use?**
A: 
- **Repository Pattern**: Data access abstraction
- **MVC Pattern**: Controller-Service-Repository layers
- **Dependency Injection**: Inversion of Control
- **Builder Pattern**: Implicit in MongoDB queries

---

## 6. COMMON DEBUGGING SCENARIOS

### If Services Don't Start:
1. Check if ports are occupied: `netstat -ano | findstr :8081`
2. Check Java version: `java -version`
3. Check Maven: `mvn -version`
4. Check MongoDB: `mongo`

### If API Calls Fail:
1. Check CORS configuration
2. Verify JWT token format
3. Check request headers
4. Verify database connectivity

---

## 7. PRESENTATION TIPS

### Demo Flow:
1. **Show Architecture Diagram**
2. **Start all services** (show terminal commands)
3. **Register new user** (show JWT generation)
4. **Add workout** (show API call, database insert)
5. **Show data persistence** (refresh page, data remains)
6. **Show charts updating** (add multiple workouts)

### Key Points to Emphasize:
- Microservices architecture benefits
- JWT stateless authentication
- MongoDB document flexibility
- Spring Boot auto-configuration
- React component-based UI

### Code to Show:
- Entity classes with annotations
- Repository interfaces
- Controller methods
- Lambda expressions in service layer
- Frontend API calls with interceptors

Good luck with your viva! Remember to speak confidently about the technologies you've implemented and be ready to explain the "why" behind your technical choices.