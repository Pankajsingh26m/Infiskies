const fs = require('fs');
const pdf = require('pdf-parse');

const file = "C:\\Users\\Deepak Kishor Bhatt\\Desktop\\InfiSkies Icons and images\\New folder\\Architectural Framework for a Dynamic and Interactive Portfolio Integration for InfiSkies.pdf";
let dataBuffer = fs.readFileSync(file);

pdf(dataBuffer).then(function (data) {
    fs.writeFileSync('pdf_content.txt', data.text, 'utf8');
    console.log("PDF parsed successfully.");
}).catch(err => {
    console.error(err);
});
