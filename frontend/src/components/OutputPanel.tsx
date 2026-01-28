import React from 'react';
import { Terminal, Clock, CheckCircle, XCircle } from 'lucide-react';

interface OutputPanelProps {
  output: string;
  isRunning: boolean;
  error?: string;
}

const OutputPanel: React.FC<OutputPanelProps> = ({ output, isRunning, error }) => {
  return (
    <div className="h-full flex flex-col bg-[hsl(var(--editor-bg))] rounded-lg overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-card/50">
        <Terminal className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm font-medium">Output</span>
        {isRunning && (
          <span className="flex items-center gap-1 text-xs text-warning ml-auto">
            <Clock className="w-3 h-3 animate-spin" />
            Running...
          </span>
        )}
      </div>
      <div className="flex-1 p-4 font-mono text-sm overflow-auto scrollbar-thin">
        {isRunning ? (
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span>Executing code...</span>
          </div>
        ) : error ? (
          <div className="text-destructive whitespace-pre-wrap">{error}</div>
        ) : output ? (
          <pre className="text-foreground whitespace-pre-wrap">{output}</pre>
        ) : (
          <span className="text-muted-foreground">
            Click "Run" to execute your code
          </span>
        )}
      </div>
    </div>
  );
};

export default OutputPanel;
