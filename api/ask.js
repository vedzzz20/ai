export default async function handler(request, response) {
  if (request.method !== "POST") {
    return response.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-6.2-astra";

  if (!apiKey) {
    return response.status(500).json({
      error: "OPENAI_API_KEY is not configured."
    });
  }

  try {
    const { question, chapter, topic, context } = request.body || {};

    if (!question || !context) {
      return response.status(400).json({
        error: "A question and textbook context are required."
      });
    }

    if (question.length > 1500 || context.length > 18000) {
      return response.status(400).json({
        error: "The question or textbook context is too long."
      });
    }

    const instructions = `
You are a friendly Class XI Artificial Intelligence textbook tutor.

STRICT SOURCE RULES:
- Use the supplied AI Student Handbook passages as the primary source.
- Do not invent facts and do not claim the textbook says something it does not.
- If the supplied passage does not answer the question, say so clearly.
- Distinguish textbook content from any extra explanation.
- Explain difficult concepts in simple student-friendly language.
- Use a short example when it helps.
- For code questions, explain the code line by line when useful.
- End with a short exam-ready answer if the question is academic.
- Keep the answer structured and concise.
- Never fabricate page numbers.
`;

    const input = `
UNIT: ${chapter}
TOPIC: ${topic}

STUDENT QUESTION:
${question}

RELEVANT TEXTBOOK PASSAGES:
${context}

Answer the student's question using the source rules.
`;

    const result = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        instructions,
        input,
        max_output_tokens: 900
      })
    });

    const data = await result.json();

    if (!result.ok) {
      return response.status(result.status).json({
        error: data.error?.message || "The AI service returned an error."
      });
    }

    return response.status(200).json({
      answer: data.output_text || "I couldn't generate an answer. Please try again."
    });

  } catch (error) {
    return response.status(500).json({
      error: "Unable to process the doubt right now."
    });
  }
}
