import { useState } from "react";
import { marked } from "marked";

interface ReadmeOutputProps {
  readme: string;
}

export default function ReadmeOutput({ readme }: ReadmeOutputProps) {
  const [activeTab, setActiveTab] = useState("markdown");
  const [copyStatus, setCopyStatus] = useState("Copy");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(readme);
    setCopyStatus("Copied");
    setTimeout(() => {
      setCopyStatus("Copy");
    }, 1000);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Generated Documentation
      </h2>
      <div className="flex mb-4">
        <button
          className={`px-4 py-2 rounded-tl-md rounded-bl-md ${
            activeTab === "markdown"
              ? "bg-purple-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("markdown")}
        >
          Markdown
        </button>
        <button
          className={`px-4 py-2 rounded-tr-md rounded-br-md ${
            activeTab === "preview"
              ? "bg-purple-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("preview")}
        >
          Preview
        </button>
      </div>
      <div className="bg-gray-100 p-4 rounded-md h-80 overflow-auto">
        {activeTab === "markdown" ? (
          <pre className="font-mono text-sm whitespace-pre-wrap text-gray-800">
            {readme}
          </pre>
        ) : (
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: marked(readme) }}
          />
        )}
      </div>
      <button
        className="mt-4 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
        onClick={copyToClipboard}
      >
        📋 {copyStatus}
      </button>
    </div>
  );
}
