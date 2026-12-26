
import S5 from "./semesters/s5.js";
import S6 from "./semesters/s6.js";
import S7 from "./semesters/s7.js";
import S8 from "./semesters/s8.js";
import S9 from "./semesters/s9.js";

import {
    calculateModuleGrade,
    calculateSemesterAverage
} from "./calculator.js";

import {
    loadStorage,
    saveStorage,
    setSavedMark
} from "./storage.js";

// Available semesters
const semesters = { S5, S6, S7, S8, S9 };

// Application state
let savedData = loadStorage();
let activeSemester = null;

// Main elements
const semesterGrid = document.getElementById("semesterGrid");
const themeToggle = document.getElementById("themeToggle");
const footer = document.querySelector(".footer");

// Create calculator section
const calculatorView = document.createElement("section");
calculatorView.id = "calculatorView";
calculatorView.hidden = true;
footer.before(calculatorView);

// Helpers
function formatMark(value) {
    return value === null ? "--" : value.toFixed(2) + "/20";
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// Open semester
function openSemester(semesterId) {
    const semester = semesters[semesterId];

    if (!semester) return;

    activeSemester = semesterId;

    document.querySelector(".hero").hidden = true;
    document.querySelector(".semester-section").hidden = true;

    calculatorView.hidden = false;

    renderCalculator(semester);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Return home
function goHome() {
    activeSemester = null;

    calculatorView.hidden = true;
    document.querySelector(".hero").hidden = false;
    document.querySelector(".semester-section").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Render calculator
function renderCalculator(semester) {
    const marks = savedData.marks[semester.id] || {};

    const result = calculateSemesterAverage(
        semester.modules,
        marks
    );

    calculatorView.innerHTML = `
        <div class="calculator-header">
            <button class="back-button" id="backButton">
                ← Back to semesters
            </button>

            <span class="section-label">CCI ACADEMIC CALCULATOR</span>

            <h2>${escapeHTML(semester.name)}</h2>

            <p>Enter your marks to calculate your academic average.</p>
        </div>

        <div class="average-panel">
            <div>
                <span class="average-label">Current average</span>
                <strong id="semesterAverage">
                    ${formatMark(result.average)}
                </strong>
            </div>

            <div class="average-progress">
                <span id="completionText">
                    ${result.completedModules} / ${result.totalModules} modules completed
                </span>

                <div class="progress-track">
                    <div
                        class="progress-fill"
                        id="progressFill"
                        style="width: ${result.progress}%"
                    ></div>
                </div>
            </div>
        </div>

        <div class="modules-list">
            ${semester.modules.map((module, index) => {
                const moduleMarks = marks[module.code] || {};
                const grade = calculateModuleGrade(module, moduleMarks);

                return `
                    <article class="module-card">
                        <div class="module-heading">
                            <div>
                                <span class="module-code">
                                    ${escapeHTML(module.code)}
                                </span>

                                <h3>${escapeHTML(module.name)}</h3>

                                <span class="module-info">
                                    Coefficient: ${module.coefficient}
                                    ${module.credits ? ` · Credits: ${module.credits}` : ""}
                                </span>
                            </div>

                            <div class="module-grade"
                                 id="grade-${index}">
                                ${grade.complete
                                    ? formatMark(grade.grade)
                                    : "--/20"}
                            </div>
                        </div>

                        ${module.evaluationNote ? `
                            <p class="evaluation-warning">
                                ${escapeHTML(module.evaluationNote)}
                            </p>
                        ` : ""}

                        <div class="assessment-grid">
                            ${module.assessments.map(assessment => `
                                <label class="assessment-field">
                                    <span>
                                        ${escapeHTML(assessment.label)}
                                        <small>${assessment.weight}%</small>
                                    </span>

                                    <input
                                        type="number"
                                        min="0"
                                        max="20"
                                        step="0.25"
                                        placeholder="00.00"
                                        class="mark-input"
                                        data-module="${escapeHTML(module.code)}"
                                        data-assessment="${escapeHTML(assessment.id)}"
                                        value="${moduleMarks[assessment.id] ?? ""}"
                                    >
                                </label>
                            `).join("")}
                        </div>
                    </article>
                `;
            }).join("")}
        </div>

        <div class="calculator-footer">
            <button class="back-button" id="bottomBackButton">
                ← Back to semesters
            </button>
            <span>Changes are saved automatically.</span>
        </div>
    `;

    document.getElementById("backButton")
        .addEventListener("click", goHome);

    document.getElementById("bottomBackButton")
        .addEventListener("click", goHome);
}

// Update calculations and save
function updateCalculator(input) {
    const moduleCode = input.dataset.module;
    const assessmentId = input.dataset.assessment;

    if (input.value !== "") {
        const value = Number(input.value);

        if (!Number.isFinite(value) || value < 0 || value > 20) {
            input.setCustomValidity("Enter a mark between 0 and 20.");
            input.reportValidity();
            return;
        }
    }

    input.setCustomValidity("");

    savedData = setSavedMark(
        savedData,
        activeSemester,
        moduleCode,
        assessmentId,
        input.value
    );

    saveStorage(savedData);

    refreshResults();
}

// Refresh results without rebuilding inputs
function refreshResults() {
    const semester = semesters[activeSemester];
    const marks = savedData.marks[activeSemester] || {};

    const result = calculateSemesterAverage(
        semester.modules,
        marks
    );

    document.getElementById("semesterAverage").textContent =
        formatMark(result.average);

    document.getElementById("completionText").textContent =
        `${result.completedModules} / ${result.totalModules} modules completed`;

    document.getElementById("progressFill").style.width =
        `${result.progress}%`;

    semester.modules.forEach((module, index) => {
        const grade = calculateModuleGrade(
            module,
            marks[module.code] || {}
        );

        document.getElementById(`grade-${index}`).textContent =
            grade.complete ? formatMark(grade.grade) : "--/20";
    });
}

// Semester selection
semesterGrid.addEventListener("click", event => {
    const card = event.target.closest(".semester-card");

    if (!card) return;

    openSemester(card.dataset.semester);
});

// Mark input changes
calculatorView.addEventListener("input", event => {
    if (!event.target.matches(".mark-input")) return;

    updateCalculator(event.target);
});

// Theme
function applyTheme() {
    document.body.classList.toggle(
        "light-mode",
        savedData.theme === "light"
    );

    themeToggle.textContent =
        savedData.theme === "light" ? "🌙" : "☀️";
}

themeToggle.addEventListener("click", () => {
    savedData.theme =
        savedData.theme === "light" ? "dark" : "light";

    saveStorage(savedData);
    applyTheme();
});

// Initialize
applyTheme();

console.log("CCI Grade initialized successfully.");
