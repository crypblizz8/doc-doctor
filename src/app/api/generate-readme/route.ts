import { NextResponse } from "next/server";

const defaultPrompt = `Analyze the following code and create a detailed README.md with the following sections:
1. Project Title
2. Description
3. Installation
4. Usage
5. API Reference (if applicable)
6. Contributing Guidelines
7. License
8. Contact Information`;

export async function POST(request: Request) {
  try {
    const { code, prompt = defaultPrompt } = await request.json();

    if (!code) {
      return NextResponse.json({ error: "Code is required" }, { status: 400 });
    }

    const fullPrompt = `${prompt}\n\nCode:\n${code}`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [{ role: "user", content: fullPrompt }],
          temperature: 0.7,
          max_tokens: 1000,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Groq API error:", errorData);
      return NextResponse.json(
        { error: "Failed to generate README" },
        { status: 500 }
      );
    }

    const data = await response.json();
    const generatedReadme = data.choices[0].message.content;

    return NextResponse.json({ readme: generatedReadme });
  } catch (error) {
    console.error("Error in generate-readme API route:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
