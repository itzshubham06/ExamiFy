export const buildResultObject = ({
  student,
  examName,
  subject,
  semester,
  duration,
  timeTaken,
  result,
}) => {
  return {
    id: Date.now(),

    studentName: student.name,

    rollNumber: student.rollNo,

    branch: student.branch,

    semester,

    subject,

    examName,

    examDate: new Date().toLocaleString(),

    duration,

    timeTaken,

    totalQuestions: result.totalQuestions,

    attempted: result.attempted,

    correct: result.correct,

    wrong: result.wrong,

    unanswered: result.unanswered,

    marksObtained: result.marksObtained,

    totalMarks: result.totalMarks,

    percentage: result.percentage,

    grade: result.grade,

    status: result.status,
  };
};