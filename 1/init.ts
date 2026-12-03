import * as fs from 'fs';

const input = fs.readFileSync('input.txt', 'utf-8');
const lines = input.split('\r\n').filter(line => line.trim() !== '');

const counted = lines.reduce((acc, line) => {
  acc[line] = (acc[line] || 0) + 1;
  return acc;
}, {} as Record<string, number>);


// solution 1
const topThree = Array.from(Object.entries(counted)).sort(([, a], [, b]) => b - a).slice(0, 3).map(([Id, ]) => parseInt(Id));
fs.writeFileSync('solution-1.txt', topThree.reduce((acc, id) => acc * id, 1).toString());

// solution 2
const bottomThree = Array.from(Object.entries(counted)).sort(([, a], [, b]) => a - b).slice(0, 3).map(([Id, ]) => parseInt(Id));
fs.writeFileSync('solution-2.txt', bottomThree.reduce((acc, id) => acc * id, 1).toString());