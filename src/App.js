import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import "./App.css";

// Pages
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Instructions from "./pages/Instructions/Instructions";
import Exam from "./pages/Exam/Exam";
import Result from "./pages/Result/Result";
import Review from "./pages/Review/Review";
import History from "./pages/History/History";
import AdminLogin from "./pages/AdminLogin/AdminLogin";
import Admin from "./pages/Admin/Admin";
import ExamManagement from "./pages/ExamManagement/ExamManagement";
import QuestionManagement from "./pages/QuestionManagement/QuestionManagement";
import StudentResults from "./pages/StudentResults/StudentResults";
import AssignQuestions from "./pages/AssignQuestions/AssignQuestions";
import Statistics from "./pages/Statistics/Statistics";
import Settings from "./pages/Settings/Settings";


// Components
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";
import AdminProtectedRoute from "./Components/AdminProtectedRoute/AdminProtectedRoute";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <BrowserRouter>

      <div className="app">

        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main className="main-content">

          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />
            <Route path="/exam" element={<Exam />} />
<Route path="/result" element={<Result />} />

            <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

            <Route
              path="/instructions"
              element={
                <ProtectedRoute>
                  <Instructions />
                </ProtectedRoute>
              }
            />

            <Route
  path="/admin/exams"
  element={
    <AdminProtectedRoute>
      <ExamManagement />
    </AdminProtectedRoute>
  }
/>
<Route
  path="/admin/questions"
  element={
    <AdminProtectedRoute>
      <QuestionManagement />
    </AdminProtectedRoute>
  }
/>

<Route
  path="/admin/exams/:id/questions"
  element={
    <AdminProtectedRoute>
      <AssignQuestions />
    </AdminProtectedRoute>
  }
/>

            <Route
  path="/admin/results"
  element={
    <AdminProtectedRoute>
      <StudentResults />
    </AdminProtectedRoute>
  }
/>
<Route
    path="/admin/statistics"
    element={
        <AdminProtectedRoute>
            <Statistics />
        </AdminProtectedRoute>
    }
/>
<Route
    path="/admin/settings"
    element={
        <AdminProtectedRoute>
            <Settings />
        </AdminProtectedRoute>
    }
/>

            <Route
  path="/review"
  element={<Review />}
/>

            <Route
  path="/history"
  element={<History />}
/>

  <Route
    path="/AdminLogin"
    element={<AdminLogin />}
  />
  <Route
    path="/admin-login"
    element={<AdminLogin />}
  />
<Route
    path="/admin"
    element={
        <AdminProtectedRoute>
            <Admin />
        </AdminProtectedRoute>
    }
/>

          </Routes>

        </main>

        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;
