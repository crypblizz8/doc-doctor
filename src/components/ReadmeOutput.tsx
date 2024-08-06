import { useState } from "react";
import { marked } from "marked";

interface ReadmeOutputProps {
  readme: string;
}

export default function ReadmeOutput({ readme }: ReadmeOutputProps) {
  const [activeTab, setActiveTab] = useState("markdown");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(readme);
    // You might want to add a visual feedback for successful copy
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h2 className="text-xl font-semibold mb-2">Generated README</h2>
      <div className="flex mb-2">
        <button
          className={`px-4 py-2 ${
            activeTab === "markdown" ? "bg-gray-700" : "bg-gray-600"
          } rounded-t`}
          onClick={() => setActiveTab("markdown")}
        >
          Markdown
        </button>
        <button
          className={`px-4 py-2 ${
            activeTab === "preview" ? "bg-gray-700" : "bg-gray-600"
          } rounded-t ml-2`}
          onClick={() => setActiveTab("preview")}
        >
          Preview
        </button>
      </div>
      <div className="bg-gray-700 p-4 rounded-md border border-transparent h-96 overflow-auto">
        {activeTab === "markdown" ? (
          <pre className="font-mono text-sm whitespace-pre-wrap">{readme}</pre>
        ) : (
          <div
            className="prose prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: marked(readme) }}
          />
        )}
      </div>
      <button
        className="mt-2 px-4 py-2 bg-gray-600 rounded hover:bg-gray-500 transition-colors"
        onClick={copyToClipboard}
      >
        📋 Copy
      </button>
    </div>
  );
}
