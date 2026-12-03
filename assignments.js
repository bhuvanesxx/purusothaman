/*
  ADD YOUR ASSIGNMENTS HERE
  -------------------------
  - Paths are relative to index.html (the dashboard), which sits next to the FRONTEND folder.
  - Use forward slashes / in paths, even on Windows.
  - Folder names are CASE-SENSITIVE on GitHub Pages / Linux, so they match your real folders exactly
    (e.g. HTML/day1 is lowercase, JS/DAY1 is uppercase).
  - Spaces in a path are written as %20 (e.g. "full%20form").
  - React projects need a dev server (npm run dev), so they link to http://localhost:5173/ instead.
*/

const assignmentData = [
  {
    id: "html",
    name: "HTML",
    folder: "HTML",
    short: "Markup & page structure",
    description: "Daily HTML assignments",
    icon: "5",
    color: "#e6532f",
    days: [
      {
        name: "Day 1",
        tasks: [
          { title: "Story Page", path: "FRONTEND/HTML/day1/story.html" }
        ]
      },
      {
        name: "Day 2",
        tasks: [
          { title: "Day 2 Notes (PDF)", path: "FRONTEND/HTML/day2/day2.pdf" }
        ]
      },
      {
        name: "Day 3",
        tasks: [
          { title: "Task 1", path: "FRONTEND/HTML/day3/task1.html" },
          { title: "Task 2", path: "FRONTEND/HTML/day3/task2.html" }
        ]
      },
      {
        name: "Day 4",
        tasks: [
          { title: "Task 1", path: "FRONTEND/HTML/day4/task1.html" },
          { title: "Task 2 - Home", path: "FRONTEND/HTML/day4/task2/index.html" },
          { title: "Task 2 - About", path: "FRONTEND/HTML/day4/task2/my%20website/about.html" },
          { title: "Task 2 - Contact", path: "FRONTEND/HTML/day4/task2/my%20website/contact.html" }
        ]
      },
      {
        name: "Day 5",
        tasks: [
          { title: "Task 1", path: "FRONTEND/HTML/day5/task.html" },
          { title: "Task 2", path: "FRONTEND/HTML/day5/task2.html" }
        ]
      },
      {
        name: "Day 6",
        tasks: [
          { title: "Day 6 Task", path: "FRONTEND/HTML/day6/index.html" }
        ]
      },
      {
        name: "Day 7",
        tasks: [
          { title: "Full Page", path: "FRONTEND/HTML/day7/full.html" }
        ]
      },
      {
        name: "Full Form",
        tasks: [
          { title: "Full Form Website", path: "FRONTEND/HTML/full%20form/index.html" }
        ]
      }
    ]
  },
  {
    id: "css",
    name: "CSS",
    folder: "CSS",
    short: "Styles, layout & responsive design",
    description: "Daily CSS assignments",
    icon: "✳",
    color: "#2868d7",
    days: [
      { name: "Day 1", tasks: [ { title: "Day 1 Task", path: "FRONTEND/CSS/day1/index.html" } ] },
      { name: "Day 3", tasks: [ { title: "Part Time Packer", path: "FRONTEND/CSS/day3/part-time-packer.html" } ] },
      { name: "Day 4", tasks: [ { title: "Day 4 Task", path: "FRONTEND/CSS/day4/index.html" } ] },
      { name: "Day 5", tasks: [ { title: "Day 5 Task", path: "FRONTEND/CSS/day5/index.html" } ] },
      { name: "Day 6", tasks: [ { title: "Day 6 Task", path: "FRONTEND/CSS/day6/index.html" } ] },
      { name: "Day 7", tasks: [ { title: "Day 7 Task", path: "FRONTEND/CSS/day7/index.html" } ] },
      { name: "Day 8", tasks: [ { title: "Day 8 Task", path: "FRONTEND/CSS/day8/index.html" } ] },
      { name: "Day 9", tasks: [ { title: "Day 9 Task", path: "FRONTEND/CSS/day9/index.html" } ] }
    ]
  },
  {
    id: "javascript",
    name: "JavaScript",
    folder: "JS",
    short: "Logic & interactivity",
    description: "Daily JavaScript assignments",
    icon: "JS",
    color: "#b68b00",
    days: [
      { name: "Day 1",  tasks: [ { title: "Day 1 Task",  path: "FRONTEND/JS/DAY1/index.html" } ] },
      { name: "Day 2",  tasks: [ { title: "Day 2 Task",  path: "FRONTEND/JS/DAY2/index.html" } ] },
      { name: "Day 3",  tasks: [ { title: "Day 3 Task",  path: "FRONTEND/JS/DAY3/index.html" } ] },
      { name: "Day 4",  tasks: [ { title: "Day 4 Task",  path: "FRONTEND/JS/DAY4/index.html" } ] },
      { name: "Day 5",  tasks: [ { title: "Day 5 Tasks", path: "FRONTEND/JS/DAY5/index.html" } ] },
      { name: "Weekend 1", tasks: [ { title: "Weekend Tasks", path: "FRONTEND/JS/WEEKEND1/index.html" } ] },
      { name: "Day 6",  tasks: [ { title: "Day 6 Task",  path: "FRONTEND/JS/DAY6/index.html" } ] },
      { name: "Day 7",  tasks: [ { title: "Day 7 Task",  path: "FRONTEND/JS/DAY7/index.html" } ] },
      { name: "Day 8",  tasks: [ { title: "Day 8 Task",  path: "FRONTEND/JS/DAY8/index.html" } ] },
      { name: "Day 9",  tasks: [ { title: "Day 9 Task",  path: "FRONTEND/JS/DAY9/index.html" } ] },
      { name: "Day 10", tasks: [ { title: "Day 10 Task", path: "FRONTEND/JS/DAY10/index.html" } ] },
      { name: "Day 11", tasks: [ { title: "Day 11 Task", path: "FRONTEND/JS/DAY11/index.html" } ] },
      { name: "Day 12", tasks: [ { title: "Day 12 Task", path: "FRONTEND/JS/DAY12/index.html" } ] },
      { name: "Day 13", tasks: [ { title: "Day 13 Task", path: "FRONTEND/JS/DAY13/index.html" } ] },
      { name: "Day 14", tasks: [ { title: "Day 14 Task", path: "FRONTEND/JS/DAY14/index.html" } ] },
      { name: "Day 15", tasks: [ { title: "Day 15 Task", path: "FRONTEND/JS/DAY15/index.html" } ] },
      { name: "Day 16", tasks: [ { title: "Day 16 Task", path: "FRONTEND/JS/DAY16/index.html" } ] },
      {
        name: "Day 17",
        tasks: [
          { title: "Login",     path: "FRONTEND/JS/DAY17/login.html" },
          { title: "Register",  path: "FRONTEND/JS/DAY17/register.html" },
          { title: "Dashboard", path: "FRONTEND/JS/DAY17/Dashboard.html" }
        ]
      },
      { name: "Day 18", tasks: [ { title: "Day 18 Task", path: "FRONTEND/JS/DAY18/index.html" } ] },
      {
        name: "Class Work",
        tasks: [
          { title: "Class Work - Index", path: "FRONTEND/JS/CLASS%20WORK/index.html" },
          { title: "Adding",             path: "FRONTEND/JS/CLASS%20WORK/adding.html" },
          { title: "Card",               path: "FRONTEND/JS/CLASS%20WORK/card.html" },
          { title: "JSON",               path: "FRONTEND/JS/CLASS%20WORK/json.html" }
        ]
      }
    ]
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    folder: "TAILWINDCSS",
    short: "Utility-first styling",
    description: "Daily Tailwind CSS assignments",
    icon: "≈",
    color: "#0b9f9a",
    days: [
      { name: "Day 1",   tasks: [ { title: "Tailwind Day 1",   path: "FRONTEND/TAILWINDCSS/DAY1/index.html" } ] },
      { name: "Weekend", tasks: [ { title: "Tailwind Weekend", path: "FRONTEND/TAILWINDCSS/WEEKEND/index.html" } ] }
    ]
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    folder: "BOOTSTRAP",
    short: "Components & responsive grids",
    description: "Daily Bootstrap assignments",
    icon: "B",
    color: "#7952b3",
    days: [
      { name: "Day 1", tasks: [ { title: "Bootstrap Basics", path: "FRONTEND/BOOTSTRAP/DAY1/index.html" } ] },
      { name: "Day 2", tasks: [ { title: "Bootstrap Day 2",  path: "FRONTEND/BOOTSTRAP/DAY2/index.html" } ] }
    ]
  },
  {
    id: "react",
    name: "React",
    folder: "REACT",
    short: "Components & UI development",
    description: "React needs a dev server: open the project folder in a terminal, run npm install, then npm run dev (Vite opens at http://localhost:5173/).",
    icon: "⚛",
    color: "#159ac0",
    days: [
      {
        name: "Day 1",
        tasks: [
          { title: "myapp", path: "http://localhost:5173/", note: "Folder: FRONTEND/REACT/DAY1/myapp" }
        ]
      },
      {
        name: "Day 2",
        tasks: [
          { title: "project", path: "http://localhost:5173/", note: "Folder: FRONTEND/REACT/DAY2/project" }
        ]
      },
      {
        name: "Day 3",
        tasks: [
          { title: "student", path: "http://localhost:5173/", note: "Folder: FRONTEND/REACT/DAY3/student" }
        ]
      },
      {
        name: "Day 6",
        tasks: [
          { title: "my-app", path: "http://localhost:5173/", note: "Folder: FRONTEND/REACT/DAY6/my-app" }
        ]
      },
      {
        name: "Day 7",
        tasks: [
          { title: "myfirstapp", path: "http://localhost:5173/", note: "Folder: FRONTEND/REACT/DAY7/myfirstapp" }
        ]
      }
    ]
  },
  {
    id: "basic",
    name: "Basic",
    folder: "BASIC",
    short: "Git class & first page",
    description: "Basic setup assignments",
    icon: "⌘",
    color: "#555f6d",
    days: [
      { name: "Day 1", tasks: [ { title: "Git Class Notes", path: "FRONTEND/BASIC/DAY1/gitclass.txtI.txt" } ] },
      { name: "Day 2", tasks: [ { title: "Day 2 Page",      path: "FRONTEND/BASIC/DAY2/day2.HTML" } ] }
    ]
  }
  ,{
    id: "sql",
    name: "SQL",
    folder: "SQL",
    short: "Database queries & practice",
    description: "Your original SQL class notes and practice files. Click a file to open or download it.",
    icon: "DB",
    color: "#16836b",
    days: [
      {
        name: "Day 1",
        tasks: [
          { title: "SQL Notes (PDF)", path: "FRONTEND/SQL/DAY1/brush%2002%20Nov%202026.pdf", note: "PDF class notes" }
        ]
      },
      {
        name: "Day 2",
        tasks: [
          { title: "Product SQL", path: "FRONTEND/SQL/DAY2/task2product.sql", note: "SQL practice file" }
        ]
      },
      {
        name: "Day 3",
        tasks: [
          { title: "INSERT SQL", path: "FRONTEND/SQL/DAY3/insert.sql" },
          { title: "UPDATE SQL", path: "FRONTEND/SQL/DAY3/update.sql" },
          { title: "Task 3", path: "FRONTEND/SQL/DAY3/TASK3.sql" }
        ]
      },
      {
        name: "Day 4",
        tasks: [
          { title: "College Database", path: "FRONTEND/SQL/DAY4/college_db.sql" },
          { title: "Task 4", path: "FRONTEND/SQL/DAY4/tak4.sql" }
        ]
      }
    ]
  }
];
