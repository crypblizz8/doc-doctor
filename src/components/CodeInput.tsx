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
    <div className="bg-gray-800 p-4 rounded-lg flex flex-col h-[600px]">
      <h2 className="text-xl font-semibold mb-2">Input Your Code</h2>
      <div className="flex-grow overflow-hidden">
        <CodeEditor
          value={code}
          language="typescript"
          placeholder="Enter your TypeScript code here."
          onChange={(evn) => setCode(evn.target.value)}
          padding={15}
          style={{
            fontSize: 12,
            backgroundColor: "#1f2937",
            fontFamily:
              "ui-monospace,SFMono-Regular,SF Mono,Consolas,Liberation Mono,Menlo,monospace",
            height: "100%",
            overflow: "auto",
          }}
        />
      </div>
    </div>
  );
}
