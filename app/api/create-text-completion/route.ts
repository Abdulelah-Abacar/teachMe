import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from "ai";
import { NextResponse } from "next/server";

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export async function POST(request) {
  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    return NextResponse.json(
      {
        error: "يرجى التأكد من إضافتك ال API_KEY الخاص بك ومن صلاحيته!",
      },
      {
        status: 500,
      }
    );
  }

  const req = await request.json();

  try {
    const { text } = await generateText({
      model: google("gemini-2.5-flash-lite"), // Options: 'gemini-1.5-pro', 'gemini-1.5-flash', 'gemini-2.0-flash-exp'
      prompt: req.prompt,
      temperature: 0,
      // maxTokens: 200,
    });

    return NextResponse.json(text);
  } catch (error) {
    console.error(`Error with Google AI API request:`, error);

    // Handle authentication errors
    if (
      error.message?.includes("API key") ||
      error.message?.includes("authentication")
    ) {
      return NextResponse.json(
        {
          error: "يرجى التأكد من إضافتك ال API_KEY الخاص بك ومن صلاحيته!",
        },
        {
          status: 401,
        }
      );
    }

    // Handle rate limit errors
    if (
      error.message?.includes("429") ||
      error.message?.includes("rate limit") ||
      error.message?.includes("quota")
    ) {
      return NextResponse.json(
        {
          error:
            "حدث خطأ في الاستجابة من الخادم بسبب أنك قمت بأكثر من طلب خلال فترة زمنية قصيرة، يرجى الانتظار قليلًا ومن ثم المحاولة مرة أخرى!",
        },
        { status: 429 }
      );
    }

    // Handle content filtering errors (Google AI specific)
    if (
      error.message?.includes("SAFETY") ||
      error.message?.includes("blocked")
    ) {
      return NextResponse.json(
        {
          error: "تم حظر المحتوى بسبب سياسات السلامة. يرجى إعادة صياغة طلبك.",
        },
        { status: 400 }
      );
    }

    // Generic error
    return NextResponse.json(
      {
        error: "هنالك مشكلة في الخادم، نرجو المحاولة لاحقًا!",
      },
      { status: 500 }
    );
  }
}
