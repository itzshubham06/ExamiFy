import React, { useEffect, useState } from "react";
import {
  FaUpload,
  FaTimes,
  FaCheckCircle,
  FaExclamationTriangle,
  FaQuestionCircle,
} from "react-icons/fa";

import QuestionForm from "../../Components/QuestionForm/QuestionForm";
import QuestionTable from "../../Components/QuestionTable/QuestionTable";
import {
  getQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  importCSV,
  importExcel,
} from "../../services/questionService";

import "./QuestionManagement.css";

function QuestionManagement() {
  const [questions, setQuestions] = useState([]);
  const [editingQuestion, setEditingQuestion] = useState(null);

  // Import Modal States
  const [showImportModal, setShowImportModal] = useState(false);
  const [importing, setImporting] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [importSummary, setImportSummary] = useState(null);

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      const response = await getQuestions();
      setQuestions(response.data.questions);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSaveQuestion = async (question) => {
    try {
      if (editingQuestion) {
        await updateQuestion(editingQuestion._id, question);
        setEditingQuestion(null);
      } else {
        await createQuestion(question);
      }
      loadQuestions();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteQuestion = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this question?"
    );
    if (!confirmDelete) return;

    try {
      await deleteQuestion(id);
      loadQuestions();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEditQuestion = (question) => {
    setEditingQuestion(question);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Helper to load PDF.js dynamically
  const loadPdfJs = () => {
    return new Promise((resolve, reject) => {
      if (window.pdfjsLib) {
        resolve(window.pdfjsLib);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.min.js";
      script.onload = () => {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js";
        resolve(window.pdfjsLib);
      };
      script.onerror = reject;
      document.head.appendChild(script);
    });
  };

  // Client-side parser for PDF and Text structure
  const parseQuestionsFromText = (text) => {
    const lines = text
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const questionsList = [];
    let currentQuestion = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Match 'Question: ' or standard numbering '1. '
      if (
        line.toLowerCase().startsWith("question:") ||
        line.match(/^\d+[.)]\s+/)
      ) {
        if (currentQuestion) {
          questionsList.push(currentQuestion);
        }
        currentQuestion = {
          question: line
            .replace(/^question:\s*/i, "")
            .replace(/^\d+[.)]\s*/, ""),
          options: [],
          correctAnswer: 0,
          subject: "Programming",
          semester: 4,
          difficulty: "Medium",
          marks: 1,
        };
      } else if (currentQuestion) {
        if (
          line.toLowerCase().startsWith("option 1:") ||
          line.toLowerCase().startsWith("a)") ||
          line.toLowerCase().startsWith("option a:")
        ) {
          currentQuestion.options[0] = line.replace(
            /^(option 1:|a\)|option a:)\s*/i,
            ""
          );
        } else if (
          line.toLowerCase().startsWith("option 2:") ||
          line.toLowerCase().startsWith("b)") ||
          line.toLowerCase().startsWith("option b:")
        ) {
          currentQuestion.options[1] = line.replace(
            /^(option 2:|b\)|option b:)\s*/i,
            ""
          );
        } else if (
          line.toLowerCase().startsWith("option 3:") ||
          line.toLowerCase().startsWith("c)") ||
          line.toLowerCase().startsWith("option c:")
        ) {
          currentQuestion.options[2] = line.replace(
            /^(option 3:|c\)|option c:)\s*/i,
            ""
          );
        } else if (
          line.toLowerCase().startsWith("option 4:") ||
          line.toLowerCase().startsWith("d)") ||
          line.toLowerCase().startsWith("option d:")
        ) {
          currentQuestion.options[3] = line.replace(
            /^(option 4:|d\)|option d:)\s*/i,
            ""
          );
        } else if (
          line.toLowerCase().startsWith("correctanswer:") ||
          line.toLowerCase().startsWith("answer:")
        ) {
          const val = line.replace(/^(correctanswer:|answer:)\s*/i, "");
          if (val.toLowerCase() === "a" || val === "0")
            currentQuestion.correctAnswer = 0;
          else if (val.toLowerCase() === "b" || val === "1")
            currentQuestion.correctAnswer = 1;
          else if (val.toLowerCase() === "c" || val === "2")
            currentQuestion.correctAnswer = 2;
          else if (val.toLowerCase() === "d" || val === "3")
            currentQuestion.correctAnswer = 3;
          else currentQuestion.correctAnswer = parseInt(val) || 0;
        } else if (line.toLowerCase().startsWith("subject:")) {
          currentQuestion.subject = line.replace(/^subject:\s*/i, "");
        } else if (line.toLowerCase().startsWith("semester:")) {
          currentQuestion.semester =
            parseInt(line.replace(/^semester:\s*/i, "")) || 4;
        } else if (line.toLowerCase().startsWith("difficulty:")) {
          currentQuestion.difficulty = line.replace(/^difficulty:\s*/i, "");
        } else if (line.toLowerCase().startsWith("marks:")) {
          currentQuestion.marks =
            parseInt(line.replace(/^marks:\s*/i, "")) || 1;
        }
      }
    }

    if (currentQuestion) {
      questionsList.push(currentQuestion);
    }

    return questionsList.filter((q) => q.question && q.options.length >= 2);
  };

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    setImporting(true);
    setImportSummary(null);

    const fileExtension = selectedFile.name.split(".").pop().toLowerCase();
    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      if (fileExtension === "csv") {
        const response = await importCSV(formData);
        if (response.data.success) {
          setImportSummary({
            added: response.data.added,
            skipped: response.data.skipped,
          });
        }
      } else if (fileExtension === "xlsx" || fileExtension === "xls") {
        const response = await importExcel(formData);
        if (response.data.success) {
          setImportSummary({
            added: response.data.added,
            skipped: response.data.skipped,
          });
        }
      } else if (fileExtension === "pdf") {
        // PDF client-side parsing
        const reader = new FileReader();
        reader.onload = async () => {
          try {
            const pdfjs = await loadPdfJs();
            const arrayBuffer = reader.result;
            const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
            let fullText = "";

            for (let i = 1; i <= pdf.numPages; i++) {
              const page = await pdf.getPage(i);
              const textContent = await page.getTextContent();
              const pageText = textContent.items
                .map((item) => item.str)
                .join("\n");
              fullText += pageText + "\n";
            }

            const parsedQuestions = parseQuestionsFromText(fullText);
            if (parsedQuestions.length === 0) {
              setImportSummary({
                error:
                  "No structured questions found. Make sure the PDF follows the format guidelines.",
              });
              setImporting(false);
              return;
            }

            let added = 0;
            let skipped = 0;

            for (const q of parsedQuestions) {
              try {
                await createQuestion(q);
                added++;
              } catch (err) {
                skipped++;
              }
            }

            setImportSummary({ added, skipped });
            loadQuestions();
          } catch (err) {
            setImportSummary({
              error: "Failed to parse PDF file. Check file structure.",
            });
          }
          setImporting(false);
        };
        reader.readAsArrayBuffer(selectedFile);
        return;
      } else if (fileExtension === "txt") {
        // TXT client-side parsing
        const reader = new FileReader();
        reader.onload = async () => {
          const parsedQuestions = parseQuestionsFromText(reader.result);
          if (parsedQuestions.length === 0) {
            setImportSummary({
              error:
                "No structured questions found in text. Check formatting.",
            });
            setImporting(false);
            return;
          }

          let added = 0;
          let skipped = 0;

          for (const q of parsedQuestions) {
            try {
              await createQuestion(q);
              added++;
            } catch (err) {
              skipped++;
            }
          }

          setImportSummary({ added, skipped });
          loadQuestions();
          setImporting(false);
        };
        reader.readAsText(selectedFile);
        return;
      } else {
        setImportSummary({ error: "Unsupported file format." });
      }

      loadQuestions();
    } catch (err) {
      setImportSummary({
        error:
          err.response?.data?.message ||
          "An error occurred during file import.",
      });
    }
    setImporting(false);
  };

  const downloadCSVTemplate = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      "Question,Option1,Option2,Option3,Option4,CorrectAnswer,Subject,Semester,Difficulty,Marks\n" +
      '"What is React?","A JS library","A CSS framework","A Database","A Python compiler",0,"Web Technology",4,"Easy",1\n' +
      '"Explain MVC architecture.","Model View Controller","Main View Controller","Model Variable Connection","None of the above",0,"Software Engineering",5,"Medium",2';

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "questions_import_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="question-management">
      <div className="page-header">
        <div>
          <h1>Question Management</h1>
          <p>Create, edit and manage examination questions.</p>
        </div>
        <button
          className="import-trigger-btn"
          onClick={() => {
            setSelectedFile(null);
            setImportSummary(null);
            setShowImportModal(true);
          }}
        >
          <FaUpload /> Import Questions
        </button>
      </div>

      <QuestionForm
        onSave={handleSaveQuestion}
        editingQuestion={editingQuestion}
      />

      <QuestionTable
        questions={questions}
        onEdit={handleEditQuestion}
        onDelete={handleDeleteQuestion}
      />

      {/* Import Modal */}
      {showImportModal && (
        <div className="import-modal-overlay">
          <div className="import-modal-card">
            <button
              className="close-modal-btn"
              onClick={() => setShowImportModal(false)}
            >
              <FaTimes />
            </button>

            <h2>Import Questions Database</h2>
            <p className="subtitle">
              Upload files to add questions in bulk. Supported types: .csv, .xlsx, .xls, .pdf, .txt
            </p>

            <form onSubmit={handleFileUpload} className="import-form">
              <div className="file-drop-zone">
                <input
                  type="file"
                  id="questionsFile"
                  accept=".csv,.xlsx,.xls,.pdf,.txt"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  required
                />
                <label htmlFor="questionsFile">
                  <FaUpload className="upload-icon" />
                  <span>
                    {selectedFile
                      ? selectedFile.name
                      : "Drag & drop or click to choose a file"}
                  </span>
                </label>
              </div>

              {selectedFile && (
                <div className="file-details">
                  Selected: <strong>{selectedFile.name}</strong> (
                  {(selectedFile.size / 1024).toFixed(1)} KB)
                </div>
              )}

              {importSummary && (
                <div
                  className={`import-summary-alert ${
                    importSummary.error ? "error" : "success"
                  }`}
                >
                  {importSummary.error ? (
                    <>
                      <FaExclamationTriangle />
                      <span>{importSummary.error}</span>
                    </>
                  ) : (
                    <>
                      <FaCheckCircle />
                      <span>
                        Successfully imported{" "}
                        <strong>{importSummary.added}</strong> questions. (
                        <strong>{importSummary.skipped}</strong> skipped/duplicates)
                      </span>
                    </>
                  )}
                </div>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="download-template-btn"
                  onClick={downloadCSVTemplate}
                >
                  Download CSV Template
                </button>
                <button
                  type="submit"
                  className="submit-import-btn"
                  disabled={importing || !selectedFile}
                >
                  {importing ? "Importing..." : "Process Upload"}
                </button>
              </div>
            </form>

            <div className="format-guidelines">
              <h3>
                <FaQuestionCircle /> Format Guidelines
              </h3>
              <div className="format-scroll">
                <h4>1. For CSV & Excel:</h4>
                <p>Include the following column headers exactly:</p>
                <ul>
                  <li>
                    <code>Question</code>: The question text.
                  </li>
                  <li>
                    <code>Option1</code>, <code>Option2</code>,{" "}
                    <code>Option3</code>, <code>Option4</code>: The answer options.
                  </li>
                  <li>
                    <code>CorrectAnswer</code>: Index number of the correct option (0,
                    1, 2, or 3).
                  </li>
                  <li>
                    <code>Subject</code>: Subject name string.
                  </li>
                  <li>
                    <code>Semester</code>: Numeric semester.
                  </li>
                  <li>
                    <code>Difficulty</code>: <code>Easy</code>, <code>Medium</code>,
                    or <code>Hard</code>.
                  </li>
                  <li>
                    <code>Marks</code>: Numeric weight.
                  </li>
                </ul>

                <h4>2. For PDF & Text (Structured Format):</h4>
                <p>Your document must contain repeating structured blocks like:</p>
                <pre>
                  Question: What is React?{"\n"}
                  Option A: A JavaScript Library{"\n"}
                  Option B: A Python module{"\n"}
                  Option C: A styling tool{"\n"}
                  Option D: A database server{"\n"}
                  CorrectAnswer: 0{"\n"}
                  Subject: Web Tech{"\n"}
                  Semester: 4{"\n"}
                  Difficulty: Easy{"\n"}
                  Marks: 1
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuestionManagement;