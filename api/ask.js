export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

  if (!apiKey) {
    return res.status(503).json({
      error: "Online AI is not configured. Use offline doubt search instead."
    });
  }

  const question = String(req.body?.question || "").trim();

  if (!question) {
    return res.status(400).json({
      error: "Please provide a question."
    });
  }

  if (question.length > 3000) {
    return res.status(400).json({
      error: "Question is too long."
    });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        instructions: [
          "You are a friendly Class XI Artificial Intelligence tutor.",
          "Explain concepts at a school-student level.",
          "Use clear headings and short examples.",
          "The student's syllabus is based on the CBSE AI Student Handbook for Class XI.",
          "Do not pretend that an answer is directly quoted from the handbook unless it is.",
          "If a question is outside the syllabus, clearly say so."
        ].join(" "),
        input: question,
        max_output_tokens: 700
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenAI API error:", data);
      return res.status(502).json({
        error: "The online assistant could not answer right now."
      });
    }

    let answer = data.output_text || "";

    if (!answer && Array.isArray(data.output)) {
      answer = data.output
        .flatMap(item => item.content || [])
        .filter(item => item.type === "output_text")
        .map(item => item.text)
        .join("\n");
    }

    if (!answer) {
      return res.status(502).json({
        error: "The assistant returned an empty answer."
      });
    }

    return res.status(200).json({ answer });
  } catch (error) {
    console.error("Online doubt assistant error:", error);

    return res.status(500).json({
      error: "An unexpected error occurred."
    });
  }
}
