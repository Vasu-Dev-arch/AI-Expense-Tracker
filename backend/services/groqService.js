const OpenAI = require("openai");

// Defer hard failure when GROQ_API_KEY is unset so non-AI routes can still boot.
const groq = new OpenAI({
	apiKey: process.env.GROQ_API_KEY || "missing-groq-api-key",
	baseURL: "https://api.groq.com/openai/v1",
});

module.exports = groq;