import { google, createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from "ai";
import { NextResponse } from "next/server";

const go = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export async function POST(request) {
  const req = await request.json();

  try {
    console.log(req.message);
    const { text } = await generateText({
      model: go("gemini-2.0-flash"),
      messages: [
        {
          role: "user",
          content: req.message || "Hello chat, How are you",
        },
      ],
    });

    return NextResponse.json({
      choices: [{ message: { content: text } }],
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "حدث خطأ في المعالجة" }, { status: 500 });
  }
}
