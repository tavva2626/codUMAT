import { Problem } from "@/types";

export const problems: Problem[] = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    acceptance: 49.2,
    category: "Array",
    description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.`,
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
      },
      {
        input: "nums = [3,3], target = 6",
        output: "[0,1]",
      },
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists.",
    ],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    // Write your solution here
    
}`,
      python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        # Write your solution here
        pass`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here
        
    }
}`,
    },
    testCases: [
      { id: 1, input: "[2,7,11,15], 9", expectedOutput: "[0,1]" },
      { id: 2, input: "[3,2,4], 6", expectedOutput: "[1,2]" },
      { id: 3, input: "[3,3], 6", expectedOutput: "[0,1]" },
    ],
  },
  {
    id: 2,
    title: "Reverse String",
    difficulty: "Easy",
    acceptance: 75.8,
    category: "String",
    description: `Write a function that reverses a string. The input string is given as an array of characters s.

You must do this by modifying the input array in-place with O(1) extra memory.`,
    examples: [
      {
        input: 's = ["h","e","l","l","o"]',
        output: '["o","l","l","e","h"]',
      },
      {
        input: 's = ["H","a","n","n","a","h"]',
        output: '["h","a","n","n","a","H"]',
      },
    ],
    constraints: [
      "1 <= s.length <= 10^5",
      "s[i] is a printable ascii character.",
    ],
    starterCode: {
      javascript: `/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */
function reverseString(s) {
    // Write your solution here
    
}`,
      python: `class Solution:
    def reverseString(self, s: List[str]) -> None:
        # Write your solution here
        pass`,
    },
    testCases: [
      { id: 1, input: '["h","e","l","l","o"]', expectedOutput: '["o","l","l","e","h"]' },
      { id: 2, input: '["H","a","n","n","a","h"]', expectedOutput: '["h","a","n","n","a","H"]' },
    ],
  },
  {
    id: 3,
    title: "Valid Parentheses",
    difficulty: "Easy",
    acceptance: 40.1,
    category: "Stack",
    description: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    examples: [
      { input: 's = "()"', output: "true" },
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "(]"', output: "false" },
    ],
    constraints: [
      "1 <= s.length <= 10^4",
      "s consists of parentheses only '()[]{}'.",
    ],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
    // Write your solution here
    
}`,
      python: `class Solution:
    def isValid(self, s: str) -> bool:
        # Write your solution here
        pass`,
    },
    testCases: [
      { id: 1, input: '"()"', expectedOutput: "true" },
      { id: 2, input: '"()[]{}"', expectedOutput: "true" },
      { id: 3, input: '"(]"', expectedOutput: "false" },
    ],
  },
  {
    id: 4,
    title: "Merge Two Sorted Lists",
    difficulty: "Easy",
    acceptance: 61.4,
    category: "Linked List",
    description: `You are given the heads of two sorted linked lists list1 and list2.

Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.

Return the head of the merged linked list.`,
    examples: [
      {
        input: "list1 = [1,2,4], list2 = [1,3,4]",
        output: "[1,1,2,3,4,4]",
      },
      {
        input: "list1 = [], list2 = []",
        output: "[]",
      },
      {
        input: "list1 = [], list2 = [0]",
        output: "[0]",
      },
    ],
    constraints: [
      "The number of nodes in both lists is in the range [0, 50].",
      "-100 <= Node.val <= 100",
      "Both list1 and list2 are sorted in non-decreasing order.",
    ],
    starterCode: {
      javascript: `/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
function mergeTwoLists(list1, list2) {
    // Write your solution here
    
}`,
      python: `class Solution:
    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:
        # Write your solution here
        pass`,
    },
    testCases: [
      { id: 1, input: "[1,2,4], [1,3,4]", expectedOutput: "[1,1,2,3,4,4]" },
      { id: 2, input: "[], []", expectedOutput: "[]" },
      { id: 3, input: "[], [0]", expectedOutput: "[0]" },
    ],
  },
  {
    id: 5,
    title: "Maximum Subarray",
    difficulty: "Medium",
    acceptance: 50.2,
    category: "Dynamic Programming",
    description: `Given an integer array nums, find the subarray with the largest sum, and return its sum.`,
    examples: [
      {
        input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        output: "6",
        explanation: "The subarray [4,-1,2,1] has the largest sum 6.",
      },
      {
        input: "nums = [1]",
        output: "1",
        explanation: "The subarray [1] has the largest sum 1.",
      },
      {
        input: "nums = [5,4,-1,7,8]",
        output: "23",
        explanation: "The subarray [5,4,-1,7,8] has the largest sum 23.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
    ],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSubArray(nums) {
    // Write your solution here
    
}`,
      python: `class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        # Write your solution here
        pass`,
    },
    testCases: [
      { id: 1, input: "[-2,1,-3,4,-1,2,1,-5,4]", expectedOutput: "6" },
      { id: 2, input: "[1]", expectedOutput: "1" },
      { id: 3, input: "[5,4,-1,7,8]", expectedOutput: "23" },
    ],
  },
  {
    id: 6,
    title: "Climbing Stairs",
    difficulty: "Easy",
    acceptance: 51.8,
    category: "Dynamic Programming",
    description: `You are climbing a staircase. It takes n steps to reach the top.

Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?`,
    examples: [
      {
        input: "n = 2",
        output: "2",
        explanation: "There are two ways to climb to the top: 1. 1 step + 1 step 2. 2 steps",
      },
      {
        input: "n = 3",
        output: "3",
        explanation: "There are three ways to climb to the top: 1. 1 step + 1 step + 1 step 2. 1 step + 2 steps 3. 2 steps + 1 step",
      },
    ],
    constraints: ["1 <= n <= 45"],
    starterCode: {
      javascript: `/**
 * @param {number} n
 * @return {number}
 */
function climbStairs(n) {
    // Write your solution here
    
}`,
      python: `class Solution:
    def climbStairs(self, n: int) -> int:
        # Write your solution here
        pass`,
    },
    testCases: [
      { id: 1, input: "2", expectedOutput: "2" },
      { id: 2, input: "3", expectedOutput: "3" },
      { id: 3, input: "5", expectedOutput: "8" },
    ],
  },
  {
    id: 7,
    title: "Container With Most Water",
    difficulty: "Medium",
    acceptance: 54.3,
    category: "Two Pointers",
    description: `You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return the maximum amount of water a container can store.`,
    examples: [
      {
        input: "height = [1,8,6,2,5,4,8,3,7]",
        output: "49",
        explanation: "The max area is between lines at index 1 and 8.",
      },
      {
        input: "height = [1,1]",
        output: "1",
      },
    ],
    constraints: [
      "n == height.length",
      "2 <= n <= 10^5",
      "0 <= height[i] <= 10^4",
    ],
    starterCode: {
      javascript: `/**
 * @param {number[]} height
 * @return {number}
 */
function maxArea(height) {
    // Write your solution here
    
}`,
      python: `class Solution:
    def maxArea(self, height: List[int]) -> int:
        # Write your solution here
        pass`,
    },
    testCases: [
      { id: 1, input: "[1,8,6,2,5,4,8,3,7]", expectedOutput: "49" },
      { id: 2, input: "[1,1]", expectedOutput: "1" },
    ],
  },
  {
    id: 8,
    title: "3Sum",
    difficulty: "Medium",
    acceptance: 32.5,
    category: "Array",
    description: `Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.

Notice that the solution set must not contain duplicate triplets.`,
    examples: [
      {
        input: "nums = [-1,0,1,2,-1,-4]",
        output: "[[-1,-1,2],[-1,0,1]]",
        explanation: "The distinct triplets are [-1,0,1] and [-1,-1,2].",
      },
      {
        input: "nums = [0,1,1]",
        output: "[]",
        explanation: "The only possible triplet does not sum up to 0.",
      },
      {
        input: "nums = [0,0,0]",
        output: "[[0,0,0]]",
        explanation: "The only possible triplet sums up to 0.",
      },
    ],
    constraints: [
      "3 <= nums.length <= 3000",
      "-10^5 <= nums[i] <= 10^5",
    ],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[][]}
 */
function threeSum(nums) {
    // Write your solution here
    
}`,
      python: `class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        # Write your solution here
        pass`,
    },
    testCases: [
      { id: 1, input: "[-1,0,1,2,-1,-4]", expectedOutput: "[[-1,-1,2],[-1,0,1]]" },
      { id: 2, input: "[0,1,1]", expectedOutput: "[]" },
      { id: 3, input: "[0,0,0]", expectedOutput: "[[0,0,0]]" },
    ],
  },
  {
    id: 9,
    title: "Longest Palindromic Substring",
    difficulty: "Medium",
    acceptance: 33.1,
    category: "String",
    description: `Given a string s, return the longest palindromic substring in s.`,
    examples: [
      {
        input: 's = "babad"',
        output: '"bab"',
        explanation: '"aba" is also a valid answer.',
      },
      {
        input: 's = "cbbd"',
        output: '"bb"',
      },
    ],
    constraints: [
      "1 <= s.length <= 1000",
      "s consist of only digits and English letters.",
    ],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {string}
 */
function longestPalindrome(s) {
    // Write your solution here
    
}`,
      python: `class Solution:
    def longestPalindrome(self, s: str) -> str:
        # Write your solution here
        pass`,
    },
    testCases: [
      { id: 1, input: '"babad"', expectedOutput: '"bab"' },
      { id: 2, input: '"cbbd"', expectedOutput: '"bb"' },
    ],
  },
  {
    id: 10,
    title: "Trapping Rain Water",
    difficulty: "Hard",
    acceptance: 58.7,
    category: "Two Pointers",
    description: `Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.`,
    examples: [
      {
        input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
        output: "6",
        explanation: "The elevation map can trap 6 units of rain water.",
      },
      {
        input: "height = [4,2,0,3,2,5]",
        output: "9",
      },
    ],
    constraints: [
      "n == height.length",
      "1 <= n <= 2 * 10^4",
      "0 <= height[i] <= 10^5",
    ],
    starterCode: {
      javascript: `/**
 * @param {number[]} height
 * @return {number}
 */
function trap(height) {
    // Write your solution here
    
}`,
      python: `class Solution:
    def trap(self, height: List[int]) -> int:
        # Write your solution here
        pass`,
    },
    testCases: [
      { id: 1, input: "[0,1,0,2,1,0,1,3,2,1,2,1]", expectedOutput: "6" },
      { id: 2, input: "[4,2,0,3,2,5]", expectedOutput: "9" },
    ],
  },
];
