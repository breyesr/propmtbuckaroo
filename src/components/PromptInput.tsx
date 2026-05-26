"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";

interface PromptInputProps {
  onSubmit: (text: string) => void;
  isLoading: boolean;
}

export function PromptInput({ onSubmit, isLoading }: PromptInputProps) {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSubmit(text);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full max-w-3xl mx-auto px-4">
      <h1 className="text-4xl font-bold mb-8 text-white tracking-tight">
        What are we building today?
      </h1>
      <form onSubmit={handleSubmit} className="w-full relative group">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your lazy prompt here..."
          className="w-full bg-[#1a1a1a] border border-[#333] rounded-2xl p-6 pr-16 text-lg text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-all resize-none min-h-[160px] shadow-2xl"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />
        <button
          type="submit"
          disabled={isLoading || !text.trim()}
          className="absolute bottom-4 right-4 p-3 bg-white text-black rounded-xl hover:bg-gray-200 disabled:opacity-50 disabled:hover:bg-white transition-all shadow-lg"
        >
          {isLoading ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <Send className="w-6 h-6" />
          )}
        </button>
      </form>
      <p className="mt-4 text-gray-500 text-sm">
        Press Enter to submit, Shift + Enter for new line
      </p>
    </div>
  );
}
