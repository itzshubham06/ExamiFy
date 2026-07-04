import React, { useState } from "react";
import {
  FaCog,
  FaUniversity,
  FaEnvelope,
  FaExclamationTriangle,
  FaTrashAlt,
  FaSave,
  FaCheckCircle,
} from "react-icons/fa";
import AdminSidebar from "../../Components/AdminSidebar/AdminSidebar";
import "./Settings.css";

function Settings() {
  const [institutionName, setInstitutionName] = useState(
    localStorage.getItem("institutionName") || "Engineering College"
  );
  const [supportEmail, setSupportEmail] = useState(
    localStorage.getItem("supportEmail") || "support@college.edu"
  );
  const [maxWarnings, setMaxWarnings] = useState(
    Number(localStorage.getItem("maxWarnings")) || 3
  );
  const [malpracticeAutoSubmit, setMalpracticeAutoSubmit] = useState(
    localStorage.getItem("malpracticeAutoSubmit") !== "false"
  );
  const [disableCopyPaste, setDisableCopyPaste] = useState(
    localStorage.getItem("disableCopyPaste") !== "false"
  );
  const [disableRightClick, setDisableRightClick] = useState(
    localStorage.getItem("disableRightClick") !== "false"
  );

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      localStorage.setItem("institutionName", institutionName);
      localStorage.setItem("supportEmail", supportEmail);
      localStorage.setItem("maxWarnings", maxWarnings.toString());
      localStorage.setItem("malpracticeAutoSubmit", malpracticeAutoSubmit.toString());
      localStorage.setItem("disableCopyPaste", disableCopyPaste.toString());
      localStorage.setItem("disableRightClick", disableRightClick.toString());

      // Notify other tabs/components
      window.dispatchEvent(new Event("storage"));

      setMessage("System configurations saved successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setError("Failed to save settings.");
    }
  };

  const handleClearHistory = () => {
    if (
      window.confirm(
        "Are you sure you want to clear all exam result history? This action is permanent."
      )
    ) {
      localStorage.removeItem("examResultsHistory");
      setMessage("Exam results history logs cleared!");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <AdminSidebar />
      </aside>

      <main className="admin-content">
        <header className="admin-header">
          <h1>
            <FaCog className="header-icon" /> System Settings
          </h1>
          <p>
            Configure institution parameters, secure proctoring options, and data log actions.
          </p>
        </header>

        {message && (
          <div className="settings-alert success">
            <FaCheckCircle /> {message}
          </div>
        )}

        {error && (
          <div className="settings-alert error">
            <FaExclamationTriangle /> {error}
          </div>
        )}

        <form onSubmit={handleSave} className="settings-form">
          {/* Section 1 */}
          <div className="settings-section">
            <h2>
              <FaUniversity className="section-icon" /> Institution Profile
            </h2>
            <div className="settings-grid">
              <div className="form-group">
                <label>Institution Name</label>
                <div className="input-with-icon">
                  <FaUniversity />
                  <input
                    type="text"
                    value={institutionName}
                    onChange={(e) => setInstitutionName(e.target.value)}
                    placeholder="e.g. Engineering College"
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>System Support Email</label>
                <div className="input-with-icon">
                  <FaEnvelope />
                  <input
                    type="email"
                    value={supportEmail}
                    onChange={(e) => setSupportEmail(e.target.value)}
                    placeholder="e.g. support@college.edu"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="settings-section">
            <h2>
              <FaExclamationTriangle className="section-icon" /> Malpractice & Security Policy
            </h2>
            <div className="settings-grid">
              <div className="form-group">
                <label>Maximum Allowed Violations</label>
                <select
                  value={maxWarnings}
                  onChange={(e) => setMaxWarnings(Number(e.target.value))}
                >
                  <option value={1}>1 Warning</option>
                  <option value={2}>2 Warnings</option>
                  <option value={3}>3 Warnings</option>
                  <option value={4}>4 Warnings</option>
                  <option value={5}>5 Warnings</option>
                </select>
              </div>

              <div className="form-group checkbox-group">
                <label className="switch-label">
                  <input
                    type="checkbox"
                    checked={malpracticeAutoSubmit}
                    onChange={(e) => setMalpracticeAutoSubmit(e.target.checked)}
                  />
                  <span>Auto-Submit Exam on Violation Limit</span>
                </label>
              </div>

              <div className="form-group checkbox-group">
                <label className="switch-label">
                  <input
                    type="checkbox"
                    checked={disableCopyPaste}
                    onChange={(e) => setDisableCopyPaste(e.target.checked)}
                  />
                  <span>Block Clipboard Shortcuts (Copy / Paste)</span>
                </label>
              </div>

              <div className="form-group checkbox-group">
                <label className="switch-label">
                  <input
                    type="checkbox"
                    checked={disableRightClick}
                    onChange={(e) => setDisableRightClick(e.target.checked)}
                  />
                  <span>Block Context Menu (Right-Click)</span>
                </label>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div className="settings-section">
            <h2>
              <FaTrashAlt className="section-icon" /> Data & Log Management
            </h2>
            <p className="section-desc">
              Clear exam results history permanently. This resets logs visible to the admin.
            </p>
            <button
              type="button"
              className="action-btn danger-btn"
              onClick={handleClearHistory}
            >
              <FaTrashAlt /> Clear Result Logs
            </button>
          </div>

          {/* Save Button */}
          <button type="submit" className="save-settings-btn">
            <FaSave /> Save Configurations
          </button>
        </form>
      </main>
    </div>
  );
}

export default Settings;
