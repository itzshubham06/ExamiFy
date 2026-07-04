import React from "react";
import {
  FaPaperPlane,
  FaSpinner,
} from "react-icons/fa";
import "./SubmitButton.css";

function SubmitButton({
  onClick,
  loading = false,
  disabled = false,
}) {
  return (
    <div className="submit-container">

      <button
        className="submit-button"
        onClick={onClick}
        disabled={loading || disabled}
      >

        {loading ? (
          <>
            <FaSpinner className="spinner" />
            Submitting...
          </>
        ) : (
          <>
            <FaPaperPlane />
            Submit Examination
          </>
        )}

      </button>

    </div>
  );
}

export default SubmitButton;
