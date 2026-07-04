/**
 * Calculate examination result
 * @param {Array} questions
 * @param {Object} answers
 * @param {Number} passingPercentage
 */

export const calculateResult = (
  questions,
  answers,
  passingPercentage = 40
) => {

  let correct = 0;
  let wrong = 0;
  let unanswered = 0;

  questions.forEach((question) => {

    const selectedAnswer = answers[question.id];

    if (selectedAnswer === undefined) {

      unanswered++;

    } else if (selectedAnswer === question.answer) {

      correct++;

    } else {

      wrong++;

    }

  });

  const attempted = correct + wrong;

  const totalQuestions = questions.length;

  const marksObtained = correct;

  const totalMarks = totalQuestions;

  const percentage =
    totalQuestions === 0
      ? 0
      : Number(
          (
            (marksObtained / totalMarks) *
            100
          ).toFixed(2)
        );

  const grade = calculateGrade(percentage);

  const status =
    percentage >= passingPercentage
      ? "PASS"
      : "FAIL";

  return {

    totalQuestions,

    attempted,

    correct,

    wrong,

    unanswered,

    marksObtained,

    totalMarks,

    percentage,

    grade,

    status,

  };

};

/**
 * Calculate Grade
 */

export const calculateGrade = (
  percentage
) => {

  if (percentage >= 90) return "A+";

  if (percentage >= 80) return "A";

  if (percentage >= 70) return "B+";

  if (percentage >= 60) return "B";

  if (percentage >= 50) return "C";

  if (percentage >= 40) return "D";

  return "F";

};