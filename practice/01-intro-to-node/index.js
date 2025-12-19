const fs = require('fs');

// Blocking , synchronouns way 
const textIn = fs.readFileSync('../../1-node-farm/final/txt/input.txt', 'utf-8');
console.log(textIn);

const textOut = `This is what we know about the avocado: ${textIn}. \nCreated on ${Date.now()}`;
fs.writeFileSync('../../1-node-farm/final/txt/output.txt', textOut);
console.log('File written!');

