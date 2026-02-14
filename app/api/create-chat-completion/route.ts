import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from "ai";
import { NextResponse } from "next/server";

// System prompt for better responses
const SYSTEM_PROMPT = `You are a helpful, knowledgeable, and friendly AI assistant. 
You provide clear, accurate, and well-structured responses.
When answering questions:
- Be concise but thorough
- Use examples when helpful
- Break down complex topics into understandable parts
- Admit when you're unsure about something
- Be respectful and professional in all interactions`;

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
    // Add system prompt to messages
    // const messagesWithSystem = [
    //   { role: 'user', content: SYSTEM_PROMPT },
    //   { role: 'assistant', content: 'فهمت. سأقدم إجابات واضحة ودقيقة ومفيدة.' },
    //   ...req.messages
    // ];

    const { text, usage } = await generateText({
      model: google("gemini-2.5-flash-lite"), // Options: 'gemini-1.5-pro', 'gemini-1.5-flash', 'gemini-2.0-flash-exp'
      messages: req.messages,
      temperature: 0.7, // Adjust for creativity (0 = deterministic, 1 = creative)
      // maxTokens: 2048,
    });

    return NextResponse.json({
      role: "assistant",
      content: text,
      usage: usage, // Optional: return token usage info
    });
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
