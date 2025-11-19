// File Handling Example
const fs = require('fs');

// Write to a file
fs.writeFileSync('example.txt', 'Hello, file!');

// Read from a file
const content = fs.readFileSync('example.txt', 'utf-8');
console.log(content);
