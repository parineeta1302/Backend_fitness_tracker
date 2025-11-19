// Express.js Basics: RESTful API Example
const express = require('express');
const app = express();
app.use(express.json());

// Routing
app.get('/', (req, res) => res.send('Hello from Express!'));

// RESTful endpoint
app.post('/api/data', (req, res) => {
  res.json({ received: req.body });
});

// Middleware example
app.use((req, res, next) => {
  console.log('Request received:', req.method, req.url);
  next();
});

// Start server
app.listen(3000, () => console.log('Server running on port 3000'));
