import React from "react";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaClock,
  FaShieldAlt,
  FaChartBar,
  FaArrowRight
} from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* ================= HERO SECTION ================= */}

      <section className="hero">

        <div className="hero-left">

          <div className="badge">
           Welcome to our  Online Examination Portal
          </div>

          <h1>
            Online Examination
            <br />
            Management System
          </h1>

          <p>
            Our Online Examination Portal provides a smart and efficient 
            way to conduct engineering examinations. With secure authentication, 
            automated evaluation, instant result generation, and an intuitive interface, 
            the platform ensures a smooth examination experience for both students and administrators.
          </p>

          <div className="hero-buttons">

            <Link to="/login" className="btn-primary">
              Student Login
            </Link>

            <Link to="/AdminLogin" className="btn-secondary">
              Admin Login
            </Link>

          </div>

        </div>

        <div className="hero-right">

          <div className="hero-card">

            <FaGraduationCap className="hero-icon" />

            <h2>XYZ Institute of Technology</h2>

            <p>Official Examination Portal</p>

          </div>

        </div>

      </section>

      {/* ================= ABOUT ================= */}

      <section className="about">
        <h2>About Us</h2>
        <p className="about-text">
          Engineering College Online Examination Portal is a secure and efficient
          web-based platform developed to simplify the examination process for
          engineering institutions. The system enables students to appear for
          semester examinations online while providing administrators with complete
          control over exam creation, question management, result generation, and
          performance analysis.
        </p>

        <h3>Our Features</h3>
        <div className="feature-grid">
          <div>📚 Online Semester Examinations</div>
          <div>👨‍🎓 Secure Student Login</div>
          <div>👨‍💼 Admin Dashboard for Exam Management</div>
          <div>📝 Multiple Choice Question (MCQ) Support</div>
          <div>⏱️ Real-Time Exam Timer</div>
          <div>📊 Instant Result Generation</div>
          <div>📈 Performance Analysis and Reports</div>
          <div>🔒 Secure Authentication and Data Protection</div>
        </div>

        <div className="info-grid">
          <div className="card">
            <h3>Our Mission</h3>
            <p>
              To provide a modern, secure, and technology-driven examination
              platform that enhances the assessment experience.
            </p>
          </div>

          <div className="card">
            <h3>Our Vision</h3>
            <p>
              To become a reliable digital examination solution supporting fair,
              accessible, and innovative online assessments.
            </p>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}

      <section className="features">

        <h2>System Features</h2>

        <div className="feature-grid">

          <div className="feature-card">

            <FaLaptopCode />

            <h3>Online Exams</h3>

            <p>
              Conduct semester examinations from any approved location.
            </p>

          </div>

          <div className="feature-card">

            <FaClock />

            <h3>Live Timer</h3>

            <p>
              Automatic countdown with instant submission.
            </p>

          </div>

          <div className="feature-card">

            <FaShieldAlt />

            <h3>Secure Environment</h3>

            <p>
              Professional examination workflow and monitoring.
            </p>

          </div>

          <div className="feature-card">

            <FaChartBar />

            <h3>Performance Analytics</h3>

            <p>
              View marks, percentage, grades and graphical reports.
            </p>

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="cta">

        <h2>Ready to Begin?</h2>

        <p>
          Login to start your examination or manage examinations as an
          AdminLoginistrator.
        </p>

        <Link to="/login" className="start-btn">

          Start Examination

          <FaArrowRight />

        </Link>

      </section>
      {/* ================= RULES ================= */}

<section className="rules">

    <h2>Rules & Regulations</h2>

    <div className="rules-grid">

        <div className="rule-card">
            <h3>Identity Verification</h3>
            <p>
                Every student must log in using their registered
                Roll Number and Password before the examination starts.
            </p>
        </div>

        <div className="rule-card">
            <h3>No Malpractice</h3>
            <p>
                Any unfair means during the examination may lead
                to cancellation of the examination.
            </p>
        </div>

        <div className="rule-card">
            <h3>Internet Connection</h3>
            <p>
                Students should ensure a stable internet connection
                throughout the examination.
            </p>
        </div>

        <div className="rule-card">
            <h3>Auto Submission</h3>
            <p>
                The examination will automatically submit when the
                timer reaches zero.
            </p>
        </div>

    </div>

</section>


{/* ================= GUIDELINES ================= */}

<section className="guidelines">

    <h2>Examination Guidelines</h2>

    <ul>

        <li>✔ Read every question carefully before answering.</li>

        <li>✔ One question will be displayed at a time.</li>

        <li>✔ Use Previous and Next buttons to navigate.</li>

        <li>✔ Answers are automatically saved.</li>

        <li>✔ Do not refresh the browser.</li>

        <li>✔ Do not switch browser tabs during the examination.</li>

        <li>✔ Submit the examination before time expires.</li>

    </ul>

</section>


{/* ================= CONTACT ================= */}

<section className="contact">

    <h2>Contact Us</h2>

    <div className="contact-container">

        <div className="contact-card">

            <h3>XYZ Institute of Technology</h3>

            <p>
                Department of Computer Science & Engineering
            </p>

            <p>
                📍 Knowledge Park, Innovation Road
Tech City, Maharashtra – 441001
India
            </p>

            <p>
                📞 +91 9876512340
            </p>

            <p>
                ✉ examcell@college.edu.in
            </p>

        </div>

    </div>

</section>

    </div>
    
  );
}

export default Home;