const C = {
  navy: "#0f172a",
  ink: "#172033",
  blue: "#2563eb",
  sky: "#38bdf8",
  green: "#10b981",
  purple: "#7c3aed",
  amber: "#f59e0b",
  red: "#ef4444",
  paper: "#f8fafc",
  muted: "#64748b",
  line: "#dbeafe",
  white: "#ffffff",
};

const slides = [
  {
    kicker: "PROJECT OVERVIEW",
    title: "A web-based system makes course registration faster and controlled.",
    note: "Full-stack application for students to register, select a program, choose courses, and print a registration slip.",
    layout: "cover",
  },
  {
    kicker: "INTRODUCTION",
    title: "Manual registration creates delays that a web portal can remove.",
    bullets: [
      "Students need a simple place to register and select courses.",
      "Departments need clean records without duplicate entries.",
      "The system gives instant feedback and a printable proof slip.",
    ],
    proof: ["Student login", "Program selection", "Course registration", "Slip printing"],
  },
  {
    kicker: "PROBLEM STATEMENT",
    title: "Paper-based course registration is slow, repetitive, and error-prone.",
    bullets: [
      "Long queues and manual form checking",
      "Duplicate or repeated course registration",
      "Hard to track selected courses by student",
      "No instant registration proof for students",
    ],
    proof: ["Manual forms", "Data errors", "No central record", "Delayed confirmation"],
  },
  {
    kicker: "OBJECTIVES",
    title: "The project focuses on secure access, guided selection, and one-time registration.",
    bullets: [
      "Authenticate students with login and registration",
      "Show courses program-wise",
      "Limit course selection to 10 credits",
      "Block repeated registration for the same user",
      "Generate a printable registration slip",
    ],
    proof: ["Secure", "Organized", "Controlled", "Printable"],
  },
  {
    kicker: "TECH STACK",
    title: "A lightweight full-stack architecture powers the application.",
    layout: "tech",
    stacks: [
      ["Frontend", "HTML", "CSS", "JavaScript"],
      ["Backend", "Node.js", "Express.js", "REST APIs"],
      ["Database", "MySQL", "users", "courses", "user_courses"],
      ["Security", "JWT", "bcrypt", "Protected routes"],
    ],
  },
  {
    kicker: "ARCHITECTURE",
    title: "The browser, API server, and MySQL database work as one flow.",
    layout: "flow",
    steps: ["User Interface", "Fetch API", "Express Server", "MySQL Database", "JSON Response"],
  },
  {
    kicker: "AUTHENTICATION",
    title: "JWT and bcrypt protect student accounts and course actions.",
    bullets: [
      "Signup validates email and stores hashed passwords.",
      "Login verifies credentials and returns a JWT token.",
      "Protected routes read the token before allowing course registration.",
      "Forgot password lets users reset their password.",
    ],
    proof: ["Email validation", "Password hash", "JWT token", "Auth middleware"],
  },
  {
    kicker: "COURSE SELECTION",
    title: "Students choose a program, then select from relevant courses only.",
    layout: "programs",
    programs: [
      ["Computer Science", "Programming, DBMS, OS, Networks, Web Development"],
      ["Mathematics", "Calculus, Linear Algebra, Statistics, Differential Equations"],
      ["Physics", "Mechanics, Electricity, Quantum Physics, Thermodynamics"],
      ["English", "Composition, Literature, Creative Writing, Research Writing"],
    ],
  },
  {
    kicker: "REGISTRATION RULES",
    title: "The system prevents over-selection and repeated registration.",
    bullets: [
      "Maximum 10 credits can be selected.",
      "Selected courses can be added or removed before submission.",
      "After successful registration, the same user cannot register again.",
      "On next login, the user directly sees Already Registered status.",
    ],
    proof: ["10 credit limit", "One-time submit", "Already registered", "Stored history"],
  },
  {
    kicker: "PRINTABLE SLIP",
    title: "Students get a registration slip as immediate proof.",
    layout: "slip",
    rows: [
      ["Student", "Name and email"],
      ["Courses", "Code, name, program"],
      ["Details", "Credits and schedule"],
      ["Output", "Print preview and print action"],
    ],
  },
  {
    kicker: "DATABASE DESIGN",
    title: "Three core tables keep users, courses, and registrations normalized.",
    layout: "database",
    tables: [
      ["users", "id, name, email, password, created_at"],
      ["courses", "id, code, name, instructor, credits, schedule, program"],
      ["user_courses", "user_id, course_id, registered_at"],
    ],
  },
  {
    kicker: "API MODULES",
    title: "REST endpoints separate authentication and course workflows.",
    layout: "api",
    apis: [
      ["POST /api/auth/signup", "Create user account"],
      ["POST /api/auth/login", "Return JWT and user"],
      ["POST /api/auth/forgot-password", "Reset user password"],
      ["GET /api/courses", "List courses by program"],
      ["POST /api/courses/register", "Submit one-time registration"],
      ["GET /api/courses/my-courses", "Load saved registration slip"],
    ],
  },
  {
    kicker: "CONCLUSION",
    title: "The project delivers a secure, organized, and student-friendly registration workflow.",
    bullets: [
      "Reduces manual registration work",
      "Improves data accuracy with database storage",
      "Protects access with authentication",
      "Gives students a printable course slip",
      "Can be extended with admin and deployment features",
    ],
    proof: ["Future scope: email OTP, seat limits, admin dashboard, PDF download, online deployment"],
  },
];

function bg(slide, ctx, index) {
  ctx.addShape(slide, { x: 0, y: 0, w: ctx.W, h: ctx.H, fill: C.paper });
  ctx.addShape(slide, { x: 0, y: 0, w: 16, h: ctx.H, fill: index % 3 === 0 ? C.green : C.blue });
  ctx.addShape(slide, { x: 1040, y: -80, w: 300, h: 300, geometry: "ellipse", fill: "#e0f2fe" });
  ctx.addShape(slide, { x: 1110, y: 530, w: 170, h: 170, geometry: "ellipse", fill: "#dcfce7" });
}

function header(slide, ctx, s, index) {
  ctx.addText(slide, { x: 56, y: 34, w: 260, h: 22, text: s.kicker, fontSize: 12, bold: true, color: C.blue, typeface: ctx.fonts.body });
  ctx.addText(slide, { x: 56, y: 62, w: 830, h: 88, text: s.title, fontSize: 33, bold: true, color: C.ink, typeface: ctx.fonts.title, insets: { left: 0, right: 0, top: 0, bottom: 0 } });
  ctx.addText(slide, { x: 1120, y: 660, w: 90, h: 20, text: String(index).padStart(2, "0"), fontSize: 12, color: C.muted, align: "right" });
  ctx.addShape(slide, { x: 56, y: 156, w: 180, h: 2, fill: C.blue });
}

function bulletList(slide, ctx, items, x = 74, y = 198, w = 680) {
  items.forEach((item, i) => {
    const yy = y + i * 58;
    ctx.addShape(slide, { x, y: yy + 9, w: 10, h: 10, geometry: "ellipse", fill: i % 2 ? C.green : C.blue });
    ctx.addText(slide, { x: x + 24, y: yy, w, h: 38, text: item, fontSize: 21, color: C.ink, insets: { left: 0, right: 0, top: 0, bottom: 0 } });
  });
}

function chips(slide, ctx, items, x = 810, y = 205) {
  items.forEach((item, i) => {
    const yy = y + i * 70;
    ctx.addShape(slide, { x, y: yy, w: 330, h: 48, fill: i % 2 ? "#ecfdf5" : "#eff6ff", line: ctx.line(i % 2 ? "#bbf7d0" : "#bfdbfe", 1) });
    ctx.addText(slide, { x: x + 18, y: yy + 12, w: 290, h: 22, text: item, fontSize: 17, bold: true, color: i % 2 ? "#047857" : C.blue });
  });
}

function renderDefault(slide, ctx, s) {
  bulletList(slide, ctx, s.bullets);
  if (s.proof) chips(slide, ctx, s.proof);
}

function cover(slide, ctx, s) {
  ctx.addShape(slide, { x: 0, y: 0, w: ctx.W, h: ctx.H, fill: C.navy });
  ctx.addShape(slide, { x: 0, y: 0, w: 500, h: ctx.H, fill: "#111c35" });
  ctx.addShape(slide, { x: 760, y: -120, w: 430, h: 430, geometry: "ellipse", fill: "#1d4ed8" });
  ctx.addShape(slide, { x: 930, y: 410, w: 270, h: 270, geometry: "ellipse", fill: "#059669" });
  ctx.addText(slide, { x: 72, y: 88, w: 270, h: 24, text: "WEB TECHNOLOGY PROJECT", fontSize: 14, bold: true, color: C.sky });
  ctx.addText(slide, { x: 72, y: 150, w: 710, h: 164, text: "Course Registration System", fontSize: 62, bold: true, color: C.white, typeface: ctx.fonts.title });
  ctx.addText(slide, { x: 76, y: 340, w: 620, h: 70, text: s.note, fontSize: 24, color: "#cbd5e1" });
  [["Frontend", "HTML CSS JS"], ["Backend", "Node Express"], ["Database", "MySQL"], ["Security", "JWT bcrypt"]].forEach((m, i) => {
    const x = 76 + i * 270;
    ctx.addShape(slide, { x, y: 520, w: 230, h: 86, fill: "#ffffff14", line: ctx.line("#ffffff2a", 1) });
    ctx.addText(slide, { x: x + 18, y: 538, w: 190, h: 24, text: m[0], fontSize: 18, bold: true, color: C.white });
    ctx.addText(slide, { x: x + 18, y: 568, w: 190, h: 24, text: m[1], fontSize: 15, color: "#bfdbfe" });
  });
}

function tech(slide, ctx, s) {
  s.stacks.forEach((stack, i) => {
    const x = 72 + (i % 2) * 560;
    const y = 200 + Math.floor(i / 2) * 190;
    ctx.addShape(slide, { x, y, w: 480, h: 140, fill: C.white, line: ctx.line("#cbd5e1", 1) });
    ctx.addText(slide, { x: x + 24, y: y + 20, w: 180, h: 28, text: stack[0], fontSize: 22, bold: true, color: C.blue });
    ctx.addText(slide, { x: x + 24, y: y + 66, w: 420, h: 42, text: stack.slice(1).join("  |  "), fontSize: 20, color: C.ink });
  });
}

function flow(slide, ctx, s) {
  s.steps.forEach((step, i) => {
    const x = 74 + i * 225;
    ctx.addShape(slide, { x, y: 284, w: 170, h: 90, fill: i % 2 ? "#ecfdf5" : C.white, line: ctx.line(i % 2 ? "#86efac" : "#bfdbfe", 2) });
    ctx.addText(slide, { x: x + 14, y: 312, w: 142, h: 34, text: step, fontSize: 18, bold: true, color: C.ink, align: "center" });
    if (i < s.steps.length - 1) {
      ctx.addShape(slide, { x: x + 178, y: 326, w: 34, h: 4, fill: C.blue });
      ctx.addShape(slide, { x: x + 207, y: 319, w: 14, h: 18, geometry: "triangle", fill: C.blue });
    }
  });
  ctx.addText(slide, { x: 135, y: 440, w: 960, h: 50, text: "Request and response cycle keeps the interface dynamic without reloading the full application.", fontSize: 24, color: C.muted, align: "center" });
}

function programs(slide, ctx, s) {
  s.programs.forEach((p, i) => {
    const x = 72 + (i % 2) * 560;
    const y = 200 + Math.floor(i / 2) * 172;
    ctx.addShape(slide, { x, y, w: 492, h: 122, fill: C.white, line: ctx.line("#bfdbfe", 1) });
    ctx.addText(slide, { x: x + 22, y: y + 20, w: 430, h: 26, text: p[0], fontSize: 23, bold: true, color: C.blue });
    ctx.addText(slide, { x: x + 22, y: y + 58, w: 420, h: 38, text: p[1], fontSize: 16, color: C.muted });
  });
}

function slip(slide, ctx, s) {
  ctx.addShape(slide, { x: 92, y: 194, w: 900, h: 360, fill: C.white, line: ctx.line("#cbd5e1", 2) });
  ctx.addText(slide, { x: 122, y: 222, w: 360, h: 34, text: "Course Registration Slip", fontSize: 26, bold: true, color: C.ink });
  s.rows.forEach((row, i) => {
    const yy = 292 + i * 56;
    ctx.addText(slide, { x: 130, y: yy, w: 180, h: 26, text: row[0], fontSize: 18, bold: true, color: C.blue });
    ctx.addText(slide, { x: 330, y: yy, w: 540, h: 26, text: row[1], fontSize: 18, color: C.ink });
    ctx.addShape(slide, { x: 122, y: yy + 38, w: 820, h: 1, fill: "#e5e7eb" });
  });
  chips(slide, ctx, ["Print preview", "Permanent proof", "Total credits"], 1010, 246);
}

function database(slide, ctx, s) {
  s.tables.forEach((t, i) => {
    const x = 100 + i * 360;
    ctx.addShape(slide, { x, y: 228, w: 300, h: 210, fill: C.white, line: ctx.line("#bfdbfe", 2) });
    ctx.addText(slide, { x: x + 18, y: 252, w: 250, h: 28, text: t[0], fontSize: 24, bold: true, color: C.blue });
    ctx.addText(slide, { x: x + 18, y: 304, w: 250, h: 78, text: t[1], fontSize: 17, color: C.ink });
  });
  ctx.addText(slide, { x: 210, y: 500, w: 820, h: 48, text: "user_courses creates the many-to-many relationship between students and selected courses.", fontSize: 23, color: C.muted, align: "center" });
}

function api(slide, ctx, s) {
  s.apis.forEach((api, i) => {
    const x = i % 2 === 0 ? 72 : 650;
    const y = 190 + Math.floor(i / 2) * 92;
    ctx.addShape(slide, { x, y, w: 520, h: 62, fill: C.white, line: ctx.line("#dbeafe", 1) });
    ctx.addText(slide, { x: x + 18, y: y + 12, w: 250, h: 20, text: api[0], fontSize: 15, bold: true, color: C.purple });
    ctx.addText(slide, { x: x + 18, y: y + 34, w: 440, h: 18, text: api[1], fontSize: 15, color: C.ink });
  });
}

export async function renderSlide(presentation, ctx, index) {
  const slide = presentation.slides.add();
  const s = slides[index - 1];
  if (s.layout === "cover") {
    cover(slide, ctx, s);
    return slide;
  }
  bg(slide, ctx, index);
  header(slide, ctx, s, index);
  if (s.layout === "tech") tech(slide, ctx, s);
  else if (s.layout === "flow") flow(slide, ctx, s);
  else if (s.layout === "programs") programs(slide, ctx, s);
  else if (s.layout === "slip") slip(slide, ctx, s);
  else if (s.layout === "database") database(slide, ctx, s);
  else if (s.layout === "api") api(slide, ctx, s);
  else renderDefault(slide, ctx, s);
  return slide;
}
