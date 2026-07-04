const fs = require("fs");
const csv = require("csv-parser");
const XLSX = require("xlsx");

const Question = require("../models/Question");


/*
=========================================
Create Question
POST /api/questions
=========================================
*/

const createQuestion = async (req, res) => {

    try {

        const {
            question,
            options,
            correctAnswer,
            subject,
            semester,
            difficulty,
            marks,
        } = req.body;

        // Validation

        if (
            !question ||
            !options ||
            !correctAnswer &&
            correctAnswer !== 0 ||
            !subject ||
            !semester
        ) {

            return res.status(400).json({

                success: false,

                message: "Please provide all required fields."

            });

        }

        if (!Array.isArray(options) || options.length !== 4) {

            return res.status(400).json({

                success: false,

                message: "Exactly 4 options are required."

            });

        }

        const newQuestion = await Question.create({

            question,

            options,

            correctAnswer,

            subject,

            semester,

            difficulty,

            marks,

            createdBy:
                req.admin?.name || "Admin"

        });

        res.status(201).json({

            success: true,

            message: "Question created successfully",

            question: newQuestion

        });

    }

    catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
/*
=========================================
Get All Questions
GET /api/questions
=========================================
*/

const getQuestions = async (req, res) => {

    try {

        const {

            search,

            subject,

            semester,

            difficulty,

            page = 1,

            limit = 10,

            sort = "createdAt",

            order = "desc",

        } = req.query;

        const query = {};

        // Search

        if (search) {

            query.question = {

                $regex: search,

                $options: "i",

            };

        }

        // Subject Filter

        if (subject) {

            query.subject = subject;

        }

        // Semester Filter

        if (semester) {

            query.semester = Number(semester);

        }

        // Difficulty Filter

        if (difficulty) {

            query.difficulty = difficulty;

        }

        const totalQuestions =

            await Question.countDocuments(query);

        const questions =

            await Question.find(query)

                .sort({

                    [sort]:

                        order === "asc"

                            ? 1

                            : -1,

                })

                .skip((page - 1) * limit)

                .limit(Number(limit));

        res.status(200).json({

            success: true,

            currentPage: Number(page),

            totalPages: Math.ceil(

                totalQuestions / limit

            ),

            totalQuestions,

            questions,

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};
/*
=========================================
Get Question By ID
GET /api/questions/:id
=========================================
*/

const getQuestionById = async (req, res) => {

    try {

        const question = await Question.findById(

            req.params.id

        );

        if (!question) {

            return res.status(404).json({

                success: false,

                message: "Question not found",

            });

        }

        res.status(200).json({

            success: true,

            question,

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

/*
=========================================
Update Question
PUT /api/questions/:id
=========================================
*/

const updateQuestion = async (req, res) => {

    try {

        const {
            question,
            options,
            correctAnswer,
            subject,
            semester,
            difficulty,
            marks,
            isActive,
        } = req.body;

        const existingQuestion = await Question.findById(
            req.params.id
        );

        if (!existingQuestion) {

            return res.status(404).json({
                success: false,
                message: "Question not found",
            });

        }

        // Validate options if provided
        if (
            options &&
            (!Array.isArray(options) || options.length !== 4)
        ) {

            return res.status(400).json({
                success: false,
                message: "Question must have exactly 4 options.",
            });

        }

        existingQuestion.question =
            question ?? existingQuestion.question;

        existingQuestion.options =
            options ?? existingQuestion.options;

        existingQuestion.correctAnswer =
            correctAnswer ?? existingQuestion.correctAnswer;

        existingQuestion.subject =
            subject ?? existingQuestion.subject;

        existingQuestion.semester =
            semester ?? existingQuestion.semester;

        existingQuestion.difficulty =
            difficulty ?? existingQuestion.difficulty;

        existingQuestion.marks =
            marks ?? existingQuestion.marks;

        existingQuestion.isActive =
            isActive ?? existingQuestion.isActive;

        const updatedQuestion =
            await existingQuestion.save();

        res.status(200).json({

            success: true,

            message: "Question updated successfully",

            question: updatedQuestion,

        });

    }

    catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};
/*
=========================================
Delete Question
DELETE /api/questions/:id
=========================================
*/

const deleteQuestion = async (req, res) => {

    try {

        const question = await Question.findById(req.params.id);

        if (!question) {

            return res.status(404).json({
                success: false,
                message: "Question not found",
            });

        }

        await question.deleteOne();

        res.status(200).json({

            success: true,

            message: "Question deleted successfully",

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

/*
=========================================
Bulk Delete Questions
DELETE /api/questions/bulk-delete
=========================================
*/

const bulkDeleteQuestions = async (req, res) => {

    try {

        const { questionIds } = req.body;

        if (!questionIds || questionIds.length === 0) {

            return res.status(400).json({

                success: false,

                message: "Question IDs are required",

            });

        }

        await Question.deleteMany({

            _id: {

                $in: questionIds,

            },

        });

        res.status(200).json({

            success: true,

            message: "Questions deleted successfully",

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

/*
=========================================
Question Statistics
GET /api/questions/statistics
=========================================
*/

const getQuestionStatistics = async (req, res) => {

    try {

        const totalQuestions =
            await Question.countDocuments();

        const activeQuestions =
            await Question.countDocuments({
                isActive: true,
            });

        const inactiveQuestions =
            await Question.countDocuments({
                isActive: false,
            });

        const subjectStatistics =
            await Question.aggregate([
                {
                    $group: {
                        _id: "$subject",
                        total: { $sum: 1 },
                    },
                },
                {
                    $sort: { total: -1 },
                },
            ]);

        const semesterStatistics =
            await Question.aggregate([
                {
                    $group: {
                        _id: "$semester",
                        total: { $sum: 1 },
                    },
                },
                {
                    $sort: { _id: 1 },
                },
            ]);

        const difficultyStatistics =
            await Question.aggregate([
                {
                    $group: {
                        _id: "$difficulty",
                        total: { $sum: 1 },
                    },
                },
            ]);

        res.status(200).json({

            success: true,

            statistics: {

                totalQuestions,

                activeQuestions,

                inactiveQuestions,

                subjectStatistics,

                semesterStatistics,

                difficultyStatistics,

            },

        });

    }

    catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};
/*
=========================================
Export Questions
GET /api/questions/export
=========================================
*/

const exportQuestions = async (req, res) => {

    try {

        const questions = await Question.find();

        const headers = [
            "Question",
            "Option1",
            "Option2",
            "Option3",
            "Option4",
            "CorrectAnswer",
            "Subject",
            "Semester",
            "Difficulty",
            "Marks"
        ];

        const rows = questions.map(question => [

            question.question,

            question.options[0],

            question.options[1],

            question.options[2],

            question.options[3],

            question.correctAnswer,

            question.subject,

            question.semester,

            question.difficulty,

            question.marks

        ]);

        const csvData = [

            headers.join(","),

            ...rows.map(row => row.join(","))

        ].join("\n");

        res.header("Content-Type", "text/csv");

        res.attachment("questions.csv");

        return res.send(csvData);

    }

    catch (error) {

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};
/*
=========================================
Import Questions CSV
POST /api/questions/import/csv
=========================================
*/

const importQuestionsCSV = async (req, res) => {

    try {

        const results = [];

        fs.createReadStream(req.file.path)

            .pipe(csv())

            .on("data", (data) => {

                results.push(data);

            })

            .on("end", async () => {

                let added = 0;

                let skipped = 0;

                for (const row of results) {

                    const exists = await Question.findOne({

                        question: row.Question

                    });

                    if (exists) {

                        skipped++;

                        continue;

                    }

                    await Question.create({

                        question: row.Question,

                        options: [

                            row.Option1,

                            row.Option2,

                            row.Option3,

                            row.Option4

                        ],

                        correctAnswer: Number(row.CorrectAnswer),

                        subject: row.Subject,

                        semester: Number(row.Semester),

                        difficulty: row.Difficulty,

                        marks: Number(row.Marks)

                    });

                    added++;

                }

                fs.unlinkSync(req.file.path);

                res.json({

                    success: true,

                    added,

                    skipped

                });

            });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
/*
=========================================
Import Questions Excel
POST /api/questions/import/excel
=========================================
*/

const importQuestionsExcel = async (req, res) => {

    try {

        const workbook = XLSX.readFile(req.file.path);

        const sheet = workbook.SheetNames[0];

        const rows = XLSX.utils.sheet_to_json(

            workbook.Sheets[sheet]

        );

        let added = 0;

        let skipped = 0;

        for (const row of rows) {

            const exists = await Question.findOne({

                question: row.Question

            });

            if (exists) {

                skipped++;

                continue;

            }

            await Question.create({

                question: row.Question,

                options: [

                    row.Option1,

                    row.Option2,

                    row.Option3,

                    row.Option4

                ],

                correctAnswer: Number(row.CorrectAnswer),

                subject: row.Subject,

                semester: Number(row.Semester),

                difficulty: row.Difficulty,

                marks: Number(row.Marks)

            });

            added++;

        }

        fs.unlinkSync(req.file.path);

        res.json({

            success: true,

            added,

            skipped

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = {

    createQuestion,

    getQuestions,

    getQuestionById,

    updateQuestion,

    deleteQuestion,

    bulkDeleteQuestions,

    getQuestionStatistics,

    exportQuestions,

    importQuestionsCSV,

    importQuestionsExcel

};