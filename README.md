# Kaizen Fitness Tracker

Kaizen is a modern, full-stack fitness tracking application designed to help users monitor their daily workouts and diet. Built with a scalable microservices architecture using Spring Boot and Hibernate ORM, it provides a seamless and responsive user experience for tracking personal fitness goals with real-time data visualization.

## 🚀 Recent Updates & Improvements

### ✅ **Authentication Flow Enhancement**
- **Fixed login redirection**: Users are now automatically redirected to the dashboard after successful login
- **Improved token management**: Resolved ProtectedRoute token key mismatch (from 'jwt' to 'token')
- **Enhanced user feedback**: Added success messages and loading states during authentication

### ✅ **Database & Backend Improvements**
- **Hibernate ORM Integration**: Complete implementation with MySQL databases
- **Database-per-service pattern**: Three dedicated MySQL databases (kaizen_auth, kaizen_workout, kaizen_diet)
- **Enhanced error handling**: Improved error messages for better user experience
- **CORS Configuration**: Fixed cross-origin issues for seamless frontend-backend communication

### ✅ **Frontend Enhancements**
- **Responsive Design**: Improved mobile-first responsive layout
- **Real-time Updates**: Enhanced data synchronization between frontend and backend
- **Better UX**: Added loading states, success messages, and error handling
- **Modern UI**: Updated styling with gradient buttons and improved visual feedback

### ✅ **API & Connectivity**
- **Intelligent Routing**: Implemented smart API routing system in `api.js`
- **Network Error Handling**: Enhanced error handling for API connectivity issues
- **Service Communication**: Improved microservice communication patterns

---

## Node.js & Express.js Concepts (Demo Folder)

> **Note:** The main backend of this project is built with Java (Spring Boot) and Hibernate ORM. However, for learning and demonstration purposes, a separate folder `nodejs-examples/` is included. This folder contains self-contained Node.js and Express.js code samples covering:

- Node.js vs Browser JavaScript
- CommonJS and ESM modules
- Creating custom modules
- Using npm to create/install packages
- Data handling and error/exception handling
- Asynchronous errors and the call stack
- Debugging tools
- File handling
- API basics, Express.js introduction, RESTful API building, routing, middleware
- EJS templating

See `nodejs-examples/README.md` for details and usage instructions. These examples are not integrated with the main application, but are provided for your reference and learning.

## Table of Contents

- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Workflow Definitions](#workflow-definitions)
  - [Authentication Flow](#authentication-flow)
  - [Data Flow for Services](#data-flow-for-services)
- [Project Structure](#project-structure)
- [How to Run the Project](#how-to-run-the-project)
- [Presentation Guide (for Full Marks)](#presentation-guide-for-full-marks)

---

## Technology Stack

- **Frontend:**
  - **React.js (v18)**: For building the user interface with modern hooks and components
  - **Vite**: Lightning-fast frontend tooling for optimal development experience
  - **React Router (v6)**: For client-side routing with protected routes
  - **Axios**: For making API requests with intelligent routing and interceptors
  - **Chart.js**: For creating beautiful and interactive charts to visualize fitness data
  - **JWT Decode**: For decoding JWTs on the client side to extract user information
  - **Modern CSS**: Responsive design with gradient styling and mobile-first approach

- **Backend:**
  - **Java 11+**: Modern Java features for robust backend development
  - **Spring Boot (v2.7.5)**: For creating production-ready, stand-alone microservices
  - **Hibernate ORM (v5.6.12)**: Advanced object-relational mapping with MySQL dialect
  - **Spring Data JPA**: For simplified data access layer with repository pattern
  - **Spring Security**: For comprehensive authentication and authorization
  - **HikariCP**: High-performance JDBC connection pooling
  - **jjwt**: Java library for creating and verifying JSON Web Tokens (JWTs)
  - **Maven**: For project build and dependency management

- **Database:**
  - **MySQL (v8.0.39)**: Robust relational database management system
  - **Database-per-Service Pattern**: Separate databases for each microservice:
    - `kaizen_auth`: User authentication and management
    - `kaizen_workout`: Workout tracking and analytics
    - `kaizen_diet`: Diet monitoring and nutrition data

- **DevOps & Tools:**
  - **CORS Configuration**: Cross-origin resource sharing for microservices
  - **JWT Authentication**: Stateless authentication across services
  - **Intelligent API Routing**: Smart request distribution to appropriate services

---

## Project Architecture

This project follows a **microservices architecture** with **Hibernate ORM** and **MySQL databases**, which separates concerns into independent, deployable services. This design enhances scalability, maintainability, and resilience while providing ACID transaction support.

- **`auth-service` (Port `8081`)**:
  - Handles all user-related operations: registration (`/signup`) and login (`/login`)
  - Responsible for validating user credentials and issuing JWTs
  - Uses **Hibernate ORM** with **MySQL** database: `kaizen_auth`
  - Features: User entity mapping, password encryption, JWT token generation

- **`workout-service` (Port `8082`)**:
  - Manages all workout-related data with full CRUD operations
  - Provides RESTful endpoints for workout tracking and analytics
  - **Hibernate ORM** integration with **MySQL** database: `kaizen_workout`
  - Features: Workout entity persistence, user-specific data retrieval, analytics support

- **`diet-service` (Port `8083`)**:
  - Manages all diet-related data and nutrition tracking
  - Provides comprehensive diet management APIs
  - **Hibernate ORM** with **MySQL** database: `kaizen_diet`
  - Features: Diet entry management, nutritional calculations, user-specific filtering

- **`frontend` (Port `5176`)**:
  - Modern React SPA with responsive design and real-time updates
  - Intelligent API routing to appropriate microservices
  - Features: Protected routes, JWT token management, interactive charts
  - Enhanced UX with loading states, success messages, and error handling

### Database Architecture
```
MySQL Server (localhost:3306)
├── kaizen_auth (Auth Service Database)
│   ├── users (User entities with Hibernate mapping)
│   └── user_roles (Role-based access control)
├── kaizen_workout (Workout Service Database)
│   ├── workouts (Workout entities with JPA annotations)
│   └── workout_analytics (Performance metrics)
└── kaizen_diet (Diet Service Database)
    ├── diet_entries (Diet tracking with nutritional data)
    └── nutrition_goals (User dietary objectives)
```

---

## Workflow Definitions

### Authentication Flow

The authentication system is **stateless** and managed via **JWTs** with **enhanced security** and **automatic redirection**.

1.  **User Login**: User enters credentials on the React frontend and submits to `auth-service` at `POST /auth/login`
2.  **Hibernate Authentication**: The `auth-service` uses **Hibernate ORM** to query the `kaizen_auth` MySQL database for user validation
3.  **Token Generation**: Upon successful validation, generates a signed JWT containing user ID and username
4.  **Enhanced Frontend Response**: Frontend receives JWT and stores it in `localStorage` with key `'token'` (fixed from previous `'jwt'` mismatch)
5.  **Automatic Dashboard Redirect**: **NEW**: After successful login, users are automatically redirected to the dashboard with success message
6.  **Protected Route Access**: `ProtectedRoute.jsx` component checks for valid token before allowing access to authenticated pages
7.  **Intelligent API Routing**: Custom `api.js` routing system automatically:
    - Retrieves token from `localStorage`
    - Decodes token to extract user information
    - Adds `X-User-ID` and `X-Username` headers to requests
    - Routes requests to appropriate microservice endpoints

### Enhanced Error Handling & User Experience

1.  **Network Error Management**: Comprehensive error handling for API connectivity issues
2.  **CORS Resolution**: Fixed cross-origin resource sharing configuration for all microservices
3.  **Real-time Feedback**: Success messages and loading states for better user experience
4.  **Responsive Design**: Mobile-first approach with enhanced UI/UX patterns
5.  **Hibernate-powered Backend Authorization**: The backend services (`workout-service`, `diet-service`) read authentication headers and use **Hibernate ORM** to:
    - Associate data with specific users through JPA entity relationships
    - Perform efficient database queries using Hibernate's query optimization
    - Maintain data integrity through ACID transactions

### Data Flow for Services (Enhanced with Hibernate)

1.  **Form Submission**: User completes "Log Workout" or "Track Diet" form with real-time validation
2.  **Intelligent API Call**: Frontend makes `POST` request to appropriate service with automatic routing:
    - `http://localhost:8082/workouts` for workout data
    - `http://localhost:8083/diets` for diet data
    - Authentication headers automatically added via interceptor
3.  **Hibernate Data Persistence**: Backend service processes request:
    - Extracts user information from headers
    - Creates JPA entity objects with proper relationships
    - Uses **Hibernate Session Management** for transaction handling
    - Persists data to dedicated MySQL database
4.  **Real-time Data Fetching**: When user navigates to workout/diet pages:
    - Sends `GET` request to `/workouts/user/{userId}` or `/diets/user/{userId}`
    - **Hibernate Query Optimization** retrieves user-specific data efficiently
    - Uses JPA repository methods for clean data access
5.  **Enhanced UI Updates**: Frontend receives data and:
    - Updates React state with `useState` hooks
    - Triggers automatic re-rendering of tables and charts
    - Displays success messages and loading states
    - Provides real-time visual feedback

---

## Project Structure

```
/
├── backend/
│   ├── auth-service/           # User authentication with Hibernate & MySQL
│   │   ├── src/main/java/com/kaizen/authservice/
│   │   │   ├── config/         # Security, CORS, and Hibernate configuration
│   │   │   ├── controller/     # REST API endpoints
│   │   │   ├── entity/         # JPA entities with Hibernate annotations
│   │   │   ├── repository/     # Spring Data JPA repositories
│   │   │   └── service/        # Business logic layer
│   │   └── src/main/resources/
│   │       └── application.properties  # Hibernate & MySQL configuration
│   ├── workout-service/        # Workout data management
│   │   ├── src/main/java/com/kaizen/workoutservice/
│   │   │   ├── config/         # CORS and database configuration
│   │   │   ├── controller/     # Workout API endpoints
│   │   │   ├── entity/         # Workout JPA entities
│   │   │   └── repository/     # Data access layer
│   │   └── src/main/resources/
│   │       └── application.properties  # Database connection settings
│   └── diet-service/           # Diet tracking service
│       ├── src/main/java/com/kaizen/dietservice/
│       │   ├── config/         # Service configuration
│       │   ├── controller/     # Diet management APIs
│       │   ├── entity/         # Diet data entities
│       │   └── repository/     # Database repositories
│       └── src/main/resources/
│           └── application.properties  # MySQL configuration
│
├── src/                        # React frontend source code
│   ├── api/                    # Axios configuration with intelligent routing
│   │   └── api.js              # API service with authentication interceptors
│   ├── components/             # Reusable UI components
│   │   ├── Navbar.jsx          # Navigation with authentication state
│   │   └── ProtectedRoute.jsx  # Route protection component (FIXED)
│   ├── pages/                  # Main application pages
│   │   ├── Login.jsx           # Enhanced login with dashboard redirect
│   │   ├── Signup.jsx          # User registration
│   │   ├── Dashboard.jsx       # Main dashboard with analytics
│   │   ├── Workout.jsx         # Workout tracking with charts
│   │   ├── Diet.jsx            # Diet management interface
│   │   └── *.css              # Enhanced responsive styling
│   ├── App.jsx                 # Main application component
│   └── main.jsx                # Application entry point
│
├── public/                     # Static assets
├── package.json                # Frontend dependencies and scripts
├── vite.config.js              # Vite configuration
└── README.md                   # Updated project documentation
```

### Key Configuration Files

- **Hibernate Configuration**: Each service has `application.properties` with:
  - MySQL connection parameters
  - Hibernate dialect settings (`org.hibernate.dialect.MySQL8Dialect`)
  - JPA configuration (`spring.jpa.hibernate.ddl-auto=update`)
  - SQL logging enabled for development (`spring.jpa.show-sql=true`)

- **CORS Configuration**: Updated to support frontend on port `5176`
- **JWT Configuration**: Enhanced token management across services

---

## How to Run the Project

### Prerequisites

- **Java 11+** (JDK installed and configured)
- **Apache Maven** (for building Spring Boot services)
- **Node.js & npm** (for React frontend)
- **MySQL Server (v8.0+)** (running on localhost:3306)

### Database Setup

1. **Start MySQL Server**: Ensure MySQL is running on port 3306
2. **Create Databases**: The databases will be automatically created by Hibernate:
   ```sql
   -- Databases created automatically by Hibernate:
   -- kaizen_auth (for user authentication)
   -- kaizen_workout (for workout tracking)
   -- kaizen_diet (for diet management)
   ```
3. **Configure Password**: Update `application.properties` in each service if your MySQL root password differs from the configured one

### Steps to Run

1.  **Clone and Navigate**: 
    ```bash
    git clone <repository-url>
    cd kaizen-fitness-tracker
    ```

2.  **Run Backend Services**: Open three separate terminals and run each microservice:
    
    ```bash
    # Terminal 1: Auth Service (Port 8081)
    cd backend/auth-service
    mvn spring-boot:run

    # Terminal 2: Workout Service (Port 8082)
    cd backend/workout-service
    mvn spring-boot:run

    # Terminal 3: Diet Service (Port 8083)
    cd backend/diet-service
    mvn spring-boot:run
    ```

3.  **Run Frontend**: Open a fourth terminal for the React application:
    
    ```bash
    # Navigate to the root project folder
    npm install
    npm run dev
    ```

4.  **Access the Application**: 
    - Frontend: `http://localhost:5176`
    - Auth Service API: `http://localhost:8081`
    - Workout Service API: `http://localhost:8082`
    - Diet Service API: `http://localhost:8083`

### Verification Steps

1. **Check Services**: Verify all services are running:
   ```bash
   # Check if ports are active
   netstat -ano | findstr ":808"
   ```

2. **Test Database Connection**: 
   ```bash
   mysql -u root -p -e "SHOW DATABASES;"
   # Should show kaizen_auth, kaizen_workout, kaizen_diet
   ```

3. **Test Frontend**: Navigate to login page and create a new account
4. **Test Full Flow**: Login → Dashboard → Add Workout → Add Diet → Verify data persistence

### Troubleshooting

- **Port Conflicts**: Kill any processes using ports 8081-8083 and 5176
- **Database Connection**: Verify MySQL credentials in `application.properties`
- **CORS Issues**: Ensure all services have updated CORS configuration
- **Token Issues**: Clear browser localStorage if experiencing authentication problems

---

## Presentation Guide (for Full Marks)

Here’s a guide to creating an excellent presentation for this project.

### Presentation Goal

Your goal is to demonstrate not just a working application, but also your understanding of the **architecture**, **technology choices**, and **workflows**.

### Key Slides to Include

**Slide 1: Title Slide**
-   Project Title: Kaizen Fitness Tracker
-   Your Name & Student ID
-   Course Name

**Slide 2: Project Overview**
-   **What is it?** A full-stack web application for tracking fitness and diet.
-   **What problem does it solve?** Provides users with a simple, visual way to monitor their health goals.
-   **Key Features**: User authentication, workout logging, diet tracking, data visualization with charts.

**Slide 3: Technology Stack & Architecture Decisions**
-   Create three columns: **Frontend**, **Backend**, and **Database**.
-   **Frontend**: React 18, Vite, Axios, Chart.js, Modern CSS
-   **Backend**: Spring Boot, Hibernate ORM, Spring Security, JWT, Maven
-   **Database**: MySQL 8.0 with database-per-service pattern
-   **Why these choices?**:
     - "React for component-based UI and modern hooks"
     - "Spring Boot + Hibernate for enterprise-grade ORM and transaction management"
     - "MySQL for ACID compliance and relational data integrity"
     - "Microservices for scalability and maintainability"

**Slide 4: Architecture Diagram**
-   **This is the most important slide.**
-   Draw a clear diagram showing:
     - `Frontend (React + Vite)` on port 5176
     - `Auth-Service` with Hibernate ORM on port 8081
     - `Workout-Service` with JPA repositories on port 8082
     - `Diet-Service` with MySQL integration on port 8083
     - Three separate `MySQL Databases`: kaizen_auth, kaizen_workout, kaizen_diet
-   Use arrows to show the flow:
     - Login request from Frontend to Auth-Service
     - JWT response with automatic dashboard redirect
     - API requests (with JWT headers) to Workout/Diet services
     - Hibernate ORM handling database operations
     - Each service with dedicated MySQL database connection

**Slide 5: Enhanced Authentication Flow (JWT + Hibernate)**
-   Explain the complete authentication workflow with recent improvements:
     - User login with credential validation
     - Hibernate-powered user lookup in MySQL database
     - JWT token generation and secure storage
     - **NEW**: Automatic dashboard redirection after successful login
     - **FIXED**: ProtectedRoute token key alignment
-   **Show code snippets** from:
     - `JwtUtils.java` (token generation)
     - `ProtectedRoute.jsx` (fixed token verification)
     - `Login.jsx` (enhanced login with redirect)
-   Explain benefits: **stateless, scalable, secure**

**Slide 6: Hibernate ORM & Data Management**
-   Explain the enhanced data handling with Hibernate ORM:
     - JPA entity mapping with annotations
     - Hibernate Session Management and transaction handling
     - HikariCP connection pooling for performance
     - MySQL dialect optimization
-   **Show code snippets** from:
     - Entity classes with `@Entity`, `@Table`, `@Id` annotations
     - Repository interfaces extending `JpaRepository`
     - `application.properties` with Hibernate configuration
-   **Frontend Integration**: Show how React components interact with backend:
     - `handleSubmit` functions in `Workout.jsx`/`Diet.jsx`
     - `useState` and `useEffect` for state management
     - Real-time UI updates after data persistence

**Slide 7: Database Architecture & Design**
-   Explain the **database-per-service pattern** with MySQL:
     - `kaizen_auth`: User management with secure authentication
     - `kaizen_workout`: Fitness tracking with user relationships  
     - `kaizen_diet`: Nutritional data with user associations
-   **Show database screenshots**:
     - MySQL Workbench/Command Line showing three databases
     - Table structures with foreign key relationships
     - Sample data demonstrating user-specific data isolation
-   **Benefits highlighted**:
     - **Data integrity** through ACID transactions
     - **Service isolation** and independent scaling
     - **Performance optimization** through dedicated connections

**Slide 8: Live Demo - Enhanced User Experience**
-   **Plan your improved demo flow**:
    1.  Start at Login page - show enhanced UI design
    2.  Register a new user - demonstrate validation and feedback
    3.  Login - **highlight automatic dashboard redirection** (new feature)
    4.  Navigate to Workout page - show empty state handling
    5.  Add a workout - demonstrate real-time success messages and table updates
    6.  Add another workout - show Chart.js visualization updating dynamically
    7.  Navigate to Diet page - repeat process showing consistent UX patterns
    8.  **Bonus**: Show responsive design on different screen sizes
    9.  **Backend Demo**: Briefly show MySQL databases with actual data

**Slide 9: Recent Improvements & Problem Solving**
-   **Major Issues Resolved**:
     - "Fixed authentication flow - users now automatically redirect to dashboard"
     - "Resolved CORS configuration for seamless microservice communication" 
     - "Enhanced error handling for better user experience"
     - "Upgraded from MongoDB to MySQL with Hibernate ORM for data integrity"
-   **Technical Challenges Overcome**:
     - ProtectedRoute token key mismatch debugging
     - API connectivity issues and intelligent routing implementation
     - Database migration and ORM configuration optimization
-   **Learning Outcomes**:
     - "Importance of consistent authentication patterns across services"
     - "Benefits of relational databases for complex data relationships"
     - "Value of comprehensive error handling for production applications"

**Slide 10: Future Enhancements & Scalability**
-   **Immediate Improvements**:
     - "Progressive Web App (PWA) capabilities for mobile experience"
     - "Advanced analytics dashboard with trend analysis"
     - "Social features - sharing achievements and challenges with friends"
-   **Technical Scaling**:
     - "Docker containerization for easy deployment"
     - "Cloud deployment on AWS/Azure with managed databases"
     - "Redis caching layer for improved performance"
     - "API Gateway for centralized routing and rate limiting"
-   **Business Features**:
     - "Nutrition API integration for automatic calorie calculation"
     - "Wearable device integration (Fitbit, Apple Watch)"
     - "AI-powered workout and diet recommendations"

**Slide 11: Technical Excellence Demonstrated**
-   **Modern Development Practices**:
     - Microservices architecture with clear separation of concerns
     - Hibernate ORM with proper entity relationships and transaction management
     - JWT-based stateless authentication across services
     - Responsive frontend with modern React patterns
-   **Code Quality**:
     - Comprehensive error handling and user feedback
     - CORS configuration and security best practices
     - Database-per-service pattern for scalability
     - Clean code structure with proper separation of concerns

**Slide 11: Q&A**
-   "Thank you! Any questions?"

### Tips for Scoring Full Marks

-   **Tell a Story**: Don't just list features. Tell the story of how a user interacts with your application.
-   **Focus on "Why"**: Don't just say *what* you did, explain *why* you did it that way (e.g., "I chose microservices because...").
-   **Practice Your Demo**: Make sure your demo is smooth. Have your services running before the presentation starts.
-   **Be Confident**: You built this! Be proud of your work and explain it clearly.

Good luck with your presentation!
