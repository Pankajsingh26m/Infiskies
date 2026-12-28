const fs = require('fs');
const cheerio = require('cheerio');

const html = fs.readFileSync('C:/Users/Deepak Kishor Bhatt/.gemini/antigravity/brain/055cf9c3-180f-4704-8e44-2332e7e3f533/.system_generated/steps/150/content.md', 'utf-8');
const $ = cheerio.load(html);

const projects = [];
$('section').each((i, section) => {
  const category = $(section).find('h2').first().text().trim();
  
  $(section).find('.group.block').each((j, card) => {
    const title = $(card).find('h3').text().trim();
    const description = $(card).find('p').text().trim();
    const url = $(card).find('a[target="_blank"]').attr('href');
    
    if (title) {
      projects.push({ category, title, description, url });
    }
  });
});

console.log(JSON.stringify(projects, null, 2));
