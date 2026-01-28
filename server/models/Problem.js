const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String },
    difficulty: { type: String },
    solution: { type: String, required: true }, // The correct code string
    testCases: [{
        input: String,
        expectedOutput: String
    }]
});

module.exports = mongoose.model('Problem', problemSchema);
