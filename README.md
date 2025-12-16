# JS Puzzle Template

Put each puzzle in its own directory, labeled with a number (such as the `example`). This will correspond with data files under `data/example/*.txt`.

`F5` / `CTRL-F5` to debug/run current puzle (select `Launch Puzzle` the first time, this configuration is defined in `launch.json`)
- This configuration will prompt you for a file that is in the matching `data` directory and remember it between executions.
- For nested folders (like `2025/01/example.js`) you need to make a change to launch.json - open it and find the commented out line, replace the `fromFolder` line with that one

Alternatively, just run `node src/example/example.js sample.txt` from the command line.

# Data Directory
- Folder paths should match the path of the src directory
- This should be a submodule with private visiblity if you don't want the data to be shared in your public repo (due to the puzzle owner's preferences)
