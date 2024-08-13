import { useState } from "react";
import CodeEditor from "@uiw/react-textarea-code-editor";

interface CodePromptInputProps {
  code: string;
  setCode: (code: string) => void;
  prompt: string;
  setPrompt: (prompt: string) => void;
}

export default function CodePromptInput({
  code,
  setCode,
  prompt,
  setPrompt,
}: CodePromptInputProps) {
  const [activeTab, setActiveTab] = useState("code");

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Input</h2>
      <p className="text-sm font-light text-gray-900 mb-4">
        Add in your example code to generate documentation. You can also
        customize your documentation prompt.
      </p>
      <div className="flex mb-4">
        <button
          className={`px-4 py-2 rounded-tl-md rounded-bl-md ${
            activeTab === "code"
              ? "bg-purple-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("code")}
        >
          Code
        </button>
        <button
          className={`px-4 py-2 rounded-tr-md rounded-br-md ${
            activeTab === "prompt"
              ? "bg-purple-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("prompt")}
        >
          Prompt
        </button>
      </div>
      <div className="bg-gray-100 p-4 rounded-md h-80 resize">
        {activeTab === "code" ? (
          <div className="h-full overflow-auto rounded-md">
            <CodeEditor
              value={code}
              language="typescript"
              placeholder="Enter your example code here."
              onChange={(evn) => setCode(evn.target.value)}
              padding={15}
              style={{
                fontSize: 14,
                color: "#4a5568",
                backgroundColor: "#ffffff",
                fontFamily:
                  "ui-monospace,SFMono-Regular,SF Mono,Consolas,Liberation Mono,Menlo,monospace",
                minHeight: "100%",
              }}
            />
          </div>
        ) : (
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your custom prompt here..."
            className="w-full h-full p-2 bg-white rounded-md font-mono text-sm text-gray-700 resize-none p-4"
          />
        )}
      </div>
    </div>
  );
}
