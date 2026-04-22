const mongoose = require("mongoose");
const Employee = require("./models/employee");

const MONGO_URL = "mongodb://127.0.0.1:27017/employeeDB";

// ✅ Common image path for all employees
const commonImagePath = "/uploads/emp_image.jpg";

const sampleEmployees = [
  { name: "Ravi Kumar", email: "ravi@example.com", role: "Developer", image: commonImagePath },
  { name: "Priya Sharma", email: "priya@example.com", role: "Designer", image: commonImagePath },
  { name: "Aman Verma", email: "aman@example.com", role: "Manager", image: commonImagePath },
  { name: "Suman Joshi", email: "suman@example.com", role: "HR", image: commonImagePath },
  { name: "Rahul Singh", email: "rahul@example.com", role: "DevOps", image: commonImagePath },
  { name: "Neha Tiwari", email: "neha@example.com", role: "Support", image: commonImagePath },
  { name: "Karan Mehta", email: "karan@example.com", role: "Frontend", image: commonImagePath },
  { name: "Meena Yadav", email: "meena@example.com", role: "QA Engineer", image: commonImagePath },
  { name: "Deepak Choudhary", email: "deepak@example.com", role: "Backend", image: commonImagePath },
  { name: "Anjali Rana", email: "anjali@example.com", role: "Team Lead", image: commonImagePath },
  { name: "Rohit Bhagat", email: "rohit@example.com", role: "Full Stack", image: commonImagePath },
  { name: "Sneha Kapoor", email: "sneha@example.com", role: "Intern", image: commonImagePath },
  { name: "Aditya Chauhan", email: "aditya@example.com", role: "Project Manager", image: commonImagePath },
  { name: "Pooja Bansal", email: "pooja@example.com", role: "SEO Analyst", image: commonImagePath },
  { name: "Harsh Gupta", email: "harsh@example.com", role: "Security Analyst", image: commonImagePath }
];

mongoose.connect(MONGO_URL)
  .then(async () => {
    await Employee.deleteMany({});
    await Employee.insertMany(sampleEmployees);
    console.log("✅ 15 Employees Inserted!");
    mongoose.connection.close();
  });
