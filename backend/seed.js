const mongoose = require('mongoose');
const Problem = require('./models/Problem');

mongoose.connect('mongodb://localhost:27017/codequest')
    .then(() => console.log('MongoDB connected for seeding'))
    .catch(err => console.error(err));

const problems = [
    {
        id: 1,
        title: "Two Sum",
        difficulty: "Easy",
        description: "...",
        solution: `function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(nums[i], i);
    }
}`,
        testCases: [
            { input: "[2,7,11,15], 9", expectedOutput: "[0,1]" },
            { input: "[3,2,4], 6", expectedOutput: "[1,2]" }
        ]
    },
    {
        id: 2,
        title: "Reverse String",
        difficulty: "Easy",
        description: "...",
        solution: `function reverseString(s) {
    let left = 0;
    let right = s.length - 1;
    while (left < right) {
        [s[left], s[right]] = [s[right], s[left]];
        left++;
        right--;
    }
}`,
        testCases: [
            { input: '["h","e","l","l","o"]', expectedOutput: '["o","l","l","e","h"]' },
            { input: '["H","a","n","n","a","h"]', expectedOutput: '["h","a","n","n","a","H"]' }
        ]
    }
];

const seedDB = async () => {
    await Problem.deleteMany({});
    await Problem.insertMany(problems);
    console.log('Database seeded');
    mongoose.connection.close();
};

seedDB();
