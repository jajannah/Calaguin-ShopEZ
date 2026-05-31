const http = require('http');

// Helper to send HTTP requests using Node standard libraries
const makeRequest = (options, postData = null) => {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ statusCode: res.statusCode, body: parsed });
        } catch (e) {
          resolve({ statusCode: res.statusCode, rawBody: data });
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (postData) {
      req.write(JSON.stringify(postData));
    }
    req.end();
  });
};

const runTests = async () => {
  const PORT = process.env.PORT || 5000;
  console.log(`========================================`);
  console.log(`SHOPEZ BACKEND API INTEGRATION TESTER`);
  console.log(`Connecting to: http://localhost:${PORT}`);
  console.log(`========================================\n`);

  // Test 1: Welcome endpoint
  try {
    const res = await makeRequest({
      hostname: '127.0.0.1',
      port: PORT,
      path: '/api',
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    console.log(`[TEST 1] GET /api - Root status check:`);
    console.log(`  - Status Code: ${res.statusCode} (Expected: 200)`);
    console.log(`  - Message: ${res.body?.message}`);
    console.log(`  - Result: ${res.statusCode === 200 ? 'SUCCESS ✅' : 'FAIL ❌'}\n`);
  } catch (err) {
    console.error(`[TEST 1] FAILED: Server is likely offline. Start the server via 'npm run dev'.\n`);
  }

  // Test 2: Public Product Catalog
  try {
    const res = await makeRequest({
      hostname: '127.0.0.1',
      port: PORT,
      path: '/api/products',
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    console.log(`[TEST 2] GET /api/products - Catalog query:`);
    console.log(`  - Status Code: ${res.statusCode} (Expected: 200)`);
    console.log(`  - Items Found: ${res.body?.count}`);
    console.log(`  - Result: ${res.statusCode === 200 ? 'SUCCESS ✅' : 'FAIL ❌'}\n`);
  } catch (err) {
    console.error(`[TEST 2] FAILED: Catalog query error.\n`);
  }

  // Test 3: Incorrect authentication
  try {
    const res = await makeRequest({
      hostname: '127.0.0.1',
      port: PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, {
      email: 'wrong@email.com',
      password: 'invalidPassword123'
    });
    console.log(`[TEST 3] POST /api/auth/login - Invalid verification test:`);
    console.log(`  - Status Code: ${res.statusCode} (Expected: 401)`);
    console.log(`  - Message: ${res.body?.message}`);
    console.log(`  - Result: ${res.statusCode === 401 ? 'SUCCESS ✅' : 'FAIL ❌'}\n`);
  } catch (err) {
    console.error(`[TEST 3] FAILED: Error checking invalid login security route.\n`);
  }

  // Test 4: Admin panels gate blocks normal users
  try {
    const res = await makeRequest({
      hostname: '127.0.0.1',
      port: PORT,
      path: '/api/admin/dashboard',
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    console.log(`[TEST 4] GET /api/admin/dashboard - Role security checks:`);
    console.log(`  - Status Code: ${res.statusCode} (Expected: 401 - Unauthenticated)`);
    console.log(`  - Message: ${res.body?.message}`);
    console.log(`  - Result: ${res.statusCode === 401 ? 'SUCCESS ✅' : 'FAIL ❌'}\n`);
  } catch (err) {
    console.error(`[TEST 4] FAILED: Error validating security dashboard gate.\n`);
  }

  console.log(`========================================`);
  console.log(`INTEGRATION TESTS RUN COMPLETED.`);
  console.log(`========================================`);
};

runTests();
