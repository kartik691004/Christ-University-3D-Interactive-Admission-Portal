const fs = require('fs');
const file = 'C:\\Users\\kartik\\Downloads\\project1.html';
let content = fs.readFileSync(file, 'utf8');

// The original file uses spaces inside HTML comments like: < !-- HERO -->
let updated = content.replace(/<\s+!--/g, '<!--');

fs.writeFileSync(file, updated);
console.log('Fixed all HTML comments to hide them from the screen.');
