"use client";

import { useState, useEffect } from "react";
import { useDataStore } from "../../store/useDataStore";

interface AIResponse {
  insight?: string;
  chartType?: string;
  x?: string;
  y?: string;
}

export default function ChatBox() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState<AIResponse | null>(null);
  const [mounted, setMounted] = useState(false);

  const setChartConfig = useDataStore((state) => state.setChartConfig);
  const data = useDataStore((state) => state.data);

  // ✅ Fix hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const askAI = async () => {
    try {
      console.log("🚀 API CALL STARTED");

      const res = await fetch("/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          data: data || [],
        }),
      });

      console.log("📡 STATUS:", res.status);

      const text = await res.text();
      console.log("📦 RAW RESPONSE:", text);

      // ✅ SAFE JSON EXTRACTOR
      const extractJSON = (text: string) => {
  try {
    // 1. Find ALL JSON-like blocks
    const matches = text.match(/\{[\s\S]*?\}/g);

    if (!matches) return null;

    // 2. Try each match until one works
    for (const m of matches) {
      try {
        return JSON.parse(m);
      } catch (e) {
        continue;
      }
    }

    return null;
  } catch (err) {
    console.error("❌ Parse error:", err);
    return null;
  }
};

      const json = extractJSON(text);

      console.log("✅ PARSED JSON:", json);

      if (!json) return;

      setResponse(json);
      setChartConfig(json);
    } catch (err) {
      console.error("❌ ERROR:", err);
    }
  };

  // ✅ Prevent hydration mismatch
  if (!mounted) return <div>Loading...</div>;

  return (
    <div className="space-y-2">
      <input
        type="text"
        placeholder="Ask about your data..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="border p-2 w-full"
      />

      <button
        onClick={askAI}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Ask AI
      </button>

      {response && (
        <div className="mt-2 p-2 border">
          <p>
            <strong>Insight:</strong>{" "}
            {response.insight || "Processing..."}
          </p>
        </div>
      )}
    </div>
  );
}