import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const fs = require('fs');
const pdf = require('pdf-parse');

let dataBuffer = fs.readFileSync(process.argv[2]);
let fn = typeof pdf === 'function' ? pdf : (pdf.default || pdf.pdf);

fn(dataBuffer).then(function(data) {
    console.log(data.text);
}).catch(function(err) {
    console.error("Error reading PDF:", err);
});
