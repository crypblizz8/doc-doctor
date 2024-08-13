"use client";

import CodePromptInput from "../components/CodePromptInput";
import ReadmeOutput from "../components/ReadmeOutput";
// import Head from "next/head";

import React, { useState } from "react";

const defaultPrompt = `Analyze the following code and create a detailed README.md with the following sections:
1. Project Title
2. Description
3. Installation
4. Usage
5. API Reference (if applicable)
6. Contributing Guidelines
7. License
`;

export default function Home() {
  const [code, setCode] = useState("");
  const [readme, setReadme] = useState("");
  const [prompt, setPrompt] = useState(defaultPrompt);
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
        body: JSON.stringify({ code, prompt }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate README");
      }

      const data = await response.json();
      console.log("data", data);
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
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-white p-8">
      {/* <Head>
        <script
          defer
          data-domain="docdoctor.io"
          src="https://plausible.io/js/script.js"
        />
      </Head> */}
      <header className="flex justify-between items-center mb-8">
        <div className="flex items-center">
          <span className="text-purple-600 text-4xl mr-2">💊</span>
          <h1 className="text-3xl font-bold text-gray-900">Doc Doctor</h1>
        </div>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* <CodeInput code={code} setCode={setCode} /> */}
        <CodePromptInput
          code={code}
          setCode={setCode}
          prompt={prompt}
          setPrompt={setPrompt}
        />
        <ReadmeOutput readme={readme} />
      </main>

      <div className="flex justify-center mt-8">
        <button
          className={`px-6 py-3 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors ${
            isLoading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          onClick={generateReadme}
          disabled={isLoading}
        >
          {isLoading ? (
            <div className="flex items-center">
              <svg
                className="animate-spin h-5 w-5 mr-3 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Generating...
            </div>
          ) : (
            "Generate README"
          )}
        </button>
      </div>
      <footer className="mt-8 text-center text-gray-600">
        Created by{" "}
        <a
          href="https://twitter.com/crypblizz"
          target="_blank"
          rel="noopener noreferrer"
          className="text-grey-600 underline"
        >
          Tom Terado / crypblizz (X)
        </a>
      </footer>
    </div>
  );
}
