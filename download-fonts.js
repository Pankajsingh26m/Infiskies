const https = require('https');
const fs = require('fs');
const path = require('path');

const fontsDir = path.join(__dirname, 'public', 'fonts');
if (!fs.existsSync(fontsDir)) {
  fs.mkdirSync(fontsDir, { recursive: true });
}

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

(async () => {
  try {
    console.log('Downloading Merriweather...');
    await download('https://raw.githubusercontent.com/google/fonts/main/ofl/merriweather/Merriweather-Bold.ttf', path.join(fontsDir, 'Merriweather-Bold.ttf'));
    await download('https://raw.githubusercontent.com/google/fonts/main/ofl/merriweather/Merriweather-Regular.ttf', path.join(fontsDir, 'Merriweather-Regular.ttf'));
    console.log('Fonts downloaded successfully.');
  } catch (err) {
    console.error('Error downloading fonts:', err);
  }
})();
