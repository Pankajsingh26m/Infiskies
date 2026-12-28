const fs = require('fs');
const https = require('https');

https.get('https://www.rentonmap.com', (res) => {
    fs.writeFileSync('headers.txt', JSON.stringify(res.headers, null, 2), 'utf8');
    console.log("Headers saved to headers.txt");
}).on('error', (e) => {
    console.error(e);
});
