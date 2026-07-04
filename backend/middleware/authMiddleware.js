const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Student = require("../models/Student");

const adminProtect = async (req, res, next) => {

  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {

    try {

      token =
        req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      const admin = await Admin.findById(
        decoded.id
      ).select("-password");

      if (!admin) {

        return res.status(401).json({
          success: false,
          message: "Admin not found",
        });

      }

      req.admin = admin;

      next();

    } catch (error) {

      return res.status(401).json({
        success: false,
        message: "Invalid token",
      });

    }

  }

  if (!token) {

    return res.status(401).json({
      success: false,
      message: "Authorization token missing",
    });

  }

};

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const student = await Student.findById(decoded.id).select("-password");

      if (!student) {
        return res.status(401).json({
          success: false,
          message: "Student not found",
        });
      }

      req.student = student;
      next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Invalid token",
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Authorization token missing",
    });
  }
};

module.exports = {
  adminProtect,
  protect,
};