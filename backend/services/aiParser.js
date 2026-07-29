const axios = require("axios");

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

async function parseJobEmail(subject, from, body) {
    const prompt = `
You are an AI that analyzes emails.

Return ONLY valid JSON.

Possible statuses:
- Pre Apply
- Applied
- Assessment
- Interview
- Selected
- Rejected
- Unknown

Rules:
- "Pre Apply" = Recruitment/job opening email where the user has NOT applied yet.
- "Applied" = Confirmation that the user applied.
- "Assessment" = Online test, HackerRank, Codility, etc.
- "Interview" = Interview invitation or scheduling.
- "Selected" = Offer, congratulations, selected.
- "Rejected" = Regret or rejection.

Return JSON exactly like this:

{
  "isJobEmail": true,
  "company": "",
  "role": "",
  "status": "",
  "reason": ""
}

Subject:
${subject}

From:
${from}

Body:
${body}
`;

    const response = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",
        {
            model: "openai/gpt-oss-20b:free",
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ]
        },
        {
            headers: {
                Authorization: `Bearer ${OPENROUTER_API_KEY}`,
                "Content-Type": "application/json"
            }
        }
    );

    let content = response.data.choices[0].message.content.trim();

    // Remove markdown fences if the model returns them
    content = content
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(content);
}

module.exports = {
    parseJobEmail
};