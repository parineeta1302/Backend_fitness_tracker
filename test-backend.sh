#!/bin/bash
# Diagnostic script to test backend connectivity

echo "Testing Backend Services..."
echo ""

echo "1. Testing Auth Service (8081):"
curl -k -X GET https://localhost:8081/auth/test 2>/dev/null || echo "❌ Connection failed"
echo ""

echo "2. Testing if MySQL is running:"
mysql -u root -p -e "SELECT 1;" 2>/dev/null && echo "✅ MySQL connected" || echo "❌ MySQL not running"
echo ""

echo "3. Checking users table:"
mysql -u root -p -e "USE kaizen_auth; SELECT COUNT(*) as total_users FROM users;" 2>/dev/null
echo ""

echo "4. Testing Signup via Curl (HTTPS):"
curl -k -X POST https://localhost:8081/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser001","email":"test001@test.com","password":"Test@12345"}' \
  2>/dev/null | jq . || echo "❌ Signup failed"
echo ""

echo "All tests complete!"
