const { exec } = require("child_process");
const fs = require("fs");

function readFile(path) {
  return fs.readFileSync(path, "utf-8").slice(0, 2000);
}

function writeFile(path, content) {
  fs.writeFileSync(path, content);
  return "File written";
}

function runCommand(cmd) {
  return new Promise((resolve) => {
    exec(cmd, (err, stdout, stderr) => {
      resolve(stdout || stderr || err?.message);
    });
  });
}

module.exports = { readFile, writeFile, runCommand };