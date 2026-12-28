const https = require('https');
const fs = require('fs');

const cssUrl = 'https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&display=swap';

https.get(cssUrl, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1'
  }
}, (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    const urls = [...data.matchAll(/url\(([^)]+)\)/g)].map(m => m[1]);
    console.log(urls);
    // download them
    urls.forEach((url, i) => {
      const name = i === 0 ? 'Merriweather-Regular.ttf' : 'Merriweather-Bold.ttf';
      https.get(url, (fontRes) => {
        const file = fs.createWriteStream('./public/fonts/' + name);
        fontRes.pipe(file);
        file.on('finish', () => console.log('Downloaded', name));
      });
    });
  });
});
