require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const connectDB = require("../config/db");
const Admin = require("../models/Admin");

const seedAdmin = async () => {

    try {

        await connectDB();

        const existingAdmin = await Admin.findOne({
            email: "admin@college.com"
        });

        if (existingAdmin) {

            console.log("⚠️ Admin already exists");

            process.exit();

        }

        const hashedPassword = await bcrypt.hash(
            "admin123",
            10
        );

        const admin = await Admin.create({

            name: "System Administrator",

            email: "admin@college.com",

            password: hashedPassword,

            role: "admin",

        });

        console.log("✅ Admin Created Successfully");

        console.log(admin);

        process.exit();

    }

    catch (error) {

        console.error(error);

        process.exit(1);

    }

};

seedAdmin();