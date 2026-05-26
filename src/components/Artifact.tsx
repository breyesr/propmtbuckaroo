"use client";

import { Copy, Check } from "lucide-react";
import { useState } from "react";

import ReactMarkdown from "react-markdown";

interface ArtifactProps {
  content: string;
  isStreaming?: boolean;
}

export function Artifact({ content, isStreaming }: ArtifactProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#111] relative overflow-hidden">
      <div className="flex-1 overflow-y-auto p-12 scroll-smooth">
        <div className="max-w-3xl mx-auto prose prose-invert prose-pre:bg-[#1a1a1a] prose-pre:border prose-pre:border-[#333]">
          <ReactMarkdown className="text-gray-300 leading-relaxed text-[15px]">
            {content}
          </ReactMarkdown>
          {isStreaming && (
            <div className="inline-block w-2 h-5 ml-1 bg-white/50 animate-pulse align-middle" />
          )}
        </div>
      </div>

      <div className="absolute bottom-8 right-8">
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-6 py-3 bg-[#1a1a1a] border border-[#333] rounded-full text-sm font-medium text-white hover:bg-[#222] transition-all shadow-2xl"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-green-400" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Prompt
            </>
          )}
        </button>
      </div>
    </div>
  );
}
