# Kaizen Fitness Tracker - Project Summary
**Use this document to generate your Project Report and Presentation (PPT).**

## 1. Project Overview
**Project Name:** Kaizen Fitness Tracker
**Description:** A comprehensive web-based application designed to help users track their fitness journey. "Kaizen" (Japanese for continuous improvement) reflects the app's goal of helping users improve their health day by day through monitoring workouts and diet.
**Architecture:** Microservices Architecture (Java Spring Boot + React).

## 2. Technology Stack
### Frontend
*   **Framework:** React.js (Vite build tool)
*   **Styling:** CSS3 (Custom responsive design)
*   **Visualization:** Chart.js (react-chartjs-2) for progress graphs
*   **HTTP Client:** Axios (with interceptors for JWT handling)
*   **Routing:** React Router DOM

### Backend (Microservices)
*   **Framework:** Java Spring Boot (v2.7.x)
*   **Build Tool:** Maven
*   **Security:** Spring Security, JWT (JSON Web Tokens), BCrypt Hashing
*   **Database:** MySQL (Relational Database)
*   **Caching:** Redis (Architecture ready, currently disabled for dev simplicity)

## 3. Microservices Breakdown
The backend is split into three distinct services running on different ports:

1.  **Auth Service (Port 8081)**
    *   **Responsibility:** User registration, Login, JWT Token generation, Role management (User/Admin).
    *   **Database:** `kaizen_auth`
    *   **Key Endpoints:** `/auth/signup`, `/auth/login`, `/auth/admin/*`

2.  **Workout Service (Port 8082)**
    *   **Responsibility:** Logging exercises, calculating total calories burned, retrieving workout history.
    *   **Database:** `kaizen_workout`
    *   **Key Endpoints:** `/workouts`, `/workouts/user/{id}`

3.  **Diet Service (Port 8083)**
    *   **Responsibility:** Logging meals, tracking macros (Protein, Carbs, Fat), monitoring weight changes.
    *   **Database:** `kaizen_diet`
    *   **Key Endpoints:** `/diets`, `/diets/user/{id}`

## 4. Key Features
*   **Secure Authentication:** Users can sign up and log in securely. Sessions are managed via JWT tokens stored in LocalStorage.
*   **Role-Based Access Control (RBAC):**
    *   **User:** Can track their own data.
    *   **Admin:** Has access to a special dashboard to view all users and login audit logs.
*   **Workout Management:** Users can log workout types (Cardio, Strength, etc.), duration, and steps.
*   **Diet & Macro Tracking:** Users can log daily calorie intake and macronutrients.
*   **Visual Analytics:**
    *   Line charts for weight trends over time.
    *   Doughnut charts for macronutrient distribution.
    *   Bar charts for workout frequency.
*   **Admin Dashboard:** A dedicated interface for administrators to monitor system usage and security events.

## 5. Database Schema (Key Tables)
*   **Users Table:** `id`, `username`, `email`, `password` (hashed), `roles`.
*   **Login_Audit Table:** `id`, `username`, `login_time`, `status` (SUCCESS/FAILURE), `ip_address`.
*   **Workouts Table:** `id`, `user_id`, `type`, `duration`, `calories_burned`, `steps`, `date`.
*   **Diets Table:** `id`, `user_id`, `calories`, `protein`, `carbs`, `fat`, `weight`, `date`.

## 6. System Flow
1.  **User Login:** Frontend sends credentials to Auth Service -> Returns JWT.
2.  **Data Request:** Frontend requests Workout/Diet data -> Attaches JWT in Header.
3.  **Verification:** Services verify JWT signature.
4.  **Response:** JSON data is returned and rendered by React components.

## 7. Future Enhancements (For Conclusion)
*   Enable Redis caching for faster data retrieval.
*   Add social features (friend challenges).
*   Mobile application development (React Native).
*   AI-based workout recommendations.
