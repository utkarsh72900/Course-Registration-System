const API_URL = 'http://localhost:5000/api';
const MAX_CREDITS = 10;

// Check auth
const token = localStorage.getItem('token');
let currentUser = null;

try {
    currentUser = JSON.parse(localStorage.getItem('currentUser'));
} catch (error) {
    localStorage.removeItem('currentUser');
}

if (!token || !currentUser) {
    window.location.href = 'auth.html';
}

document.getElementById('welcome-message').textContent = `Welcome, ${currentUser.name}!`;

// Course Data from Backend
let courses = [];
let selectedCourses = [];
let registeredCourses = [];
let currentProgram = '';

// DOM Elements
const programSelectionPage = document.getElementById("program-selection-page");
const coursePortal = document.getElementById("course-portal");
const changeProgramBtn = document.getElementById("change-program-btn");
const currentProgramTitle = document.getElementById("current-program-title");
const courseListEl = document.getElementById("course-list");
const selectedCoursesEl = document.getElementById("selected-courses");
const totalCreditsEl = document.getElementById("total-credits");
const registerBtn = document.getElementById("register-btn");
const modal = document.getElementById("modal");
const registeredListEl = document.getElementById("registered-list");
const closeModalBtn = document.getElementById("close-modal");
const printSlipBtn = document.getElementById("print-slip-btn");
const registeredStatus = document.getElementById("registered-status");
const registrationSlip = document.getElementById("registration-slip");
const slipDate = document.getElementById("slip-date");
const slipStudentName = document.getElementById("slip-student-name");
const slipStudentEmail = document.getElementById("slip-student-email");
const slipCourseList = document.getElementById("slip-course-list");
const slipTotalCredits = document.getElementById("slip-total-credits");
const printPreviewModal = document.getElementById("print-preview-modal");
const printPreviewBody = document.getElementById("print-preview-body");
const printNowBtn = document.getElementById("print-now-btn");
const closePrintPreviewBtn = document.getElementById("close-print-preview-btn");

// Initialize
async function init() {
    setupEventListeners();
    await loadExistingRegistration();
}

// Show Program Selection
function showProgramSelection() {
    if (registeredCourses.length > 0) {
        showAlreadyRegistered();
        return;
    }

    programSelectionPage.classList.remove('hidden');
    coursePortal.classList.add('hidden');
    changeProgramBtn.classList.add('hidden');
    
    // Clear selections when changing program
    selectedCourses = [];
    renderSelectedCourses();
}

async function selectProgram(program) {
    if (registeredCourses.length > 0) {
        showAlreadyRegistered();
        return;
    }

    currentProgram = program;
    currentProgramTitle.textContent = `${program} Courses`;
    
    // Fetch courses for this program
    try {
        const response = await fetch(`${API_URL}/courses?program=${encodeURIComponent(program)}`);
        if (response.ok) {
            courses = await response.json();
            renderCourses();
            
            // Switch views
            programSelectionPage.classList.add('hidden');
            coursePortal.classList.remove('hidden');
            changeProgramBtn.classList.remove('hidden');
        } else {
            const data = await readJsonResponse(response);
            alert(data.message || "Failed to fetch courses");
        }
    } catch (error) {
        console.error("Error fetching courses:", error);
    }
}

function renderCourses() {
    if (courses.length === 0) {
        courseListEl.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">No courses available for this program right now.</p>';
        return;
    }

    courseListEl.innerHTML = courses
        .map(course => createCourseCard(course))
        .join("");
}

function createCourseCard(course) {
    const isSelected = selectedCourses.some(c => c.id === course.id);

    return `
        <div class="course-card ${isSelected ? "selected" : ""}" data-id="${course.id}">
            <span class="code">${course.code}</span>
            <h3>${course.name}</h3>
            <p class="details">
                <strong>Instructor:</strong> ${course.instructor}<br>
                <strong>Schedule:</strong> ${course.schedule}
            </p>
            <p class="credits">${course.credits} Credits</p>
            <button class="${isSelected ? "remove-btn" : "add-btn"}" data-id="${course.id}">
                ${isSelected ? "Remove" : "Add Course"}
            </button>
        </div>
    `;
}

function renderSelectedCourses() {
    if (selectedCourses.length === 0) {
        selectedCoursesEl.innerHTML = '<p class="empty-message">No courses selected yet.</p>';
        registerBtn.disabled = true;
    } else {
        selectedCoursesEl.innerHTML = selectedCourses
            .map(course => `
                <div class="selected-item">
                    <span>${course.code} - ${course.name}</span>
                    <button data-id="${course.id}" aria-label="Remove ${course.code}">&times;</button>
                </div>
            `)
            .join("");
        registerBtn.disabled = false;
    }

    const total = selectedCourses.reduce((sum, course) => sum + course.credits, 0);
    totalCreditsEl.textContent = total;
}

function addCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (course && !selectedCourses.some(c => c.id === courseId)) {
        const currentTotal = selectedCourses.reduce((sum, c) => sum + c.credits, 0);
        if (currentTotal + course.credits > MAX_CREDITS) {
            alert(`Credit limit exceeded! You cannot register for more than ${MAX_CREDITS} credits.`);
            return;
        }

        selectedCourses.push(course);
        renderCourses();
        renderSelectedCourses();
    }
}

function removeCourse(courseId) {
    selectedCourses = selectedCourses.filter(c => c.id !== courseId);
    renderCourses();
    renderSelectedCourses();
}

async function registerCourses() {
    try {
        const courseIds = selectedCourses.map(c => c.id);
        const response = await fetch(`${API_URL}/courses/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ courseIds })
        });

        if (response.ok) {
            const data = await readJsonResponse(response);
            registeredCourses = data.courses || selectedCourses;
            registeredListEl.innerHTML = registeredCourses
                .map(course => `<li>${course.code} - ${course.name}</li>`)
                .join("");

            renderRegistrationSlip(registeredCourses);
            showAlreadyRegistered();
            modal.classList.remove("hidden");
            selectedCourses = [];
            renderCourses();
            renderSelectedCourses();
        } else {
            const data = await readJsonResponse(response);
            alert(data.message || "Failed to register courses");
        }
    } catch (error) {
        console.error("Registration error:", error);
        alert("An error occurred during registration.");
    }
}

async function loadExistingRegistration() {
    try {
        const response = await fetch(`${API_URL}/courses/my-courses`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            return;
        }

        registeredCourses = await response.json();
        if (registeredCourses.length > 0) {
            renderRegistrationSlip(registeredCourses);
            showAlreadyRegistered();
        }
    } catch (error) {
        console.error("Existing registration check failed:", error);
    }
}

function showAlreadyRegistered() {
    programSelectionPage.classList.add('hidden');
    coursePortal.classList.add('hidden');
    changeProgramBtn.classList.add('hidden');
    registeredStatus.classList.remove('hidden');
    registrationSlip.classList.remove('hidden');
}

function renderRegistrationSlip(courseList) {
    const totalCredits = courseList.reduce((sum, course) => sum + Number(course.credits), 0);

    slipDate.textContent = new Date().toLocaleString();
    slipStudentName.textContent = currentUser.name;
    slipStudentEmail.textContent = currentUser.email || 'Not available';
    slipTotalCredits.textContent = totalCredits;
    slipCourseList.innerHTML = courseList
        .map(course => `
            <tr>
                <td>${course.code}</td>
                <td>${course.name}</td>
                <td>${course.program}</td>
                <td>${course.credits}</td>
                <td>${course.schedule}</td>
            </tr>
        `)
        .join("");
}

function printSlip() {
    if (registeredCourses.length === 0) {
        alert("No registration slip is available yet.");
        return;
    }

    printPreviewBody.innerHTML = registrationSlip.innerHTML;
    printPreviewModal.classList.remove("hidden");
}

function closePrintPreview() {
    printPreviewModal.classList.add("hidden");
}

function printNow() {
    window.print();
}

function setupEventListeners() {
    // Program Card Clicks
    const programCards = document.querySelectorAll('.program-card');
    programCards.forEach(card => {
        card.addEventListener('click', () => {
            selectProgram(card.dataset.program);
        });
    });

    courseListEl.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            const courseId = parseInt(e.target.dataset.id);
            const isSelected = selectedCourses.some(c => c.id === courseId);

            if (isSelected) {
                removeCourse(courseId);
            } else {
                addCourse(courseId);
            }
        }
    });

    selectedCoursesEl.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            const courseId = parseInt(e.target.dataset.id);
            removeCourse(courseId);
        }
    });

    registerBtn.addEventListener("click", registerCourses);
    printSlipBtn.addEventListener("click", printSlip);
    printNowBtn.addEventListener("click", printNow);
    closePrintPreviewBtn.addEventListener("click", closePrintPreview);

    closeModalBtn.addEventListener("click", () => {
        modal.classList.add("hidden");
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.add("hidden");
        }
    });

    printPreviewModal.addEventListener("click", (e) => {
        if (e.target === printPreviewModal) {
            closePrintPreview();
        }
    });
}

async function readJsonResponse(response) {
    try {
        return await response.json();
    } catch (error) {
        return {};
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    window.location.href = 'auth.html';
}

init();
