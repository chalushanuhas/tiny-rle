import { globSync, readFileSync, writeFileSync } from 'node:fs';
const file = globSync('/input/*')[0];
writeFileSync(file.replace(/in/g, 'out'), readFileSync(file, 'utf8').replace(/\d+\n|(.)\1*/g, (file, n) => n?file.length + n:''))