#!/usr/bin/env node

/**
 * Quick test script to verify the API is working
 * Run with: node test-api.js
 */

const http = require('http');

const BASE_URL = 'http://localhost:3000';
let authToken = '';

// Helper function to make HTTP requests
function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      }
    };

    if (authToken) {
      options.headers['Authorization'] = `Bearer ${authToken}`;
    }

    const req = http.request(url, options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            data: JSON.parse(body)
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            data: body
          });
        }
      });
    });

    req.on('error', reject);
    
    if (data) {
      req.write(JSON.stringify(data));
    }
    
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Testing Finance API...\n');

  try {
    // Test 1: Health check
    console.log('1️⃣  Testing health endpoint...');
    const health = await makeRequest('GET', '/health');
    console.log(`   Status: ${health.status}`);
    console.log(`   Response: ${JSON.stringify(health.data)}\n`);

    // Test 2: Login with default admin
    console.log('2️⃣  Testing login...');
    const login = await makeRequest('POST', '/api/auth/login', {
      email: 'admin@example.com',
      password: 'admin123'
    });
    console.log(`   Status: ${login.status}`);
    if (login.data.success) {
      authToken = login.data.data.token;
      console.log(`   ✓ Login successful!`);
      console.log(`   Token: ${authToken.substring(0, 20)}...\n`);
    } else {
      console.log(`   ✗ Login failed: ${JSON.stringify(login.data)}\n`);
      return;
    }

    // Test 3: Get dashboard summary
    console.log('3️⃣  Testing dashboard summary...');
    const summary = await makeRequest('GET', '/api/dashboard/summary');
    console.log(`   Status: ${summary.status}`);
    console.log(`   Data: ${JSON.stringify(summary.data, null, 2)}\n`);

    // Test 4: Create a test record
    console.log('4️⃣  Testing record creation...');
    const record = await makeRequest('POST', '/api/records', {
      amount: 100.50,
      type: 'expense',
      category: 'food',
      date: new Date().toISOString().split('T')[0],
      notes: 'Test record from API test script'
    });
    console.log(`   Status: ${record.status}`);
    console.log(`   Response: ${JSON.stringify(record.data, null, 2)}\n`);

    // Test 5: List records
    console.log('5️⃣  Testing record listing...');
    const records = await makeRequest('GET', '/api/records?limit=5');
    console.log(`   Status: ${records.status}`);
    if (records.data.success) {
      console.log(`   ✓ Found ${records.data.data.pagination.total} total records`);
      console.log(`   ✓ Retrieved ${records.data.data.records.length} records\n`);
    }

    console.log('✅ All tests completed!\n');
    console.log('Default credentials:');
    console.log('  Email: admin@example.com');
    console.log('  Password: admin123\n');

  } catch (error) {
    console.error('❌ Error running tests:', error.message);
    console.log('\nMake sure the server is running on port 3000');
    console.log('Run: npm start\n');
  }
}

runTests();
