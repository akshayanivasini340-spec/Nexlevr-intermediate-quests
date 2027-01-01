import { NextResponse } from "next/server";
import faqs from "../../../data/internship-faq.json";

export async function POST(request) {
  try {
    const { question } = await request.json();

    if (!question || !question.trim()) {
      return NextResponse.json(
        { success: false, answer: "Please enter a question." },
        { status: 400 }
      );
    }

    const words = question
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .split(/\s+/)
      .filter((word) => word.length > 2);

    let bestMatch = null;
    let bestScore = 0;

    for (const faq of faqs) {
      const content = `${faq.question} ${faq.answer}`.toLowerCase();
      const score = words.filter((word) => content.includes(word)).length;

      if (score > bestScore) {
        bestScore = score;
        bestMatch = faq;
      }
    }

    if (!bestMatch || bestScore === 0) {
      return NextResponse.json({
        success: true,
        answer:
          "Sorry, I couldn't find an answer in the internship FAQ. Please check your official Nexlevr dashboard for more information."
      });
    }

    return NextResponse.json({
      success: true,
      answer: bestMatch.answer
    });
  } catch {
    return NextResponse.json(
      { success: false, answer: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
