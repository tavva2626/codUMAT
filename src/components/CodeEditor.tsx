import React from 'react';

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  language: string;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ code, onChange, language }) => {
  const lineNumbers = code.split('\n').map((_, i) => i + 1);

  return (
    <div className="code-editor h-full flex overflow-hidden">
      <div className="px-4 py-4 text-muted-foreground text-right select-none border-r border-border/50 bg-[hsl(var(--editor-bg))]">
        {lineNumbers.map((num) => (
          <div key={num} className="leading-6 text-xs">
            {num}
          </div>
        ))}
      </div>
      <textarea
        value={code}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 bg-transparent text-foreground resize-none outline-none p-4 font-mono text-sm leading-6 scrollbar-thin"
        spellCheck={false}
        placeholder={`// Write your ${language} code here...`}
      />
    </div>
  );
};

export default CodeEditor;
