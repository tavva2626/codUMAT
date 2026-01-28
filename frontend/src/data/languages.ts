import { Language } from "@/types";

export const languages: Language[] = [
  { id: "javascript", name: "JavaScript", extension: "js" },
  { id: "python", name: "Python", extension: "py" },
  { id: "java", name: "Java", extension: "java" },
  { id: "cpp", name: "C++", extension: "cpp" },
  { id: "c", name: "C", extension: "c" },
  { id: "typescript", name: "TypeScript", extension: "ts" },
  { id: "c", name: "C", extension: "c" },
];

export const defaultCode: Record<string, string> = {
  javascript: `// JavaScript
function solution() {
  // Write your code here
  console.log("Hello, World!");
}

solution();`,
  python: `# Python
def solution():
    # Write your code here
    print("Hello, World!")

solution()`,
  java: `// Java
public class Main {
    public static void main(String[] args) {
        // Write your code here
        System.out.println("Hello, World!");
    }
}`,
  cpp: `// C++
#include <iostream>
using namespace std;

int main() {
    // Write your code here
    cout << "Hello, World!" << endl;
    return 0;
}`,
  c: `// C
#include <stdio.h>

int main() {
    // Write your code here
    printf("Hello, World!\\n");
    return 0;
}`,
  typescript: `// TypeScript
function solution(): void {
  // Write your code here
  console.log("Hello, World!");
}

solution();`,
  go: `// Go
package main

import "fmt"

func main() {
    // Write your code here
    fmt.Println("Hello, World!")
}`,
  rust: `// Rust
fn main() {
    // Write your code here
    println!("Hello, World!");
}`,
  ruby: `# Ruby
def solution
  # Write your code here
  puts "Hello, World!"
end

solution`,
  php: `<?php
// PHP
function solution() {
    // Write your code here
    echo "Hello, World!";
}

solution();
?>`,
};
