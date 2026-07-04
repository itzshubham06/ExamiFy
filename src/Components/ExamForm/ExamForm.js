import React, { useEffect, useState } from "react";
import "./ExamForm.css";

const initialForm = {
  examName: "",
  subject: "Programming",
  semester: "Semester 4",
  branch: "Computer Science",
  duration: 30,
  totalQuestions: 20,
  passingMarks: 40,
  startDate: "",
  endDate: "",
  published: false,
  status: "Draft",
};

function ExamForm({ onSave, editingExam }) {

  const [formData, setFormData] =
    useState(initialForm);

  useEffect(() => {

    if (editingExam) {

      setFormData(editingExam);

    } else {

      setFormData(initialForm);

    }

  }, [editingExam]);

  const handleChange = (e) => {

    const { name, value, type, checked } =
      e.target;

    setFormData({

      ...formData,

      [name]:
        type === "checkbox"
          ? checked
          : value,

    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!formData.examName.trim()) {

      alert("Please enter Exam Name");

      return;

    }

    if (!formData.startDate) {

      alert("Please select Start Date");

      return;

    }

    if (!formData.endDate) {

      alert("Please select End Date");

      return;

    }

    onSave(formData);

    setFormData(initialForm);

  };

  return (

    <form
      className="exam-form"
      onSubmit={handleSubmit}
    >

      <h2>

        {editingExam
          ? "Update Exam"
          : "Create Examination"}

      </h2>

      {/* Exam Name */}

      <input
        type="text"
        name="examName"
        placeholder="Exam Name"
        value={formData.examName}
        onChange={handleChange}
      />

      {/* Subject */}

      <select
        name="subject"
        value={formData.subject}
        onChange={handleChange}
      >

        <option>Programming</option>
        <option>Mathematics</option>
        <option>DBMS</option>
        <option>Operating Systems</option>
        <option>Computer Networks</option>
        <option>Data Structures</option>
        <option>Software Engineering</option>

      </select>

      {/* Semester */}

      <select
        name="semester"
        value={formData.semester}
        onChange={handleChange}
      >

        <option>Semester 1</option>
        <option>Semester 2</option>
        <option>Semester 3</option>
        <option>Semester 4</option>
        <option>Semester 5</option>
        <option>Semester 6</option>
        <option>Semester 7</option>
        <option>Semester 8</option>

      </select>

      {/* Branch */}

      <select
        name="branch"
        value={formData.branch}
        onChange={handleChange}
      >

        <option>Computer Science</option>

        <option>Information Technology</option>

        <option>Electronics</option>

        <option>Electrical</option>

        <option>Mechanical</option>

        <option>Civil</option>

      </select>

      {/* Duration */}

      <input
        type="number"
        name="duration"
        placeholder="Duration"
        value={formData.duration}
        onChange={handleChange}
      />

      {/* Total Questions */}

      <input
        type="number"
        name="totalQuestions"
        placeholder="Total Questions"
        value={formData.totalQuestions}
        onChange={handleChange}
      />

      {/* Passing Marks */}

      <input
        type="number"
        name="passingMarks"
        placeholder="Passing Marks"
        value={formData.passingMarks}
        onChange={handleChange}
      />

      {/* Start Date */}

      <div className="date-group">

        <label>

          Start Date

        </label>

        <input
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
        />

      </div>

      {/* End Date */}

      <div className="date-group">

        <label>

          End Date

        </label>

        <input
          type="date"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
        />

      </div>

      {/* Published */}

      <label className="publish-box">

        <input
          type="checkbox"
          name="published"
          checked={formData.published}
          onChange={handleChange}
        />

        Publish Examination

      </label>

      {/* Status */}

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
      >

        <option>Draft</option>

        <option>Published</option>

        <option>Active</option>

        <option>Completed</option>

      </select>

      <button
        type="submit"
      >

        {editingExam
          ? "Update Exam"
          : "Create Exam"}

      </button>

    </form>

  );

}

export default ExamForm;