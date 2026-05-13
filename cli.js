const readline = require("readline")
const { getAllFiles } = require("./indexer")
const { searchRelevant } = require("./search")
const { runAgent } = require("./agent")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const files = getAllFiles(process.cwd());

console.log("Smart Code Agent Ready!!");

rl.on("line", async (input) => {
    const res = await runAgent(input, files, searchRelevant);
    console.log("\n:", res);
})