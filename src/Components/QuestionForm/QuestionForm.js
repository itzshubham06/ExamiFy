import React, { useEffect, useState } from "react";
import "./QuestionForm.css";

const initialState = {
  question: "",
  options: ["", "", "", ""],
  correctAnswer: 0,
  subject: "Programming",
  semester: 4,
  difficulty: "Easy",
  marks: 1,
};

function QuestionForm({ onSave, editingQuestion }) {

  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingQuestion) {
      setFormData(editingQuestion);
    } else {
      setFormData(initialState);
    }
  }, [editingQuestion]);

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]:
name==="semester" ||
name==="correctAnswer" ||
name==="marks"
? Number(value)
: value,
    });

  };

  const handleOptionChange = (index, value) => {

    const updatedOptions = [...formData.options];

    updatedOptions[index] = value;

    setFormData({
      ...formData,
      options: updatedOptions,
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!formData.question.trim()) {
      alert("Please enter a question.");
      return;
    }

    if (
      formData.options.some(
        (option) => option.trim() === ""
      )
    ) {
      alert("All four options are required.");
      return;
    }

    onSave(formData);

    setFormData(initialState);

  };

  return (

    <form
      className="question-form"
      onSubmit={handleSubmit}
    >

      <h2>
        {editingQuestion
          ? "Edit Question"
          : "Add New Question"}
      </h2>

      <textarea
        name="question"
        placeholder="Enter Question"
        rows="3"
        value={formData.question}
        onChange={handleChange}
      />

      <div className="options-grid">

        {formData.options.map((option, index) => (

          <input
            key={index}
            type="text"
            placeholder={`Option ${index + 1}`}
            value={option}
            onChange={(e) =>
              handleOptionChange(
                index,
                e.target.value
              )
            }
          />

        ))}

      </div>

      <div className="form-row">

        <div>

          <label>Correct Answer</label>

          <select
           name="correctAnswer"
value={formData.correctAnswer}
            onChange={handleChange}
          >

            <option value={0}>Option 1</option>
            <option value={1}>Option 2</option>
            <option value={2}>Option 3</option>
            <option value={3}>Option 4</option>

          </select>

        </div>

        <div>

          <label>Subject</label>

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

        </div>

        <div>

          <label>Semester</label>

          <select
            name="semester"
            value={formData.semester}
            onChange={handleChange}
          >

            <option value={1}>Semester 1</option>
<option value={2}>Semester 2</option>
<option value={3}>Semester 3</option>
<option value={4}>Semester 4</option>
<option value={5}>Semester 5</option>
<option value={6}>Semester 6</option>
<option value={7}>Semester 7</option>
<option value={8}>Semester 8</option>

          </select>

        </div>

        <div>

          <label>Difficulty</label>

          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
          >

            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>

          </select>
          <div>

<label>Marks</label>

<input
type="number"
name="marks"
value={formData.marks}
min="1"
max="10"
onChange={handleChange}
/>

</div>

        </div>

      </div>

      <button
        className="save-question-btn"
        type="submit"
      >
        {editingQuestion
          ? "Update Question"
          : "Save Question"}
      </button>

    </form>

  );

}

export default QuestionForm;