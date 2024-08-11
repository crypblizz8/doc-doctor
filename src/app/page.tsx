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
        {/* <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-colors duration-200 ease-in-out"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.48 0-.237-.009-.866-.014-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.376.202 2.393.1 2.646.64.698 1.028 1.591 1.028 2.682 0 3.841-2.337 4.687-4.565 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z"
            />
          </svg>
          GitHub Repo
        </a> */}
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
