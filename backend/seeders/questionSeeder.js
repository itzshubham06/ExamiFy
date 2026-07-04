require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Question = require("../models/Question");

const QUESTION_BANK = {
  mathematics: {
    easy: [
      {
        question: "What is the value of 12 × 8?",
        options: ["84", "96", "108", "88"],
        answer: 1,
      },
      {
        question: "The derivative of x² is:",
        options: ["x", "2x", "x²", "2"],
        answer: 1,
      }
    ],
    medium: [
      {
        question: "Integration of 2x dx is:",
        options: ["x² + C", "2x + C", "x + C", "4x + C"],
        answer: 0,
      }
    ],
    hard: [
      {
        question: "Eigenvalues are associated with:",
        options: ["Matrices", "Graphs", "Functions", "Probability"],
        answer: 0,
      }
    ]
  },
  programming: {
    easy: [
      {
        question: "Which keyword declares a constant in JavaScript?",
        options: ["var", "const", "let", "static"],
        answer: 1,
      },
      {
        question: "React is a ______.",
        options: ["Database", "Programming Language", "JavaScript Library", "Operating System"],
        answer: 2,
      }
    ],
    medium: [
      {
        question: "Which hook manages state in React?",
        options: ["useRef", "useState", "useMemo", "useContext"],
        answer: 1,
      }
    ],
    hard: [
      {
        question: "Virtual DOM improves performance by:",
        options: ["Reloading the page", "Updating only changed elements", "Deleting HTML", "Increasing CSS"],
        answer: 1,
      }
    ]
  },
  dataStructures: {
    easy: [
      {
        question: "Which data structure uses FIFO?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: 1,
      }
    ],
    medium: [
      {
        question: "Binary Search requires:",
        options: ["Sorted Array", "Stack", "Queue", "Tree"],
        answer: 0,
      }
    ],
    hard: [
      {
        question: "Average search complexity of AVL Tree is:",
        options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
        answer: 1,
      }
    ]
  },
  dbms: {
    easy: [
      {
        question: "SQL stands for:",
        options: ["Structured Query Language", "Simple Query Language", "Sequential Query Language", "System Query Language"],
        answer: 0,
      }
    ]
  },
  operatingSystems: {
    easy: [
      {
        question: "Which scheduling algorithm uses time slices?",
        options: ["FCFS", "Round Robin", "Priority", "SJF"],
        answer: 1,
      }
    ]
  },
  computerNetworks: {
    easy: [
      {
        question: "HTTP stands for:",
        options: ["Hyper Text Transfer Protocol", "High Transfer Text Program", "Host Transfer Protocol", "Hyper Terminal Transfer Program"],
        answer: 0,
      }
    ]
  },
  softwareEngineering: {
    easy: [
      {
        question: "SDLC stands for:",
        options: ["Software Development Life Cycle", "Software Design Life Cycle", "System Development Local Cycle", "Software Debug Life Cycle"],
        answer: 0,
      }
    ]
  }
};

const seedQuestions = async () => {
  try {
    await connectDB();

    // Clear existing questions to prevent duplicates
    await Question.deleteMany({});
    console.log("🧹 Cleared existing questions");

    const questionsToInsert = [];

    Object.keys(QUESTION_BANK).forEach((subjectKey) => {
      // Map keys: mathematics -> Mathematics, dataStructures -> Data Structures
      let subject = subjectKey;
      if (subjectKey === "mathematics") subject = "Mathematics";
      else if (subjectKey === "programming") subject = "Programming";
      else if (subjectKey === "dataStructures") subject = "Data Structures";
      else if (subjectKey === "dbms") subject = "DBMS";
      else if (subjectKey === "operatingSystems") subject = "Operating Systems";
      else if (subjectKey === "computerNetworks") subject = "Computer Networks";
      else if (subjectKey === "softwareEngineering") subject = "Software Engineering";

      Object.keys(QUESTION_BANK[subjectKey]).forEach((difficultyKey) => {
        const difficulty = difficultyKey.charAt(0).toUpperCase() + difficultyKey.slice(1); // easy -> Easy

        QUESTION_BANK[subjectKey][difficultyKey].forEach((q) => {
          questionsToInsert.push({
            question: q.question,
            options: q.options,
            correctAnswer: q.answer,
            subject,
            semester: 3, // Default required semester
            difficulty,
            marks: 1,
            createdBy: "System Seeder",
          });
        });
      });
    });

    await Question.insertMany(questionsToInsert);
    console.log(`✅ Seeded ${questionsToInsert.length} questions successfully`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
};

seedQuestions();
