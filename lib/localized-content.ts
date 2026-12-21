import type { Project } from "@/data/projects";
import type { ExperienceItem } from "@/data/experience";
import type { Dir } from "@/lib/i18n";

type ProjectTranslation = Pick<Project, "Title" | "Description" | "Description_All" | "keyWords">;

const projectsEn: Record<string, ProjectTranslation> = {
  "e-training-management-system": {
    Title: "E-Training System",
    Description: "An integrated web-based training system that manages training courses, registrations, attendance, certificates, and reports.",
    Description_All: "At Al-Quwaiiyah’s training department, a course starts with nominations. Staff enrol candidates, record attendance and gather evaluations before printing certificates. The dashboard brings participation totals together so coordinators can review enrolment across courses.",
    keyWords: ["E-training", "Training management", "Web application", "Reports", "Certificates"],
  },
  "school-leadership-system": {
    Title: "School Leadership System",
    Description: "A digital archive for school leadership records and administrative paperwork in Al-Quwaiiyah.",
    Description_All: "I built a digital archive for the school leadership division in Al-Quwaiiyah. I used ASP.NET Web Forms for the browser interface and SQL Server for storage. The division can retrieve its administrative files in one place and distribute proof of attendance to recipients.",
    keyWords: ["School leadership", "Education", "Performance indicators", "Web application", "Reports"],
  },
  "educational-supervisor-visits": {
    Title: "Educational Supervisors Visits System",
    Description: "A system for managing supervisors' visits, supervisory plans, technical reports, and follow-up procedures.",
    Description_All: "Supervisors in Al-Rayn plan school visits and document their findings in technical reports. A school profile gives each destination its own context, while the visit log records individual appointments and lets staff review or edit entries.",
    keyWords: ["Supervisory visits", "Educational supervision", "Technical reports", "Process automation", "Web technologies"],
  },
  "madrasati-analytics": {
    Title: "Madrasati Platform Statistics System",
    Description: "A web system for processing Madrasati data and monitoring educational performance and engagement during remote learning.",
    Description_All: "During remote learning, each Ministry release for Al-Quwaiiyah contained over 22,000 Madrasati records. I processed successive files to compare participation rates across reporting periods. Gauges summarise percentages and a scatter plot shows how the values are distributed.",
    keyWords: ["Madrasati", "Educational performance", "Remote learning", "Data processing", "Analytics"],
  },
  "supervisory-notes-achievement": {
    Title: "Supervisory Notes and Academic Achievement Tracking System",
    Description: "A system for following up on supervisory visit notes and academic achievement.",
    Description_All: "An observation recorded during a supervisory visit can prompt a specific follow-up task. I brought notes, responses and attainment indicators into one workspace so supervisors can revisit outstanding actions and examine achievement trends over a school term.",
    keyWords: ["Tracking system", "Supervisory notes", "Academic achievement", "Educational supervisors", "Automation"],
  },
  "django-nextjs-portfolio": {
    Title: "Django and Next.js Portfolio",
    Description: "A portfolio combining Django, PostgreSQL and a Next.js interface.",
    Description_All: "I separated persistent storage from presentation in this portfolio. PostgreSQL holds the underlying records, Django handles application logic and Next.js renders the React views. The screenshots pair a portrait-led introduction with a dark gallery of thumbnails.",
    keyWords: ["Personal website", "Portfolio", "Projects"],
  },
  "kashif-omr": {
    Title: "Kashif Automated OMR Grading System",
    Description: "A computer-vision solution that grades thousands of answer sheets accurately and efficiently and analyzes student results.",
    Description_All: "Kashif uses computer vision to recognise filled bubbles on scanned answer sheets. Highlighted marks show the detected choices, and the score table gathers the results. The workflow connects each question to a skill that teachers can track across tests.",
    keyWords: ["OMR", "Computer vision", "Answer sheets", "Results analysis", "Education"],
  },
  "nextjs-portfolio": {
    Title: "Personal Site with Next.js 14",
    Description: "An earlier edition of my site with a Shadcn UI gallery and Framer Motion transitions in Next.js 14.",
    Description_All: "This earlier edition of my site used Next.js 14 and React. I assembled reusable Shadcn UI cards into a grid and used Framer Motion for transitions. A horizontal menu connected the biography, work samples and contact section.",
    keyWords: ["Personal website", "Portfolio", "Projects", "Resume"],
  },
  "sanad-education-platform": {
    Title: "Sanad Educational Platform",
    Description: "A production-ready learning platform for standardized-test preparation, video lessons, interactive assessments, and learner progress tracking.",
    Description_All: "Sanad organises video lessons and practice assessments for General Aptitude, Graduate Aptitude, Achievement and STEP English exams. Learners select a section, work through its lessons and answer interactive questions that follow the exam format.",
    keyWords: ["Sanad", "Education platform", "Aptitude tests", "Achievement tests", "STEP", "Test preparation"],
  },
};

export function getLocalizedProject(project: Project, dir: Dir): Project {
  return dir === "ltr" && projectsEn[project.id]
    ? { ...project, ...projectsEn[project.id] }
    : project;
}

const experienceEn: Record<number, Pick<ExperienceItem, "position" | "Place" | "Description" | "EndJob">> = {
  1: { position: "School Administration Supervisor", Place: "", Description: "General Directorate of Education in Riyadh Region", EndJob: "Present" },
  2: { position: "Head of the Executive Team for Supervisory Operations", Place: "", Description: "Al-Rayn Education Office — Al-Quwaiiyah Education Department.", EndJob: "2026" },
  3: { position: "Director of Education Performance Department", Place: "", Description: "Al-Rayn Education Office — Al-Quwaiiyah Education Department.", EndJob: "2025" },
  4: { position: "Assistant Director of the Education Office for Educational Affairs", Place: "", Description: "Al-Rayn Education Office — Al-Quwaiiyah Education Department.", EndJob: "2024" },
  5: { position: "Member of the Local Development Committee", Place: "", Description: "Local Development Committee in Al-Rayn — Ministry of Human Resources and Social Development.", EndJob: "2020" },
  6: { position: "Educational Supervisor", Place: "", Description: "Computer Studies Educational Supervisor at Al-Rayn Education Office — Al-Quwaiiyah Education Department.", EndJob: "2019" },
  7: { position: "Computer Teacher", Place: "", Description: "Ministry of Education — Al-Quwaiiyah Education Department.", EndJob: "2016" },
  8: { position: "Computer Programmer", Place: "Al Salam Aircraft Company", Description: "Contractor to the Royal Saudi Air Force — F-15 Technical Support Program project.", EndJob: "2011" },
  9: { position: "Computer Engineer", Place: "Advanced Electronics Company (SAMI)", Description: "Contractor to the Royal Saudi Air Force — F-15 Technical Support Program project.", EndJob: "2010" },
  10: { position: "Information Systems Specialist", Place: "Royal Saudi Air Force", Description: "Royal Saudi Air Force — Air Force Management Authority.", EndJob: "2008" },
  11: { position: "Information Technology Specialist", Place: "National Battery Manufacturing Company (NBC)", Description: "National Battery Manufacturing Company, a subsidiary of National Industrialization Company.", EndJob: "2007" },
};

export function getLocalizedExperience(item: ExperienceItem, dir: Dir): ExperienceItem {
  return dir === "ltr" && experienceEn[item.Id]
    ? { ...item, ...experienceEn[item.Id] }
    : item;
}
