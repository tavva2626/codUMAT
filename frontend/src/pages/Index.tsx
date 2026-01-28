import React, { useState } from 'react';
import { Play, RotateCcw, Download, Copy, Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import CodeEditor from '@/components/CodeEditor';
import LanguageSelector from '@/components/LanguageSelector';
import OutputPanel from '@/components/OutputPanel';
import { languages, defaultCode } from '@/data/languages';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

import { executeUserCode, executeWithPiston, parseInput } from '@/utils/executionUtils';

const Index: React.FC = () => {
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(defaultCode.javascript);
  const [output, setOutput] = useState('');
  const [customInput, setCustomInput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleLanguageChange = (newLang: string) => {
    setLanguage(newLang);
    setCode(defaultCode[newLang] || '');
    setOutput('');
    setError(undefined);
  };

  const runCode = async () => {
    setIsRunning(true);
    setError(undefined);
    setOutput('');

    // Simulate execution delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    try {
      if (language === 'javascript' || language === 'typescript') {
        try {
          // Parse inputs properly for local execution
          const inputs = customInput ? parseInput(customInput) : [];
          const { result, logs } = executeUserCode(code, inputs);
          let outputStr = logs.join('\n');
          if (result !== undefined) {
            const resultStr = typeof result === 'object' ? JSON.stringify(result) : String(result);
            if (outputStr) outputStr += '\n';
            outputStr += `Return: ${resultStr}`;
          }
          setOutput(outputStr || 'Code executed successfully (no output)');
        } catch (e: any) {
          setError(e.message);
        }
      } else {
        // Pass customInput as stdin (split by newline) for basic scripts
        // OR as arguments if parsed successfully?

        // Piston wrapper expects inputs as array of lines/arguments.
        // For simple input() calls, splitting by newline is correct.
        // For argument passing, parseInput logic is better.
        // Given ambiguity, let's treat it as stdin lines primarily for Index page.
        // But if parseInput is needed, users can type JS Objects.

        // Pass raw customInput string as stdin
        const { output: pistonOutput, error: pistonError } = await executeWithPiston(language, code, customInput);
        if (pistonError) {
          setError(pistonError);
        } else {
          setOutput(pistonOutput);
        }
      }
    } catch (e: any) {
      setError(e.message);
    }

    setIsRunning(false);
  };

  const resetCode = () => {
    setCode(defaultCode[language] || '');
    setOutput('');
    setError(undefined);
  };

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    toast({ title: 'Code copied to clipboard!' });
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadCode = () => {
    const lang = languages.find((l) => l.id === language);
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code.${lang?.extension || 'txt'}`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: 'Code downloaded!' });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 p-4 md:p-6">
        <div className="max-w-[1920px] mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">
              <span className="gradient-text">Online Code Compiler</span>
            </h1>
            <p className="text-muted-foreground">
              Write, compile, and run code in 10+ programming languages
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[calc(100vh-220px)] min-h-[500px]">
            {/* Editor Panel (Left Column) */}
            <div className="flex flex-col bg-card rounded-xl border border-border overflow-hidden h-full">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <LanguageSelector value={language} onChange={handleLanguageChange} />
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={copyCode}>
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={downloadCode}>
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={resetCode}>
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex-1 overflow-hidden relative">
                <CodeEditor code={code} onChange={setCode} language={language} />
              </div>

              {/* Custom Input Section */}
              <div className="px-4 py-2 border-t border-border bg-muted/20">
                <p className="text-xs font-medium mb-1 text-muted-foreground">Custom Input (Stdin)</p>
                <textarea
                  className="w-full h-16 bg-background border border-input rounded-md p-2 text-sm font-mono resize-none focus:outline-none focus:ring-1 focus:ring-ring"
                  placeholder="Enter your input values here (e.g. 5)"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                />
              </div>

              <div className="px-4 py-3 border-t border-border">
                <Button
                  onClick={runCode}
                  disabled={isRunning}
                  className="run-button w-full sm:w-auto"
                >
                  <Play className="w-4 h-4 mr-2" />
                  {isRunning ? 'Running...' : 'Run Code'}
                </Button>
              </div>
            </div>

            {/* Output Panel */}
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <OutputPanel output={output} isRunning={isRunning} error={error} />
            </div>
          </div>

          {/* Language Cards */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Supported Languages</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-3">
              {languages.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => handleLanguageChange(lang.id)}
                  className={`p-4 rounded-lg border transition-all ${language === lang.id
                    ? 'bg-primary/10 border-primary'
                    : 'bg-card border-border hover:border-primary/50'
                    }`}
                >
                  <div className="text-center">
                    <span className="text-xs text-muted-foreground">.{lang.extension}</span>
                    <p className="text-sm font-medium mt-1">{lang.name}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main >
    </div >
  );
};

export default Index;
