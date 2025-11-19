// Data Handling and Error Handling Example
const fs = require('fs');

try {
  const data = fs.readFileSync('data.json', 'utf-8');
  const obj = JSON.parse(data);
  console.log(obj);
} catch (err) {
  console.error('Error reading or parsing file:', err);
}

// Async error handling
fs.readFile('data.json', 'utf-8', (err, data) => {
  if (err) {
    console.error('Async error:', err);
    return;
  }
  try {
    const obj = JSON.parse(data);
    console.log(obj);
  } catch (e) {
    console.error('JSON parse error:', e);
  }
});
