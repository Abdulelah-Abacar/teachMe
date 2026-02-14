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

  try {
    const formData = await request.formData();
    const audio_file = formData.get("file");

    // Convert file to base64
    const arrayBuffer = await audio_file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Audio = buffer.toString("base64");

    // Determine MIME type
    const mimeType = audio_file.type || "audio/mp3";

    // Use Gemini with audio input for transcription
    const { text } = await generateText({
      model: google("gemini-2.5-flash-lite"), // gemini-1.5-pro also supports audio
      messages: [
        {
          role: "user",
          content: [
            {
              type: "file",
              data: base64Audio,
              mimeType: mimeType,
            },
            {
              type: "text",
              text: "Please transcribe the audio in this file. Provide only the transcription text without any additional commentary.",
            },
          ],
        },
      ],
      temperature: 0, // For accurate transcription
    });

    return NextResponse.json({
      text: text.trim(),
      language: "en", // Gemini auto-detects language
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

    // Handle unsupported file type errors
    if (error.message?.includes("mime") || error.message?.includes("format")) {
      return NextResponse.json(
        {
          error: "نوع الملف غير مدعوم. يرجى استخدام ملف صوتي صالح.",
        },
        { status: 400 }
      );
    }

    // Handle content filtering errors
    if (
      error.message?.includes("SAFETY") ||
      error.message?.includes("blocked")
    ) {
      return NextResponse.json(
        {
          error: "تم حظر المحتوى بسبب سياسات السلامة.",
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
