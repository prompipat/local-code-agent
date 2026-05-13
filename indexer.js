const fs = require("fs")
const path = require("path")

function getAllFiles(dir, ext = [".js",".ts",".json"]) {
    let results = [];

    fs.readdirSync(dir).forEach(file => {
        const full = path.join(dir, file);
        const stat = fs.statSync(full);

        if (stat.isDirectory() && file !== "node_modules") {
            results = results.concat(getAllFiles(full, ext));
        }
        else {
            if (ext.includes(path.extname(file))) {
                results.push(full);
            }
        }
    });

    return results
}

module.exports = {getAllFiles};