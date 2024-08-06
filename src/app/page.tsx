"use client";

import { useState } from "react";
import CodeInput from "../components/CodeInput";
import ReadmeOutput from "../components/ReadmeOutput";

export default function Home() {
  const [code, setCode] = useState("");
  const [readme, setReadme] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const generateReadme = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await fetch("/api/generate-readme", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate README");
      }

      const data = await response.json();
      setReadme(data.readme);
    } catch (err) {
      setError(
        "An error occurred while generating the README. Please try again."
      );
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4">
      <main className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">
          README Generator
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <CodeInput code={code} setCode={setCode} />
          <ReadmeOutput readme={readme} />
        </div>
        {error && <p className="text-red-500 mt-4">{error}</p>}
        <button
          className={`mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors ${
            isLoading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          onClick={generateReadme}
          disabled={isLoading}
        >
          {isLoading ? "Generating..." : "Generate README"}
        </button>
      </main>
    </div>
  );
}
