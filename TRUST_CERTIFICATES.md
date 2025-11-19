# 🔐 How to Fix "Signup Failed" / Network Errors

If you are seeing "Signup Failed" or "Network Error" when trying to login or register, it is because your browser is blocking the connection to the backend server.

This happens because we are using **Self-Signed SSL Certificates** for development (HTTPS), and browsers do not trust them by default.

## 🚀 The Fix (Do this once)

You need to manually tell your browser to trust the backend servers.

1.  **Open a new tab** in your browser.
2.  **Visit the Auth Service:**
    *   Go to: [https://localhost:8081/auth/test](https://localhost:8081/auth/test)
    *   You will see a warning: "Your connection is not private" or "Potential Security Risk".
    *   Click **Advanced**.
    *   Click **Proceed to localhost (unsafe)**.
    *   You should see a white page or a 404/401 error. This is GOOD. It means the browser now accepts the connection.

3.  **Visit the Workout Service:**
    *   Go to: [https://localhost:8082/api/workouts](https://localhost:8082/api/workouts)
    *   Click **Advanced** -> **Proceed to localhost (unsafe)**.

4.  **Visit the Diet Service:**
    *   Go to: [https://localhost:8083/api/diets](https://localhost:8083/api/diets)
    *   Click **Advanced** -> **Proceed to localhost (unsafe)**.

## ✅ Verify

Go back to the main application tab (http://localhost:5174) and try to **Signup** or **Login** again. It should work now!
