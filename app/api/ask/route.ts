import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing GROQ_API_KEY" },
        { status: 500 }
      );
    }

    const { question, data } = await req.json();

    const prompt = `
You are a data analyst.

You MUST analyze dataset columns carefully and choose correct fields.

Dataset:
${JSON.stringify(data?.slice?.(0, 10) || [])}

Task:
1. Identify available column names
2. Choose best x-axis (categorical column)
3. Choose best y-axis (numeric column)
4. If unsure, infer logically from values (DO NOT return "unknown")
5. Always return valid JSON only

Return format:
{
  "chartType": "bar",
  "x": "city",
  "y": "population",
  "insight": "short explanation"
}
`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
          temperature: 0.3,
        }),
      }
    );

    const result = await response.json();

    console.log("🔥 GROQ RESPONSE:", result);

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "Groq API failed",
          details: result,
        },
        { status: 500 }
      );
    }

    const text = result?.choices?.[0]?.message?.content || "{}";

    let parsed;

    try {
      parsed = JSON.parse(text);
    } catch (e) {
      return NextResponse.json({
        chartType: "bar",
        x: "unknown",
        y: "unknown",
        insight: text,
      });
    }

    return NextResponse.json(parsed);
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}