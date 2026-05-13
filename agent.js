const SYSTEM_PROMPT = `
You are an AI coding agent.

You can use tools:

1. readFile(path)
2. writeFile(path, content)
3. runCommand(command)

Rules:
- ALWAYS respond in JSON
- No explanation outside JSON

Format:
{
"thought": "...",
"action": "readFile | writeFile | runCommand | finish",
"input": "..."
}
`;

const { ask } = require("./ollama");
const tools = require("./tools");

async function runAgent(task) {
  let history = "";
  let maxSteps = 5;

  for (let step = 0; step < maxSteps; step++) {

    const prompt = `
${SYSTEM_PROMPT}

Task: ${task}

History:
${history}
`;

    let res = await ask(prompt);

    // 🔥 กัน model ตอบมั่ว
    let action;
    try {
      action = JSON.parse(res);
    } catch (e) {
      history += "\nModel output invalid JSON\n";
      continue;
    }

    console.log("🤖 Step:", action);

    if (action.action === "finish") {
      return action.input;
    }

    let result = "";

    try {
      if (action.action === "readFile") {
        result = tools.readFile(action.input);
      } else if (action.action === "writeFile") {
        const [path, content] = action.input.split("|||");
        result = tools.writeFile(path, content);
      } else if (action.action === "runCommand") {
        result = await tools.runCommand(action.input);
      }
    } catch (err) {
      result = "ERROR: " + err.message;
    }

    // ส่งผลลัพธ์กลับให้ AI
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