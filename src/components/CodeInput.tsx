import dynamic from "next/dynamic";

const CodeEditor = dynamic(
  () => import("@uiw/react-textarea-code-editor").then((mod) => mod.default),
  { ssr: false }
);

interface CodeInputProps {
  code: string;
  setCode: (code: string) => void;
}

export default function CodeInput({ code, setCode }: CodeInputProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 flex flex-col h-[600px]">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Paste Your Code
      </h2>
      <div className="flex-grow overflow-hidden">
        <CodeEditor
          value={code}
          language="typescript"
          placeholder="Enter your TypeScript code here."
          onChange={(evn) => setCode(evn.target.value)}
          padding={15}
          style={{
            fontSize: 12,
            backgroundColor: "white",
            fontFamily:
              "ui-monospace,SFMono-Regular,SF Mono,Consolas,Liberation Mono,Menlo,monospace",
            height: "100%",
            overflow: "auto",
            color: "#1a202c",
          }}
          className="w-full h-full bg-white text-gray-800 p-4 rounded-md border border-gray-300"
        />
      </div>
    </div>
  );
}
