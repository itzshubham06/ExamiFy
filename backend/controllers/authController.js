const Student = require("../models/Student");
const bcrypt = require("bcryptjs");

const generateToken = require("../utils/generateToken");
const Admin = require("../models/Admin");
const registerStudent = async (req, res) => {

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

    if (
      !name ||
      !email ||
      !password ||
      !rollNumber ||
      !department ||
      !semester ||
      !phone
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingStudent =
      await Student.findOne({
        $or: [
          { email },
          { rollNumber },
        ],
      });

    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message:
          "Student already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    const student =
      await Student.create({
        name,
        email,
        password:
          hashedPassword,
        rollNumber,
        department,
        semester,
        phone,
      });

    res.status(201).json({

      success: true,

      message:
        "Student registered successfully",

      student: {

        id: student._id,

        name: student.name,

        email: student.email,

        rollNumber:
          student.rollNumber,

        department:
          student.department,

        semester:
          student.semester,

      },

    });

  } catch (error) {

    console.error(error);

    res.status(500).json({

      success: false,

      message:
        "Server Error",

    });

  }

};
const loginStudent = async (req, res) => {

  try {

    const { email, rollNo, rollNumber, name, department, branch, semester, password } = req.body;

    const identifier = rollNo || rollNumber || email;

    if (!identifier || !password) {

      return res.status(400).json({
        success: false,
        message: "Email/Roll Number and Password are required",
      });

    }

    let student = await Student.findOne({
      $or: [
        { email: identifier },
        { rollNumber: identifier }
      ]
    });

    if (!student) {
      // Auto-register student if they don't exist
      const studentName = name || "New Student";
      const studentRoll = rollNo || rollNumber || identifier;
      const studentDept = department || branch || "Computer Science";
      
      let semNum = 1;
      if (semester) {
        if (typeof semester === 'string') {
          const matched = semester.match(/\d+/);
          semNum = matched ? Number(matched[0]) : 1;
        } else {
          semNum = Number(semester);
        }
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const generatedEmail = studentRoll.includes("@") ? studentRoll : `${studentRoll}@college.edu`;

      student = await Student.create({
        name: studentName,
        email: generatedEmail,
        password: hashedPassword,
        rollNumber: studentRoll,
        department: studentDept,
        semester: semNum,
        phone: "0000000000",
      });
    } else {
      // Student exists, check password
      const passwordMatch = await bcrypt.compare(password, student.password);
      if (!passwordMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid credentials",
        });
      }
    }

    const token = generateToken(
      student._id,
      student.role
    );

    res.status(200).json({

      success: true,

      message: "Login successful",

      token,

      student: {

        id: student._id,

        name: student.name,

        email: student.email,

        rollNumber: student.rollNumber,

        department: student.department,

        semester: student.semester,

        role: student.role,

      },

    });

  } catch (error) {

    console.error(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};
const getStudentProfile = async (req, res) => {

    res.status(200).json({

        success: true,

        student: req.student,

    });

};
const loginAdmin = async (req, res) => {

  try {

    const { email, password } = req.body;

    if (!email || !password) {

      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });

    }

    const admin = await Admin.findOne({ email });

    if (!admin) {

      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });

    }

    const match = await bcrypt.compare(
      password,
      admin.password
    );

    if (!match) {

      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });

    }

    const token = generateToken(
      admin._id,
      admin.role
    );

    res.status(200).json({

      success: true,

      message: "Admin login successful",

      token,

      admin: {

        id: admin._id,

        name: admin.name,

        email: admin.email,

        role: admin.role,

      },

    });

  } catch (error) {

    console.error(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

module.exports = {
  registerStudent,
  loginStudent,
  getStudentProfile,
  loginAdmin,
};