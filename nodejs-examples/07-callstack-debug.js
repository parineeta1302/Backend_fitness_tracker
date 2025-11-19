// Call Stack and Debugging Example
function a() { b(); }
function b() { c(); }
function c() { throw new Error('Stack trace demo'); }

a();
// Run with: node 07-callstack-debug.js
// Use: node inspect 07-callstack-debug.js for debugging
// Or set breakpoints in VS Code
