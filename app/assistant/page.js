"use client";

import { useState } from "react";
import Link from "next/link";

const suggestions = [
  "What is the Nexlevr internship?",
  "How do I submit my quests?",
  "Where should I upload my projects?",
  "Do I need to share my work on social media?"
];

export default function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hey there! 👋 I'm the Nexlevr Internship Helper. Ask me anything about your internship, quests, submissions or projects!"
    }
  ]);
  const [loading, setLoading] = useState(false);

  async function sendMessage(value) {
    const userQuestion = value.trim();

    if (!userQuestion || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userQuestion }
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question: userQuestion })
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer || "Sorry, something went wrong."
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Unable to connect. Please try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-16">
        <Link href="/" className="text-2xl font-black tracking-tight">
          NEXLEVR<span className="text-lime-400">.</span>
        </Link>

        <span className="text-sm text-gray-400">
          Internship AI Helper
        </span>
      </nav>

      <section className="mx-auto max-w-4xl px-5 py-12">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-lime-400 text-3xl text-black">
            ✦
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-lime-400">
            Your Internship Companion
          </p>

          <h1 className="text-4xl font-black md:text-5xl">
            How can I <span className="text-lime-400">help you?</span>
          </h1>

          <p className="mt-4 text-gray-400">
            Ask questions about your Nexlevr internship and quests.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#111722] p-5 shadow-2xl md:p-8">
          <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lime-400 font-bold text-black">
              N
            </div>

            <div>
              <h2 className="font-bold">Nexlevr Helper</h2>
              <p className="text-xs text-lime-400">
                FAQ-powered assistant
              </p>
            </div>

            <span className="ml-auto flex items-center gap-2 text-xs text-gray-400">
              <span className="h-2 w-2 rounded-full bg-lime-400" />
              Online
            </span>
          </div>

          <div className="flex min-h-[300px] flex-col gap-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[90%] rounded-2xl px-5 py-4 text-sm leading-7 ${
                  message.role === "user"
                    ? "self-end bg-lime-400 text-black"
                    : "self-start border border-white/10 bg-[#1a2331] text-gray-200"
                }`}
              >
                {message.text}
              </div>
            ))}

            {loading && (
              <div className="self-start rounded-2xl bg-[#1a2331] px-5 py-4 text-sm text-lime-400">
                Searching internship FAQs...
              </div>
            )}
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="mb-4 text-xs font-semibold text-gray-400">
              SUGGESTED QUESTIONS
            </p>

            <div className="mb-6 flex flex-wrap gap-2">
              {suggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={loading}
                  onClick={() => sendMessage(item)}
                  className="rounded-full border border-white/10 px-4 py-2 text-xs text-gray-300 transition hover:border-lime-400 hover:text-lime-400 disabled:opacity-50"
                >
                  {item}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(question);
              }}
              className="flex gap-3"
            >
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask me anything about your internship..."
                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#080b12] px-4 py-4 text-sm text-white outline-none focus:border-lime-400"
              />

              <button
                type="submit"
                disabled={loading || !question.trim()}
                className="rounded-xl bg-lime-400 px-6 font-bold text-black transition hover:bg-lime-300 disabled:opacity-50"
              >
                Send →
              </button>
            </form>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-gray-500">
          Answers are based on the Nexlevr internship FAQ.
        </p>
      </section>
    </main>
  );
}