const axios = require("axios")

async function ask(prompt) {
    try {
        const res = await axios.post("http://localhost:11434/api/generate", {
            model: "qwen2.5-coder:7b",
            prompt,
            stream: true
        },
        {
            headers: {
                "Content-Type": "application/json"
            }
        }
    );

        // console.log("RAW:", res.data);
        return res.data.response;
    }
    catch (err) {
        console.error("OLLAMA ERROR:", err.message);
        return "ERROR: cannot reach model";
    }
}

module.exports = {ask}