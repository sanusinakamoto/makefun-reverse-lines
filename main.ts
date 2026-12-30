import { readFileSync } from 'fs';
const path = process.argv[2];
const data = readFileSync(path, 'utf8');
if (data.length === 0) process.exit(0);
const lines = data.split('\n');
if (lines[lines.length - 1] === '') lines.pop();
process.stdout.write(lines.reverse().join('\n') + '\n');

// entry
