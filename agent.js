const SYSTEM_PROMPT = `
You are an AI coding agent.

You can use tools:

1. readFile(path)
2. writeFile(path, content)
3. runCommand(command)

Rules:
- ALWAYS respond with valid JSON only
- Do not wrap the JSON in markdown fences
- Use exactly one action per step
- If the task is complete, respond with action "finish"

Format:
{
  "thought": "...",
  "action": "readFile | writeFile | runCommand | finish",
  "input": "..."
}
`;

const { ask } = require("./ollama");
const tools = require("./tools");

function extractJson(text) {
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch (_) {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return null;

    try {
      return JSON.parse(match[0]);
    } catch (_) {
      return null;
    }
  }
}

async function runAgent(task, files = [], searchRelevant) {
  let history = "";
  const maxSteps = 5;
  const relevantFiles =
    typeof searchRelevant === "function" && files.length
      ? searchRelevant(files, task)
      : [];

  const fileContext = relevantFiles.length
    ? relevantFiles
        .map((item) => `- ${item.file}\n${tools.readFile(item.file)}`)
        .join("\n\n")
    : "No extra file context available.";

  for (let step = 0; step < maxSteps; step++) {
    const prompt = `
${SYSTEM_PROMPT}

Task: ${task}

Relevant file context:
${fileContext}

History:
${history}
`;

    const res = await ask(prompt);
    const action = extractJson(res);

    if (!action) {
      history += "\nModel output invalid JSON\n";
      continue;
    }

    console.log("Step:", action);

    if (action.action === "finish") {
      return action.input;
    }

    let result = "";

    try {
      if (action.action === "readFile") {
        result = tools.readFile(action.input);
      } else if (action.action === "writeFile") {
        const [path, content] = String(action.input).split("|||");
        result = tools.writeFile(path, content);
      } else if (action.action === "runCommand") {
        result = await tools.runCommand(action.input);
      } else {
        result = `ERROR: unknown action ${action.action}`;
      }
    } catch (err) {
      result = "ERROR: " + err.message;
    }

    history += `
Step ${step}
Action: ${action.action}
Input: ${action.input}
Result:
${result}
`;
  }

  return "Max steps reached";
}

module.exports = { runAgent };
