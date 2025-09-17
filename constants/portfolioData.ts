import type { TimelineItem, Project, Skill, Certification, Achievement } from '../types';

export const personalInfo = {
  name: "Abhijit Pandit",
  role: "QA Professional | Data Testing | Automation",
  tagline: "Ensuring Data Integrity & Quality through Automation and Testing",
  about: "QA professional with 3 years of experience in Banking & Financial Services, specializing in data testing, ETL validation, and automation. Proven expertise in Power BI testing, Snowflake and Oracle data verification, and Salesforce CRM QA. Strong command over SQL and test automation using Selenium, Python, and BDD Cucumber. Experienced in validating complex data pipelines and ensuring end-to-end data integrity across reporting layers. Proven track record of creating 230+ test cases and logging 105+ critical defects, ensuring system reliability and performance.",
  email: "abhijitpandit014@gmail.com",
  phone: "+91 9051069562",
  linkedin: "https://www.linkedin.com/in/abhijit-pandit-596289217/",
  github: "https://github.com/Abhijit014",
  resumeUrl: "https://pdflink.to/62dd57b8/", // Updated CV link
  profileImageUrl: "https://i.ibb.co/6r0DeQ5/profile-pic.jpg",
};

export const experiences: TimelineItem[] = [
  {
    period: "July 2024 - Present",
    title: "Associate",
    institution: "Cognizant Technology Solutions | Kolkata",
    description: [
      "Performed manual testing on Power BI reports, ensuring data integrity and business logic accuracy.",
      "Validated report-level data against Snowflake sources to identify and resolve inconsistencies."
    ]
  },
  {
    period: "Oct 2023 - June 2024",
    title: "Programmer Analyst",
    institution: "Cognizant Technology Solutions | Kolkata",
    description: [
        "Validated investment data across Core Warehouse and Power BI UI, achieving 90%+ data accuracy.",
        "Developed and maintained test cases, test cycles, and defect tracking in JIRA for Agile project execution.",
        "Led testing efforts for 30+ user stories, identifying 65+ critical defects, and improving data consistency."
    ]
  },
  {
    period: "Oct 2022 - Oct 2023",
    title: "Programmer Analyst Trainee",
    institution: "Cognizant Technology Solutions | Kolkata",
    description: [
        "Performed UI functional, data validation, and mobile application testing on Salesforce CRM.",
        "Validated SOQL data across Oracle and Snowflake, ensuring seamless data synchronization.",
        "Logged 32+ defects, authored 140+ test cases, and contributed to improvement in application quality."
    ]
  }
];

export const education: TimelineItem[] = [
  {
    period: "June 2018 - June 2022",
    title: "B.Tech in Electronics and Communication Engineering",
    institution: "St. Thomas' College of Engineering & Technology (M.A.K.A.U.T)",
    description: "CGPA: 8.46"
  }
];

export const projects: Project[] = [
  {
    title: "Internal QA Domain Solution",
    date: "July 2024 - Present",
    description: "Supporting internal project deliverables and optimizing database architecture in SSMS by enhancing query performance to improve application efficiency and responsiveness.",
    techStack: ["SSMS", "SQL", "Database Optimization"],
  },
  {
    title: "E-commerce side Automation using BDD",
    date: "March 2024",
    description: "Automated an e-commerce website using the BDD Cucumber framework, enhancing test coverage and workflow efficiency.",
    techStack: ["BDD Cucumber", "Selenium"],
  },
  {
    title: "Data Analysis for Food Ordering App",
    date: "Dec 2023",
    description: "Analyzed food order data using Jupyter Notebook, Python, Pandas, NumPy, and DataFrame, uncovering key insights to improve delivery efficiency.",
    techStack: ["Python", "Pandas", "NumPy", "Jupyter Notebook"]
  },
  {
    title: "Make My Trip Automation using Python selenium",
    date: "July 2023",
    description: "Developed an end-to-end Pytest automation framework for the MakeMyTrip website using Python Selenium.",
    techStack: ["Python", "Selenium", "PyTest"]
  },
  {
    title: "Secure and Encrypted Image Transmission for GNSS",
    date: "June 2022",
    description: "Developed a system for secure image transmission for Global Navigation Satellite Systems (GNSS) as a final year engineering project.",
    techStack: ["C++", "Cryptography", "Image Processing"]
  }
];

export const skills: Skill[] = [
    { name: "C", category: "Languages" },
    { name: "Python", category: "Languages" },
    { name: "SQL", category: "Languages" },
    { name: "SOQL", category: "Languages" },
    { name: "Selenium", category: "Automation" },
    { name: "Cucumber", category: "Automation" },
    { name: "Automation Testing", category: "Automation" },
    { name: "Power BI", category: "BI & Data" },
    { name: "Snowflake", category: "BI & Data" },
    { name: "ETL Testing", category: "BI & Data" },
    { name: "Data Validation", category: "BI & Data" },
    { name: "Oracle", category: "BI & Data" },
    { name: "Salesforce CRM", category: "Platforms" },
    { name: "Mobile Testing", category: "Platforms" },
    { name: "JIRA", category: "Tools" },
    { name: "Agile Methodology", category: "Tools" },
    { name: "VS Code", category: "Tools" },
];

export const certifications: Certification[] = [
    { name: "HackerRank SQL Certification", issuer: "HackerRank" },
    { name: "Google Cloud Gen AI Certification", issuer: "Google Cloud" }
];

export const achievements: Achievement[] = [
    { name: "Performance Awards", description: "Awarded 4+ appreciation emails and \"Cheers Points\" for performance." },
    { name: "KSHITIJ Tech-Fest (IIT-Kharagpur)", description: "Developed a Sand Rover project, demonstrating innovation." }
];