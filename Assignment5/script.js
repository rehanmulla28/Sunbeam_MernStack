// ==========================================
// ASSIGNMENT 5: STUDENT MANAGEMENT SYSTEM
// Using JavaScript Objects, Arrays and Methods
// ==========================================

// STEP 1: CREATE ARRAY OF STUDENT OBJECTS

const students = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true,
  },

  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true,
  },

  {
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false,
  },

  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true,
  },

  {
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true,
  },

  {
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true,
  },
];

// ==========================================
// 1. DISPLAY ALL STUDENT RECORDS
// ==========================================

console.log("1. ALL STUDENT RECORDS");

console.table(students);

// ==========================================
// 2. DISPLAY NAME, EMAIL AND COURSE USING MAP()
// ==========================================

console.log("2. STUDENT NAME, EMAIL AND COURSE");

const studentDetails = students.map((student) => {
  return {
    name: student.name,
    email: student.email,
    course: student.course,
  };
});

console.table(studentDetails);

// ==========================================
// 3. DISPLAY MERN STACK STUDENTS USING FILTER()
// ==========================================

console.log("3. STUDENTS ENROLLED IN MERN STACK");

const mernStudents = students.filter((student) => {
  return student.course === "MERN Stack";
});

console.table(mernStudents);

// ==========================================
// 4. DISPLAY STUDENTS SCORING MORE THAN 75
// USING FILTER()
// ==========================================

console.log("4. STUDENTS SCORING MORE THAN 75 MARKS");

const highScorers = students.filter((student) => {
  return student.marks > 75;
});

console.table(highScorers);

// ==========================================
// 5. FIND STUDENT WHOSE ID IS 3 USING FIND()
// ==========================================

console.log("5. STUDENT WITH ID 3");

const studentById = students.find((student) => {
  return student.id === 3;
});

console.log(studentById);

// ==========================================
// 6. SORT STUDENTS BY MARKS IN DESCENDING ORDER
// USING SORT()
// ==========================================

console.log("6. STUDENTS SORTED BY MARKS (DESCENDING)");

const sortedStudents = [...students].sort((a, b) => {
  return b.marks - a.marks;
});

console.table(sortedStudents);

// ==========================================
// 7. DISPLAY ALL STUDENT NAMES IN UPPERCASE
// USING MAP()
// ==========================================

console.log("7. STUDENT NAMES IN UPPERCASE");

const upperCaseNames = students.map((student) => {
  return student.name.toUpperCase();
});

console.log(upperCaseNames);

// ==========================================
// END OF PROGRAM
// ==========================================

console.log("STUDENT MANAGEMENT SYSTEM COMPLETED");
