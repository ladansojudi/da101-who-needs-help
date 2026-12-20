#!/bin/bash
# Double-click to open the prototype: starts a small local server in this folder and opens the page.
cd "$(dirname "$0")"
(sleep 1; open "http://localhost:8000/") &
echo "DA101 is running at http://localhost:8000  — keep this window open. Close it to stop."
python3 -m http.server 8000
