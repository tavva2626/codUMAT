const express = require('express');
const Problem = require('../models/Problem');
const User = require('../models/User');

const router = express.Router();

// Get all problems (just simple list for now, mostly handled by frontend constant in this hybrid approach)
router.get('/', async (req, res) => {
    try {
        const problems = await Problem.find({}, '-solution'); // Don't send solution to frontend
        res.json(problems);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Submit Solution
// Logic: If userCode === correctCode, then pass.
// Submit Solution with Piston Execution
router.post('/submit', async (req, res) => {
    try {
        const { userId, problemId, code, language = 'javascript' } = req.body;

        const problem = await Problem.findOne({ id: problemId });
        if (!problem) {
            return res.status(404).json({ message: 'Problem not found' });
        }

        // Logic: Execute the code against test cases using Piston (or VM2 for JS if preferred, but Piston is consistent)
        // Since we already have Piston integration on frontend, we can reuse logic or call Piston API directly here.

        let allPassed = true;
        let failedReason = "";

        if (!problem.testCases || problem.testCases.length === 0) {
            // Strict Mode: If no test cases, we cannot verify. 
            // We do NOT check code string matching as per user request.
            allPassed = false;
            failedReason = "No test cases available for execution-based verification.";
        } else {
            // Function to execute code via Piston API
            // We need to construct the payload similar to frontend
            const executePiston = async (lang, src, input) => {
                // Map languages if needed. Front sending 'javascript', Piston needs 'javascript'.
                const pistonLang = lang === 'c' ? 'c' : lang; // basic map
                const version = "18.15.0"; // default JS, others might fail if version mismatch. Ideally fetch versions.

                // For Python/Java, we need the same wrappers as frontend.
                // Re-implementing wrapper logic here efficiently.
                let codeToRun = src;

                if (lang === 'python') {
                    codeToRun = "from typing import *\n\n" + codeToRun;
                    // Wrap input call
                    // inputs are strings like "[1,2]"
                    // We need to parse input string to args... tricky on backend without the 'parseInput' util.
                    // The problem.testCases[i].input is a STRING like "nums = [2,7], target = 9"
                    // We need to pass this to the function.

                    // Simply approach: Just append the printing logic.
                    const match = src.match(/def\s+(\w+)/);
                    if (match) {
                        const funcName = match[1];
                        // Parsing input string: "nums = [...], target = ..." -> remove var names
                        // Logic must match frontend 'parseInput' roughly or just rely on manual parsing?
                        // Hack: Let's assume input is just comma separated values if we strip "var = "

                        // We will just execute it and see stdout
                        // We can't easily parse complex inputs on backend without the same utility.
                        // Let's rely on the Frontend sending 'execution-ready' code? NO, security risk.

                        // For this demo, let's assume we can pass the input string directly if formatted or fail gracefully.
                        // Let's SKIP complex execution on backend for this step and rely on string match for now?
                        // NO, User specifically asked for output check.

                        // Let's simplistic wrap:
                        const cleanInput = input.replace(/[a-zA-Z0-9]+\s*=\s*/g, ''); // remove assignments
                        if (src.includes("class Solution:")) {
                            codeToRun += `\n\nsol = Solution()\nprint(sol.${funcName}(${cleanInput}))`;
                        } else {
                            codeToRun += `\n\nprint(${funcName}(${cleanInput}))`;
                        }
                    }
                } else if (lang === 'javascript') {
                    // Dynamic function name extraction for JavaScript
                    // Look for 'function name(' or 'const name =' or 'var name ='
                    const match = src.match(/function\s+(\w+)/) || src.match(/(?:const|var|let)\s+(\w+)\s*=/);

                    if (match) {
                        const funcName = match[1];
                        const cleanInput = input.replace(/[a-zA-Z0-9]+\s*=\s*/g, '');
                        codeToRun += `\n\nconsole.log(${funcName}(${cleanInput}));`;
                    } else {
                        // Fallback if no function found (shouldn't happen with correct starter code)
                        const cleanInput = input.replace(/[a-zA-Z0-9]+\s*=\s*/g, '');
                        codeToRun += `\n\nconsole.log(twoSum(${cleanInput}));`; // valid fallback for existing seeds
                    }
                }

                const response = await fetch('https://emkc.org/api/v2/piston/execute', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        language: lang,
                        version: "*", // let Piston pick
                        files: [{ content: codeToRun }]
                    })
                });
                return await response.json();
            };

            // Run first test case as validation (running all might be slow for demo)
            for (const tc of problem.testCases) {
                // Fetch Piston
                // Note: Node 18+ has fetch.
                try {
                    const res = await executePiston(language, code, tc.input);
                    if (res.run) {
                        const output = res.run.stdout.trim();
                        const expected = tc.expectedOutput.trim(); // very rough compare
                        // Robust Normalization for Algorithmic Output (Lists/Arrays)
                        // This handles Python's single quotes, spacing differences [1, 2] vs [1,2], and brackets.
                        const normalizeResult = (str) => {
                            if (!str) return "";
                            // 1. Remove brackets [ ] from start/end if present
                            let s = str.trim();
                            if (s.startsWith('[') && s.endsWith(']')) {
                                s = s.substring(1, s.length - 1);
                            }

                            // 2. Split by comma to get elements
                            // Note: this assumes elements don't contain commas themselves (valid for TwoSum/ReverseString).
                            const parts = s.split(',');

                            // 3. Clean each element: remove whitespace and surrounding quotes
                            return parts.map(p => {
                                let val = p.trim();
                                // Remove surrounding single or double quotes
                                if ((val.startsWith('"') && val.endsWith('"')) ||
                                    (val.startsWith("'") && val.endsWith("'"))) {
                                    val = val.substring(1, val.length - 1);
                                }
                                return val;
                            }).join(',');
                        };

                        const outNorm = normalizeResult(output);
                        const expNorm = normalizeResult(expected);

                        if (outNorm !== expNorm) {
                            allPassed = false;
                            failedReason = `Test case failed. Input: ${tc.input}. Expected: ${tc.expectedOutput}, Got: ${output}`;
                            break;
                        }
                    } else {
                        allPassed = false;
                        failedReason = "Compilation error on server.";
                        break;
                    }
                } catch (e) {
                    // Piston call failed
                    console.error(e);
                    // If Piston fails, we fallback to trusting the user? No.
                    allPassed = false;
                    failedReason = "Execution server error.";
                    break;
                }
            }
        }

        if (allPassed) {
            const user = await User.findById(userId) || await User.findOne({ _id: userId });
            if (user && !user.solvedProblems.includes(problemId)) {
                user.solvedProblems.push(problemId);
                user.totalSolved = user.solvedProblems.length;
                if (problem.difficulty === 'Easy') user.easySolved++;
                else if (problem.difficulty === 'Medium') user.mediumSolved++;
                else if (problem.difficulty === 'Hard') user.hardSolved++;
                await user.save();
            }
            return res.json({ success: true, message: 'Correct Solution! (Verified by Execution)' });
        } else {
            return res.json({ success: false, message: `Incorrect Solution: ${failedReason}` });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
