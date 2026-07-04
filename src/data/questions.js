const QUESTION_BANK = {
  mathematics: {
    easy: [
      {
        id: 1,
        question: "What is the value of 12 × 8?",
        options: ["84", "96", "108", "88"],
        answer: 1,
        explanation: "12 × 8 = 96."
      },
      {
        id: 2,
        question: "The derivative of x² is:",
        options: ["x", "2x", "x²", "2"],
        answer: 1,
        explanation: "The derivative of x² is 2x."
      }
    ],

    medium: [
      {
        id: 3,
        question: "Integration of 2x dx is:",
        options: ["x² + C", "2x + C", "x + C", "4x + C"],
        answer: 0,
        explanation: "∫2x dx = x² + C."
      }
    ],

    hard: [
      {
        id: 4,
        question: "Eigenvalues are associated with:",
        options: [
          "Matrices",
          "Graphs",
          "Functions",
          "Probability"
        ],
        answer: 0,
        explanation: "Eigenvalues are calculated from matrices."
      }
    ]
  },

  programming: {
    easy: [
      {
        id: 5,
        question: "Which keyword declares a constant in JavaScript?",
        options: ["var", "const", "let", "static"],
        answer: 1,
        explanation: "const creates a constant variable."
      },
      {
        id: 6,
        question: "React is a ______.",
        options: [
          "Database",
          "Programming Language",
          "JavaScript Library",
          "Operating System"
        ],
        answer: 2,
        explanation: "React is a JavaScript library."
      }
    ],

    medium: [
      {
        id: 7,
        question: "Which hook manages state in React?",
        options: [
          "useRef",
          "useState",
          "useMemo",
          "useContext"
        ],
        answer: 1,
        explanation: "useState is used for state management."
      }
    ],

    hard: [
      {
        id: 8,
        question: "Virtual DOM improves performance by:",
        options: [
          "Reloading the page",
          "Updating only changed elements",
          "Deleting HTML",
          "Increasing CSS"
        ],
        answer: 1,
        explanation:
          "React updates only the changed DOM elements."
      }
    ]
  },

  dataStructures: {
    easy: [
      {
        id: 9,
        question: "Which data structure uses FIFO?",
        options: [
          "Stack",
          "Queue",
          "Tree",
          "Graph"
        ],
        answer: 1,
        explanation: "Queue follows FIFO."
      }
    ],

    medium: [
      {
        id: 10,
        question: "Binary Search requires:",
        options: [
          "Sorted Array",
          "Stack",
          "Queue",
          "Tree"
        ],
        answer: 0,
        explanation:
          "Binary Search works only on sorted data."
      }
    ],

    hard: [
      {
        id: 11,
        question: "Average search complexity of AVL Tree is:",
        options: [
          "O(n)",
          "O(log n)",
          "O(n²)",
          "O(1)"
        ],
        answer: 1,
        explanation:
          "AVL Tree operations are O(log n)."
      }
    ]
  },

  dbms: {
    easy: [
      {
        id: 12,
        question: "SQL stands for:",
        options: [
          "Structured Query Language",
          "Simple Query Language",
          "Sequential Query Language",
          "System Query Language"
        ],
        answer: 0,
        explanation:
          "SQL means Structured Query Language."
      }
    ]
  },

  operatingSystems: {
    easy: [
      {
        id: 13,
        question: "Which scheduling algorithm uses time slices?",
        options: [
          "FCFS",
          "Round Robin",
          "Priority",
          "SJF"
        ],
        answer: 1,
        explanation:
          "Round Robin uses a time quantum."
      }
    ]
  },

  computerNetworks: {
    easy: [
      {
        id: 14,
        question: "HTTP stands for:",
        options: [
          "Hyper Text Transfer Protocol",
          "High Transfer Text Program",
          "Host Transfer Protocol",
          "Hyper Terminal Transfer Program"
        ],
        answer: 0,
        explanation:
          "HTTP = Hyper Text Transfer Protocol."
      }
    ]
  },

  softwareEngineering: {
    easy: [
      {
        id: 15,
        question: "SDLC stands for:",
        options: [
          "Software Development Life Cycle",
          "Software Design Life Cycle",
          "System Development Local Cycle",
          "Software Debug Life Cycle"
        ],
        answer: 0,
        explanation:
          "SDLC = Software Development Life Cycle."
      }
    ]
  }
};

export default QUESTION_BANK;