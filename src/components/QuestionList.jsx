import React, { useState } from "react";
import hrData from "../data/hr.json";
import techData from "../data/technical.json";
import codingData from "../data/coding.json";
import managerialData from "../data/managerial.json";

export default function QuestionList() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openModal, setOpenModal] = useState(null);

  const categories = ["All", "HR", "Technical", "Coding", "Managerial"];

  const allQuestions = [
    ...hrData,
    ...techData,
    ...codingData,
    ...managerialData,
  ];

  const filtered = allQuestions.filter(
    (q) =>
      (activeCategory === "All" || q.category === activeCategory) &&
      (q.question.toLowerCase().includes(search.toLowerCase()) ||
        q.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="container mt-4">
      <div className="row mb-4">
        <div className="col-md-10">
          <div className="input-group">
            <span className="input-group-text">🔍</span>
            <input
              type="text"
              placeholder="Search questions..."
              className="form-control"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
             <button className="input-group-text btn btn-danger" onClick={() => setSearch("")}> clear </button>
          </div>          
        </div>
        <div className="col-md-2 text-end">
          <button
            className="btn btn-danger"
            onClick={() => {
              localStorage.removeItem("loggedUser");
              window.location.href = "/login";
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4 justify-content-center">
        {categories.map((cat) => (
          <li className="nav-item" key={cat}>
            <button
              className={`nav-link ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
              
            >
              {cat}
            </button>
          </li>
        ))}
      </ul>

      {/* Cards */}
      <div className="row">
        {filtered.map((q) => (
          <div key={q.category + q.id} className="col-md-3 col-sm-6 mb-1">
            <div
              className="card shadow-sm text-center p-3 small-card"
              style={{ cursor: "pointer" }}
              onClick={() => setOpenModal(q)}
            >
              <h6 className="card-title mb-2">
                <span className="badge bg-primary me-2">{q.category}</span>
                {q.question}
              </h6>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {openModal && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{openModal.question}</h5>
                <button
                  className="btn-close"
                  onClick={() => setOpenModal(null)}
                ></button>
              </div>
              <div className="modal-body">
                <p className="text-muted">{openModal.answer}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
