
export const parseInput = (inputStr: string): any[] => {
  // Remove "s = " or "nums = " or "target = " prefixes if present to extract values
  // This is a simple parser tailored to the specific format in problems.ts

  // Example: "nums = [2,7,11,15], target = 9"
  // We want to split by variable declarations, but it's tricky.
  // A simpler approach for this demo:
  // 1. Try JSON.parse if it's a single value
  // 2. If it's multiple assignments, try to extract values after "="

  try {
    // If it's just a raw value like "[2,7,11,15]"
    return [JSON.parse(inputStr)];
  } catch (e) {
    // Continue
  }

  const inputs: any[] = [];

  // Split by comma BUT ignore commas inside brackets
  // This is complicated regex. Let's try a simpler approach assuming the format is consistent.
  // "var1 = val1, var2 = val2"

  // We can try to split by ", " which separates arguments usually
  const parts = inputStr.split(/,\s+(?=[a-zA-Z_]\w*\s*=)/);

  for (const part of parts) {
    const eqIndex = part.indexOf('=');
    if (eqIndex !== -1) {
      const valStr = part.substring(eqIndex + 1).trim();
      try {
        // Try to parse the value part
        inputs.push(JSON.parse(valStr));
      } catch (e) {
        // If JSON parse fails, maybe it's a string without quotes? 
        // Or if it's a raw string like "bab", JSON.parse might accept it if quoted, else fail.
        inputs.push(valStr);
      }
    } else {
      // Fallback: try to parse the whole chunk
      try {
        inputs.push(JSON.parse(part.trim()));
      } catch (e) {
        inputs.push(part.trim());
      }
    }
  }

  return inputs;
};

export const executeUserCode = (
  userCode: string,
  inputs: any[]
): { result: any; logs: string[] } => {
  const logs: string[] = [];
  const mockConsole = {
    log: (...args: any[]) => logs.push(args.map(arg => {
      if (typeof arg === 'object') return JSON.stringify(arg);
      return String(arg);
    }).join(' ')),
  };

  try {
    // Wrap code to capture return value
    // We expect the user to write a function, but we need to CALL it.
    // The typical LeetCode style provides a function skeleton.
    // We need to extract the function name to call it, OR wrap it in an IIFE.

    // Simplest way: Append a caller at the end.
    // But we don't know the function name easily unless we parse it.
    // Hack: Inject the inputs as arguments to the LAST defined function.

    // Better approach: Require the user code to be valid JS that defines a function.
    // We can then create a function body that evaluates valid JS.

    // Let's analyze the starter code. It's usually `function twoSum(a, b) { ... }`
    // We can append `return twoSum(...args);` if we knew 'twoSum'.

    // Regex to find function name: function\s+(\w+)
    const functionNameMatch = userCode.match(/function\s+(\w+)/);

    if (!functionNameMatch) {
      throw new Error("Could not find a function definition in your code.");
    }

    const functionName = functionNameMatch[1];

    // valid javascript execution context
    // We'll use 'new Function' to create a scope
    const wrappedCode = `
      ${userCode}
      return ${functionName}(...args);
    `;

    const func = new Function('args', 'console', wrappedCode);
    const result = func(inputs, mockConsole);

    return { result, logs };
  } catch (e: any) {
    throw e;
  }
};

const LANGUAGE_VERSIONS: Record<string, { language: string; version: string }> = {
  javascript: { language: 'javascript', version: '18.15.0' },
  typescript: { language: 'typescript', version: '5.0.3' },
  python: { language: 'python', version: '3.10.0' },
  java: { language: 'java', version: '15.0.2' },
  csharp: { language: 'csharp', version: '6.12.0' },
  cpp: { language: 'cpp', version: '10.2.0' },
  c: { language: 'c', version: '10.2.0' },
  go: { language: 'go', version: '1.16.2' },
  rust: { language: 'rust', version: '1.68.2' },
  ruby: { language: 'ruby', version: '3.0.1' },
  php: { language: 'php', version: '8.2.3' },
};

export const executeWithPiston = async (
  language: string,
  code: string,
  inputs?: any[] | string // Allow arrays (test cases) or raw string (stdin)
): Promise<{ output: string; error?: string }> => {
  // Map internal language ID to Piston language
  const langConfig = LANGUAGE_VERSIONS[language];
  if (!langConfig) {
    return { output: '', error: `Language ${language} not supported for execution.` };
  }

  // Prepare inputs as stdin if provided
  // For Piston, we typically pass inputs via stdin.
  // The user code must read from stdin.
  // However, our current LeetCode style functions don't read from stdin.
  // They expect arguments.
  // For Python/Java, we need to wrap the user code to READ input and CALL the function.

  // BUT, for the "Run" button in this context (Code Editor), users might just want to see output of "print()".
  // If we want to check test cases, we need to wrap.

  // Let's first support simple "Run" (print output).
  // If 'inputs' are provided (Test Cases), we need a wrapper.

  let codeToRun = code;

  // Simple wrapper for Python to mimic calling the function with inputs if provided
  if (language === 'python') {
    // Always prepend typing import to fix "NameError: name 'List' is not defined"
    codeToRun = "from typing import *\n\n" + codeToRun;

    // If it's a raw string (Playground), we assume it's stdin and DON'T auto-call functions.
    // If it's an array (Test Cases), we assume function argument wrapping is desired.
    if (Array.isArray(inputs) && inputs.length > 0) {
      const inputArgs = inputs.map(arg => JSON.stringify(arg)).join(', ');

      if (code.includes("class Solution:")) {
        // Class-based solution (LeetCode style)
        const match = code.match(/def\s+(\w+)/);
        if (match) {
          const funcName = match[1];
          // Instantiate and call. Note: strict naming 'Solution' is standard.
          codeToRun += `\n\nsol = Solution()\nprint(sol.${funcName}(${inputArgs}))`;
        }
      } else {
        // Plain function solution
        const match = code.match(/def\s+(\w+)/);
        if (match) {
          const funcName = match[1];
          codeToRun += `\n\nprint(${funcName}(${inputArgs}))`;
        }
      }
    }
  }

  // NOTE: For statically typed languages (Java, C++, Go), dynamically calling the function with inputs
  // is extremely difficult without strict type reflection or complex parsing.
  // Instead of trying to wrap types perfectly, we will:
  // 1. If no main function/class is detected, wrap it (for playground simplicity).
  // 2. For Problems (test cases), it's best to rely on Backend Submission. 
  // However, we can try a best-effort "Hello World" style execution if the user provides a main.

  // Java: Code must be in "Main.java" and have "public class Main".
  if (language === 'java') {
    // If code starts with "class Solution", Piston won't run it (needs Main).
    // We can rename "class Solution" to "class Main" and add a dummy main?
    // Or just wrap it.
    if (!code.includes("class Main")) {
      // If code is just "class Solution { ... }", we can't easily run it.
      // But if user copied starter code:
      // public class Main { public static void main... }
      // Then it works.

      if (code.includes("class Solution")) {
        codeToRun = code.replace("class Solution", "public class Main") + `\n\n class Runner { public static void main(String[] args) { System.out.println("Java execution requires a Main class. Use the Playground or 'Submit' for solution verification."); } }`;
        // This is messy. Piston expects one file.
        // Let's just trust the user provided Main for playground, 
        // and for Problems logic, acknowledge limitation.
      }
    }
  }

  // Go: Needs package main and func main
  if (language === 'go') {
    if (!code.includes("package main")) {
      codeToRun = "package main\n\n" + code;
    }
    if (!code.includes("func main()")) {
      // Likely just a function snippet
      codeToRun += `\n\nfunc main() { fmt.Println("Go execution requires func main()") }`;
    }
  }

  // C++: Needs int main()
  if (language === 'cpp' && !code.includes("main()")) {
    codeToRun += `\n\n#include <iostream>\nint main() { std::cout << "C++ execution requires main function"; return 0; }`;
  }

  try {
    const response = await fetch('https://emkc.org/api/v2/piston/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language: langConfig.language,
        version: langConfig.version,
        files: [
          {
            content: codeToRun
          }
        ],
        stdin: typeof inputs === 'string'
          ? inputs
          : (inputs ? inputs.map(i => typeof i === 'string' ? i : JSON.stringify(i)).join('\n') : "")
      })
    });

    const data = await response.json();

    if (data.run) {
      return {
        output: data.run.stdout + (data.run.stderr ? '\nError:\n' + data.run.stderr : ''),
        error: data.run.code !== 0 ? data.run.stderr : undefined
      };
    }
    return { output: '', error: 'Failed to execute code' };
  } catch (error: any) {
    return { output: '', error: error.message };
  }
};
