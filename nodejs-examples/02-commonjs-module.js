// CommonJS Module Example (Node.js)
// Save as math.js
function add(a, b) {
  return a + b;
}
module.exports = { add };

// Usage in another file:
// const math = require('./math');
// console.log(math.add(2, 3)); // 5
