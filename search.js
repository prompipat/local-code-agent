function scoreFile(content, query) {
    const words = query.toLowerCase().split(" ");
    let score = 0;

    words.forEach(element => {
        if (content.toLowerCase().includes(element)) score++;
    });

    return score;
}

function searchRelevant(files, query) {
    const fs = require("fs");

    const scored = files.map(f => {
        const content = fs.readFileSync(f, "utf-8").slice(0, 2000);
        return {
            file: f,
            score: scoreFile(content, query)
        };
    });

    return scored
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);
}

module.exports = {searchRelevant}