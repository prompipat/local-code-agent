# Smart Code Agent

Smart Code Agent is a small Node.js CLI experiment that turns Ollama into a local coding assistant. It can inspect your project files, look for relevant source, read and write files, and run shell commands through a simple tool loop.

## What It Does

- Scans the current project for `.js`, `.ts`, and `.json` files
- Uses a lightweight file-ranking search to find relevant context
- Sends tasks to a local Ollama model
- Supports these agent actions:
  - `readFile`
  - `writeFile`
  - `runCommand`
  - `finish`

## Requirements

- Node.js
- Ollama running locally on `http://localhost:11434`
- A model available in Ollama, configured in the code as `qwen2.5-coder:7b`

## Installation

```bash
npm install
```

## Running The CLI

Start Ollama first, then run:

```bash
node cli.js
```

After it starts, type a task into the terminal and press Enter. The agent will try to respond using the available tools.

## Project Structure

- `cli.js` - terminal entry point
- `agent.js` - main agent loop and tool execution
- `ollama.js` - Ollama API client
- `indexer.js` - recursive file collector
- `search.js` - simple relevance scoring for files
- `tools.js` - file and command helpers

## Notes

- This project is intentionally minimal and experimental.
- The agent expects JSON responses from the model.
- File reads and writes are direct, so use caution when giving it tasks in important directories.

## License

ISC
