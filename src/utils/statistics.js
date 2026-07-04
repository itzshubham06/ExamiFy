// ==========================================
// Statistics Utility
// Engineering College Online Examination System
// ==========================================


/**
 * Dashboard Summary
 */
export const getDashboardStatistics = (questions = [], exams = [], results = []) => {

  const totalStudents = new Set(
    results.map((result) => result.rollNumber)
  ).size;

  const totalResults = results.length;

  const totalQuestions = questions.length;

  const totalExams = exams.length;

  const passedStudents = results.filter(
    (result) => result.status === "PASS"
  ).length;

  const failedStudents = results.filter(
    (result) => result.status === "FAIL"
  ).length;

  const passPercentage =
    totalResults === 0
      ? 0
      : Number(
          (
            (passedStudents / totalResults) *
            100
          ).toFixed(1)
        );

  const failPercentage =
    totalResults === 0
      ? 0
      : Number(
          (
            (failedStudents / totalResults) *
            100
          ).toFixed(1)
        );

  const averagePercentage =
    totalResults === 0
      ? 0
      : Number(
          (
            results.reduce(
              (sum, result) =>
                sum + Number(result.percentage),
              0
            ) / totalResults
          ).toFixed(1)
        );

  return {
    totalStudents,
    totalResults,
    totalQuestions,
    totalExams,
    passedStudents,
    failedStudents,
    passPercentage,
    failPercentage,
    averagePercentage,
  };
};

/**
 * Subject-wise Performance
 */
export const getSubjectStatistics = (results = []) => {

  const map = {};

  results.forEach((result) => {

    if (!map[result.subject]) {

      map[result.subject] = {
        subject: result.subject,
        total: 0,
        percentage: 0,
      };

    }

    map[result.subject].total++;

    map[result.subject].percentage +=
      Number(result.percentage);

  });

  return Object.values(map).map((item) => ({

    subject: item.subject,

    totalStudents: item.total,

    averagePercentage:
      Number(
        (
          item.percentage /
          item.total
        ).toFixed(1)
      ),

  }));

};

/**
 * Semester-wise Performance
 */
export const getSemesterStatistics = (results = []) => {

  const map = {};

  results.forEach((result) => {

    if (!map[result.semester]) {

      map[result.semester] = {
        semester: result.semester,
        total: 0,
        percentage: 0,
      };

    }

    map[result.semester].total++;

    map[result.semester].percentage +=
      Number(result.percentage);

  });

  return Object.values(map).map((item) => ({

    semester: item.semester,

    averagePercentage:
      Number(
        (
          item.percentage /
          item.total
        ).toFixed(1)
      ),

    students: item.total,

  }));

};

/**
 * Difficulty-wise Questions
 */
export const getDifficultyStatistics = (questions = []) => {

  const stats = {
    Easy: 0,
    Medium: 0,
    Hard: 0,
  };

  questions.forEach((question) => {

    if (stats[question.difficulty] !== undefined) {

      stats[question.difficulty]++;

    }

  });

  return [

    {
      difficulty: "Easy",
      questions: stats.Easy,
    },

    {
      difficulty: "Medium",
      questions: stats.Medium,
    },

    {
      difficulty: "Hard",
      questions: stats.Hard,
    },

  ];

};

/**
 * Pass vs Fail
 */
export const getPassFailStatistics = (results = []) => {

  const pass = results.filter(
    (result) => result.status === "PASS"
  ).length;

  const fail = results.filter(
    (result) => result.status === "FAIL"
  ).length;

  return [

    {
      name: "Pass",
      value: pass,
    },

    {
      name: "Fail",
      value: fail,
    },

  ];

};

/**
 * Highest Performer
 */
export const getTopStudent = (results = []) => {

  if (results.length === 0) return null;

  return results.reduce((top, current) =>

    Number(current.percentage) >
    Number(top.percentage)

      ? current

      : top

  );

};

/**
 * Lowest Performer
 */
export const getLowestStudent = (results = []) => {

  if (results.length === 0) return null;

  return results.reduce((lowest, current) =>

    Number(current.percentage) <
    Number(lowest.percentage)

      ? current

      : lowest

  );

};

/**
 * Subject Distribution
 */
export const getQuestionDistribution = (questions = []) => {

  const distribution = {};

  questions.forEach((question) => {

    distribution[question.subject] =
      (distribution[question.subject] || 0) + 1;

  });

  return Object.keys(distribution).map((subject) => ({

    subject,

    questions: distribution[subject],

  }));

};

/**
 * Overall Analytics
 */
export const getAnalyticsReport = (questions = [], exams = [], results = []) => {

  return {

    dashboard: getDashboardStatistics(questions, exams, results),

    subjects: getSubjectStatistics(results),

    semesters: getSemesterStatistics(results),

    difficulty: getDifficultyStatistics(questions),

    passFail: getPassFailStatistics(results),

    distribution: getQuestionDistribution(questions),

    topStudent: getTopStudent(results),

    lowestStudent: getLowestStudent(results),

  };

};