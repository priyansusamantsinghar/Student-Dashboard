export const SEED_USERS = [
  { id: 1, name: "Priyanshu Sharma", email: "priyanshu@skylent.in", password: "student123", role: "student", avatar: "PS", enrolled: [1, 2, 3] },
  { id: 2, name: "Ananya Rao", email: "ananya@skylent.in", password: "student123", role: "student", avatar: "AR", enrolled: [1, 3] },
  { id: 3, name: "Rohan Mehta", email: "rohan@skylent.in", password: "student123", role: "student", avatar: "RM", enrolled: [2, 3] },
  { id: 4, name: "Admin", email: "admin@skylent.in", password: "admin123", role: "admin", avatar: "AD", enrolled: [] },
];

export const SEED_COURSES = [
  { id: 1, title: "Full-Stack Web Dev", instructor: "Dr. Alok Verma", duration: "12 weeks", level: "Intermediate", color: "#6366f1", emoji: "🌐", lessons: 36, students: 2 },
  { id: 2, title: "Data Science & ML", instructor: "Prof. Sneha Das", duration: "16 weeks", level: "Advanced", color: "#f59e0b", emoji: "🧠", lessons: 48, students: 2 },
  { id: 3, title: "UI/UX Design", instructor: "Ms. Priya Nair", duration: "8 weeks", level: "Beginner", color: "#10b981", emoji: "🎨", lessons: 24, students: 3 },
  { id: 4, title: "Cloud Computing", instructor: "Mr. Arjun Patel", duration: "10 weeks", level: "Intermediate", color: "#ef4444", emoji: "☁️", lessons: 30, students: 0 },
];

export const SEED_ASSIGNMENTS = [
  { id: 1, courseId: 1, title: "Build a REST API", due: "2026-05-25", points: 100 },
  { id: 2, courseId: 1, title: "Deploy on Vercel", due: "2026-06-01", points: 50 },
  { id: 3, courseId: 2, title: "EDA on Titanic Dataset", due: "2026-05-28", points: 80 },
  { id: 4, courseId: 2, title: "Train a Classification ML", due: "2026-06-05", points: 120 },
  { id: 5, courseId: 3, title: "Figma Prototype Redesign", due: "2026-05-22", points: 70 },
  { id: 6, courseId: 3, title: "User Research Report", due: "2026-05-30", points: 60 },
];

export const SEED_SUBMISSIONS = [
  { id: 1, assignmentId: 1, userId: 1, text: "Deployed at api.example.com", fileName: "rest_api.zip", fileData: null, fileSize: 0, submittedAt: "2026-05-20T10:00:00Z", grade: 92, feedback: "Excellent work!" },
  { id: 2, assignmentId: 3, userId: 1, text: "Notebook attached", fileName: "titanic.ipynb", fileData: null, fileSize: 0, submittedAt: "2026-05-19T14:30:00Z", grade: null, feedback: null },
  { id: 3, assignmentId: 5, userId: 2, text: "Figma link: figma.com/proto/abc", fileName: null, fileData: null, fileSize: 0, submittedAt: "2026-05-21T09:00:00Z", grade: 68, feedback: "Good prototype!" },
];

export function initLS() {
  if (!localStorage.getItem("sg_users")) localStorage.setItem("sg_users", JSON.stringify(SEED_USERS));
  if (!localStorage.getItem("sg_courses")) localStorage.setItem("sg_courses", JSON.stringify(SEED_COURSES));
  if (!localStorage.getItem("sg_assignments")) localStorage.setItem("sg_assignments", JSON.stringify(SEED_ASSIGNMENTS));
  if (!localStorage.getItem("sg_submissions")) localStorage.setItem("sg_submissions", JSON.stringify(SEED_SUBMISSIONS));
}

export const ls = {
  get: (k) => JSON.parse(localStorage.getItem(k) || "null"),
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};
