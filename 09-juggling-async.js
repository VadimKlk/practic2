const http = require('http');
const urls = [process.argv[2], process.argv[3], process.argv[4]];
const results = [];
let count = 0;

function printResults() {
  for (let i = 0; i < 3; i++) {
    console.log(results[i]);
  }
}

function httpGet(index) {
  http.get(urls[index], (response) => {
    response.setEncoding('utf8');
    let rawData = '';
    response.on('data', (chunk) => { rawData += chunk; });
    response.on('end', () => {
      results[index] = rawData;
      count++;
      if (count === 3) {
        printResults();
      }
    });
  });
}

for (let i = 0; i < 3; i++) {
  httpGet(i);
}