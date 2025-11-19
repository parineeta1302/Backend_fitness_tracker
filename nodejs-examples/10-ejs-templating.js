// EJS Templating Example
// Install EJS: npm install ejs
const express = require('express');
const app = express();
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  res.render('index', { name: 'Kaizen' });
});

// index.ejs (in 'views' folder):
// <h1>Hello, <%= name %>!</h1>

// Start server
app.listen(3001, () => console.log('EJS app running on port 3001'));
