# Who needs help (DA101)

One flow for a teacher: see which students need help this week, and write to them.
Take-home case study. The course, the people and the data are made up.

## How to open

The page reads `course.json`, and browsers block that when you double-click the file.
So start a small local server in this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 (made for a laptop screen).

## How to run tests

Needs Node.js 18 or newer. No packages to install.

```bash
node --test
```

## Files

- `logic.js` - the rules for who needs help
- `app.js`, `index.html`, `styles.css` - the screens
- `course.json` - the course data (`data/README.md` explains it)

The full README and PROCESS.md come in step 12.
