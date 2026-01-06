# AlfredsApp

A simple, beautiful TypeScript todo application with local storage persistence.

## Features

- ✅ Add, complete, and delete todos
- 🔍 Filter todos by All, Active, or Completed
- 💾 Automatic local storage persistence
- 🎨 Modern, responsive UI
- 📱 Mobile-friendly design

## Setup

1. Install dependencies:
```bash
npm install
```

2. Build the TypeScript code:
```bash
npm run build
```

3. Start a local server:
```bash
npm run serve
```

The app will open in your browser at `http://localhost:8080`

## Development

To watch for changes and automatically rebuild:
```bash
npm run watch
```

## Project Structure

```
AlfredsApp/
├── src/
│   ├── index.ts      # Main entry point
│   ├── TodoApp.ts    # Todo application logic
│   └── types.ts      # TypeScript type definitions
├── dist/             # Compiled JavaScript (generated)
├── index.html        # HTML structure
├── styles.css        # Styling
├── package.json      # Dependencies and scripts
└── tsconfig.json     # TypeScript configuration
```

## Usage

1. Type a todo item in the input field and click "Add" or press Enter
2. Click the checkbox to mark a todo as completed
3. Use the filter buttons to view All, Active, or Completed todos
4. Click "Delete" to remove a todo
5. Click "Clear Completed" to remove all completed todos at once

Your todos are automatically saved to local storage and will persist between sessions.
