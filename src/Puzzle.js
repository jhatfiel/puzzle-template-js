import fs from 'fs';
import path from 'path';

let hooked = false;
export var lines = [];
export var isSample = false;
const entryDir = path.dirname(path.resolve(process.argv[1]));
const dataFile = process.argv[2];
if (!dataFile) throw new Error('No input file provided (e.g. sample.txt)');
if (dataFile.toLowerCase().includes('sample')) isSample = true;
console.debug(`@@@@@@@@@@ DATAFILE: ${dataFile} @@@@@@@@@@${isSample?' (SAMPLE MODE!!!!!!)':''}`);

const dataDir = entryDir.replace(
  `${path.sep}src${path.sep}`,
  `${path.sep}data${path.sep}`
);

if (dataDir === entryDir) throw new Error('Could not map entry directory to data directory');

const dataFilePath = path.join(dataDir, dataFile);

if (!fs.existsSync(dataFilePath)) throw new Error(`Data file not found: [${dataFilePath}]`);

const raw = fs.readFileSync(dataFilePath, 'utf8');
lines = raw.split(/\r?\n/);
  // .map(l => l.trim()) // this can cause problems with some puzzles...
  // .filter(l => l.length > 0); // this can cause problems with some puzzles...

if (!hooked) {
  hooked = true;
  let startTime = process.hrtime.bigint();
  process.on('exit', () => {
    const end = process.hrtime.bigint();
    const ms = Number(end-startTime)/1e6;
    console.log(`\n\n\n⏱️  Time: ${ms.toFixed(2)} ms`);
  })
}

export function debug() {
  console.debug(raw);
  console.debug(`@@@@@@@@@@      END: ${dataFile} @@@@@@@@@@${isSample?' (SAMPLE MODE!!!!!!)':''}`);
}

export default {
  lines,
  isSample,
  debug
};