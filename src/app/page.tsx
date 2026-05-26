"use client";

import { useState } from "react";
import { PromptInput } from "@/components/PromptInput";
import { Wizard } from "@/components/Wizard";
import { Artifact } from "@/components/Artifact";
import { Sidebar } from "lucide-react";

type AppState = "landing" | "workspace";

export default function Home() {
  const [state, setState] = useState<AppState>("landing");
  const [isLoading, setIsLoading] = useState(false);
  const [structuredPrompt, setStructuredPrompt] = useState("");
  const [questions, setQuestions] = useState([]);
  const [improvedPrompt, setImprovedPrompt] = useState("");
  const [debugData, setDebugData] = useState<any>(null);
  const [showDebug, setShowDebug] = useState(false);
  const [oracleError, setOracleError] = useState<string | null>(null);

  const handleInitialSubmit = async (text: string) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/transform/architect", {
        method: "POST",
        body: JSON.stringify({ userDescription: text }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      setStructuredPrompt(data.structuredPrompt);
      setQuestions(data.refinementQuestions ?? []);
      setOracleError(data.oracleError ?? null);
      setDebugData(data.debug);
      setState("workspace");
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Check your API keys.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefine = async (answers: Record<string, any>) => {
    setIsLoading(true);
    setImprovedPrompt(""); // Clear previous
    try {
      const res = await fetch("/api/transform/refine", {
        method: "POST",
        body: JSON.stringify({ structuredPrompt, userAnswers: answers }),
        headers: { "Content-Type": "application/json" },
      });
      
      if (!res.ok || !res.body) throw new Error("Failed to refine");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        // The Vercel AI SDK data stream format prefixes parts with codes (e.g. '0:"text"')
        // For simplicity in this demo, we'll just extract the text parts
        const lines = chunk.split("\n");
        for (const line of lines) {
          if (line.startsWith('0:')) {
            const content = line.slice(3, -1).replace(/\\n/g, "\n").replace(/\\"/g, '"');
            setImprovedPrompt((prev) => prev + content);
          }
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (state === "landing") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a]">
        <PromptInput onSubmit={handleInitialSubmit} isLoading={isLoading} />
      </main>
    );
  }

  return (
    <div className="flex h-screen w-screen bg-[#0a0a0a] overflow-hidden">
      {/* Sidebar Mock */}
      <div className="w-16 flex-shrink-0 border-r border-[#1a1a1a] flex flex-col items-center py-6 gap-8">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-black font-bold">
          C
        </div>
        <div className="flex flex-col gap-6">
          <Sidebar className="w-6 h-6 text-gray-500 cursor-pointer hover:text-white transition-colors" />
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Debug Toggle */}
        <button 
          onClick={() => setShowDebug(!showDebug)}
          className="absolute top-4 right-4 z-50 px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] uppercase tracking-widest rounded hover:bg-yellow-500/20 transition-all font-mono"
        >
          {showDebug ? "Close Trace" : "View Intelligence Trace"}
        </button>

        {/* Debug Panel */}
        {showDebug && debugData && (
          <div className="absolute inset-y-0 right-0 w-[600px] bg-[#050505] border-l border-yellow-500/20 z-40 p-10 overflow-y-auto animate-in slide-in-from-right duration-300 shadow-2xl font-mono">
            <h3 className="text-yellow-500 text-[10px] font-bold mb-8 tracking-[0.2em] uppercase">Full Execution Trace</h3>
            <div className="space-y-12 pb-20">
              {debugData.trace.map((step: any, i: number) => (
                <div key={i} className="space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="text-yellow-500/20 text-xs">0{i+1}</span>
                    <h4 className="text-white text-[10px] font-bold uppercase tracking-widest">{step.phase}</h4>
                  </div>
                  
                  <div className="space-y-4 pl-6 border-l border-[#111]">
                    <div>
                      <p className="text-[#333] text-[9px] uppercase tracking-widest mb-2 font-bold">System Role</p>
                      <div className="bg-[#080808] p-3 rounded border border-[#111]">
                        <pre className="text-[10px] text-gray-500 whitespace-pre-wrap leading-relaxed italic">
                          {step.system}
                        </pre>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-[#333] text-[9px] uppercase tracking-widest mb-2 font-bold">User Prompt</p>
                      <p className="text-white text-[11px] leading-relaxed">
                        {step.user}
                      </p>
                    </div>

                    <div>
                      <p className="text-[#333] text-[9px] uppercase tracking-widest mb-2 font-bold">Agent Output</p>
                      <div className="bg-[#0a0a0a] p-4 rounded border border-[#1a1a1a]">
                        <pre className="text-[10px] text-yellow-500/80 whitespace-pre-wrap leading-relaxed">
                          {typeof step.output === 'string' ? step.output : JSON.stringify(step.output, null, 2)}
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Left: Wizard */}
        <div className="w-[400px] flex-shrink-0">
          <Wizard 
            questions={questions} 
            onRefine={handleRefine} 
            isLoading={isLoading}
            oracleError={oracleError}
          />
        </div>

        {/* Right: Artifact */}
        <div className="flex-1">
          <Artifact 
            content={improvedPrompt || structuredPrompt} 
            isStreaming={isLoading && !!improvedPrompt}
          />
        </div>
      </div>
    </div>
  );
}
