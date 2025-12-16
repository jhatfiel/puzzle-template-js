import Puzzle from '../Puzzle.js';
Puzzle.debug();

let sum = 0;
for (let i=0; i<Puzzle.lines.length; i++) {
  const line = Puzzle.lines[i];
  sum += Number(line) + (Puzzle.isSample ? 0 : 1000000);
}

console.log(`Sum: ${sum}`);


/* Example output */
/*
@@@@@@@@@@ DATAFILE: sample.txt @@@@@@@@@@ (SAMPLE MODE!!!!!!)
8
13
21
@@@@@@@@@@      END: sample.txt @@@@@@@@@@ (SAMPLE MODE!!!!!!)
Sum: 42



⏱️  Time: 1.10 ms
*/