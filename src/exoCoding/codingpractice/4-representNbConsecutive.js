const lines = require('fs').readFileSync(0, 'utf8').split('\n');
const n = parseInt(lines[0]);

let result = '';
for (let i = 1; i <= n; i++) {
    result += i;
}
console.log(result);