const fs = require('fs');

const file = 'C:\\Users\\kartik\\Downloads\\project1.html';
let content = fs.readFileSync(file, 'utf8');

// The original file uses <a href="#cta-s" class="nav-apply magnetic"><span>Apply 2025</span></a>
let updated = content.replace(/<a href="#cta-s"([^>]*)><span>Apply 2025<\/span><\/a>/g, '<a href="https://christuniversity.in" target="_blank"$1><span>Apply 2025</span></a>');

updated = updated.replace(/<a href="#cta-s" class="btn-g magnetic rvl" style="display:inline-block;text-decoration:none;">Start Application<\/a>/g, '<a href="https://christuniversity.in" target="_blank" class="btn-g magnetic rvl" style="display:inline-block;text-decoration:none;">Start Application</a>');

fs.writeFileSync(file, updated);
console.log('Fixed Apply links in project1.html successfully.');
