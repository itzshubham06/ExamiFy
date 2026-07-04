const Student = require("../models/Student");
const bcrypt = require("bcryptjs");

/*
=========================================
Create Student
POST /api/students
=========================================
*/

const createStudent = async (req, res) => {

    try {

        const {
            name,
            email,
            password,
            rollNumber,
            department,
            semester,
            phone,
        } = req.body;

        const existingStudent = await Student.findOne({
            $or: [
                { email },
                { rollNumber }
            ]
        });

        if (existingStudent) {

            return res.status(400).json({
                success: false,
                message: "Student already exists"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({

            name,
            email,
            password: hashedPassword,
            rollNumber,
            department,
            semester,
            phone,

        });

        res.status(201).json({

            success: true,
            message: "Student created successfully",
            student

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
Get Student By ID
GET /api/students/:id
=========================================
*/

const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id).select("-password");
        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }
        res.json({
            success: true,
            student
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
/*
=========================================
Get Students
Search + Filter + Pagination + Sorting
GET /api/students
=========================================
*/

const getStudents = async (req, res) => {

    try {

        const {
            search,
            department,
            semester,
            page = 1,
            limit = 10,
            sort = "createdAt",
            order = "desc",
        } = req.query;

        const query = {};

        // Search
        if (search) {

            query.$or = [

                {
                    name: {
                        $regex: search,
                        $options: "i",
                    },
                },

                {
                    email: {
                        $regex: search,
                        $options: "i",
                    },
                },

                {
                    rollNumber: {
                        $regex: search,
                        $options: "i",
                    },
                },

            ];

        }

        // Department Filter
        if (department) {

            query.department = department;

        }

        // Semester Filter
        if (semester) {

            query.semester = Number(semester);

        }

        const totalStudents =
            await Student.countDocuments(query);

        const students =
            await Student.find(query)

                .select("-password")

                .sort({
                    [sort]:
                        order === "asc"
                            ? 1
                            : -1,
                })

                .skip(
                    (page - 1) * limit
                )

                .limit(Number(limit));

        res.status(200).json({

            success: true,

            currentPage: Number(page),

            totalPages: Math.ceil(
                totalStudents / limit
            ),

            totalStudents,

            students,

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
Update Student
PUT /api/students/:id
=========================================
*/

const updateStudent = async (req, res) => {

    try {

        const student = await Student.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
            }

        ).select("-password");

        if (!student) {

            return res.status(404).json({

                success: false,

                message: "Student not found"

            });

        }

        res.json({

            success: true,

            message: "Student updated",

            student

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
Delete Student
DELETE /api/students/:id
=========================================
*/

const deleteStudent = async (req, res) => {

    try {

        const student = await Student.findById(req.params.id);

        if (!student) {

            return res.status(404).json({

                success: false,

                message: "Student not found"

            });

        }

        await student.deleteOne();

        res.json({

            success: true,

            message: "Student deleted"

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
Bulk Delete Students
DELETE /api/students/bulk-delete
=========================================
*/

const deleteMultipleStudents = async (req, res) => {

    try {

        const { studentIds } = req.body;

        if (!studentIds || studentIds.length === 0) {

            return res.status(400).json({

                success: false,

                message: "Student IDs required",

            });

        }

        await Student.deleteMany({

            _id: {

                $in: studentIds,

            },

        });

        res.json({

            success: true,

            message: "Students deleted successfully",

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
Update Student Status
PATCH /api/students/status
=========================================
*/

const updateStudentStatus = async (req, res) => {

    try {

        const {

            studentIds,

            status,

        } = req.body;

        await Student.updateMany(

            {

                _id: {

                    $in: studentIds,

                },

            },

            {

                status,

            }

        );

        res.json({

            success: true,

            message: "Student status updated",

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
Student Statistics
GET /api/students/statistics
=========================================
*/

const getStudentStatistics = async (req, res) => {

    try {

        const totalStudents =
            await Student.countDocuments();

        const activeStudents =
            await Student.countDocuments({

                status: "Active",

            });

        const inactiveStudents =
            await Student.countDocuments({

                status: "Inactive",

            });

        const departments =
            await Student.aggregate([

                {

                    $group: {

                        _id: "$department",

                        total: {

                            $sum: 1,

                        },

                    },

                },

            ]);

        res.json({

            success: true,

            statistics: {

                totalStudents,

                activeStudents,

                inactiveStudents,

                departments,

            },

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};
const exportStudents = async (req, res) => {

    try {

        const students = await Student
            .find()
            .select("-password");

        const headers = [

            "Name",

            "Email",

            "Roll Number",

            "Department",

            "Semester",

            "Phone",

            "Status"

        ];

        const rows = students.map(student => [

            student.name,

            student.email,

            student.rollNumber,

            student.department,

            student.semester,

            student.phone,

            student.status

        ]);

        const csv = [

            headers.join(","),

            ...rows.map(row => row.join(","))

        ].join("\n");

        res.header(

            "Content-Type",

            "text/csv"

        );

        res.attachment(

            "students.csv"

        );

        return res.send(csv);

    }

    catch (error) {

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};
const csv = require("csv-parser");

const fs = require("fs");

const importStudentsCSV = async (req,res)=>{

try{

const results=[];

fs.createReadStream(req.file.path)

.pipe(csv())

.on("data",(data)=>{

results.push(data);

})

.on("end",async()=>{

let added=0;

let skipped=0;

for(const student of results){

const exists=await Student.findOne({

$or:[

{

email:student.email

},

{

rollNumber:student.rollNumber

}

]

});

if(exists){

skipped++;

continue;

}

const hashedPassword=

await bcrypt.hash(

student.password,

10

);

await Student.create({

...student,

password:hashedPassword

});

added++;

}

fs.unlinkSync(req.file.path);

res.json({

success:true,

added,

skipped

});

});

}

catch(error){

res.status(500).json({

success:false,

message:error.message

});

}

};

//===================================================================
// import Excel
// ==================================================================
const XLSX=require("xlsx");

const importStudentsExcel=async(req,res)=>{

try{

const workbook=

XLSX.readFile(

req.file.path

);

const sheet=

workbook.SheetNames[0];

const students=

XLSX.utils.sheet_to_json(

workbook.Sheets[sheet]

);

let added=0;

let skipped=0;

for(const student of students){

const exists=

await Student.findOne({

$or:[

{

email:student.email

},

{

rollNumber:student.rollNumber

}

]

});

if(exists){

skipped++;

continue;

}

student.password=

await bcrypt.hash(

student.password,

10

);

await Student.create(student);

added++;

}

fs.unlinkSync(req.file.path);

res.json({

success:true,

added,

skipped

});

}

catch(error){

res.status(500).json({

success:false,

message:error.message

});

}

};

module.exports = {

    createStudent,

    getStudents,

    getStudentById,

    updateStudent,

    deleteStudent,

    deleteMultipleStudents,

    updateStudentStatus,

    getStudentStatistics,
    exportStudents,   
     importStudentsCSV,
     importStudentsExcel

};