// Reverse every line of stdin (code points), one output line per input line.
const fs = require('fs');
const input = fs.readFileSync(0, 'utf8');
if (input.length > 0) {
  const body = input.endsWith('\n') ? input.slice(0, -1) : input;
  const out = body.split('\n').map((line) => [...line].reverse().join(''));
  console.log(out.join('\n'));
}
