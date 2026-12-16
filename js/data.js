// Albert: AI Academic Advisor (demo)
// Sample student profile, degree requirements, course catalog and programs. All values are invented sample data.

const STUDENT = {
  name: "Sample Student",
  major: "Information Systems",
  degree: "B.S. Business Administration",
  gpa_uf: 3.5,
  gpa_ct: 3.5,
  credits_completed: 90,
  credits_needed: 120,
  semester: "Fall 2026",
  ct_semester: 6,
  completed: ["ECO2013","GEB2015","SLS1102","STA2023","ARH2000","ECO2023","EVR2001","MAC2233","GEB4930","AMH2020","CGS2531","IDS2935","QMB3302","FOS2001","ISM3013","MAR3023","ENT3003","ENC1102","GEB2216","MAN3025","QMB3250","BUL4310","EEL3872","FIN3403","LIN2008","ACG2021","ACG2071","GEB3373","GEB4941","GEB4956"],
  in_progress: ["ISM4113","QMB4701","MAN4504","ISM4210","QMB4702"]
};

const REQUIREMENTS = {
  "Critical Tracking":      { pct: 100, completed: ["ACG2021","ACG2071","ECO2013","ECO2023","MAC2233","STA2023","CGS2531"], in_progress: [], remaining: [] },
  "College Core (BSBA)":    { pct: 100, completed: ["BUL4310","GEB3373","FIN3403","MAN3025","MAR3023","QMB3250","QMB3302"], in_progress: ["MAN4504"], remaining: [] },
  "IS Major Requirements":  { pct: 50,  completed: [], in_progress: ["QMB4701","QMB4702","ISM4113","ISM4210"], remaining: ["ISM3254 + ISM3255 (Business Systems 1 & 2)","ISM4220 (Business Data Comm) + ISM4330 (IS & Ops Strategy)"] },
  "Gen Ed (36 credits)":    { pct: 100, completed: ["ARH2000","EVR2001","AMH2020","ENC1102","LIN2008"], in_progress: [], remaining: [] },
  "AI Certificate":         { pct: 50,  completed: ["EEL3872","QMB3302","LIN2008"], in_progress: [], remaining: ["1 more approved course needed"] },
  "Upper Div Electives":    { pct: 100, completed: ["GEB4930","ISM3013","ENT3003","GEB4956"], in_progress: [], remaining: [] }
};

const COURSES_DB = {
  "ISM3254": { name: "Business Systems 1",            credits: 2, prereqs: ["ISM3013"], terms: ["Spring","Fall"],   req: "IS Major" },
  "ISM3255": { name: "Business Systems 2",            credits: 2, prereqs: ["ISM3254"], terms: ["Spring","Fall"],   req: "IS Major" },
  "ISM4220": { name: "Business Data Communications",  credits: 4, prereqs: ["ISM3013"], terms: ["Spring","Fall"],   req: "IS Major" },
  "ISM4330": { name: "IS & Operations Strategy",      credits: 4, prereqs: ["ISM3013","MAN3025"], terms: ["Spring","Fall"], req: "IS Major" },
  "ISM4441": { name: "Business Intelligence",         credits: 3, prereqs: ["QMB3302","ISM3013"], terms: ["Spring"], req: "AI Certificate / Elective" },
  "CAP4784": { name: "Applied Machine Learning",      credits: 3, prereqs: ["QMB3302"], terms: ["Spring","Fall"],   req: "AI Certificate / Elective" },
  "ISM4400": { name: "IS Project Management",         credits: 3, prereqs: ["ISM3013"], terms: ["Spring","Fall"],   req: "IS Elective" },
  "QMB4310": { name: "Supply Chain Analytics",        credits: 3, prereqs: ["QMB3250"], terms: ["Spring"],          req: "IS Elective" }
};

const PROGRAMS = {
  "AI Fundamentals Certificate": {
    type: "certificate", credits: 12,
    already_have: ["EEL3872","QMB3302","LIN2008"],
    still_need: ["1 more approved AI/ML course (e.g. CAP4784, ISM4441)"],
    description: "3 of 4 courses done. One course away.",
    effort: "Very low: 1 course, likely Spring 2027"
  },
  "BSBA/MS Combined Program": {
    type: "masters", credits: 30,
    already_have: ["3.50 UF GPA ✓","Strong IS coursework ✓"],
    still_need: ["Apply to combined program","Meet with IS graduate advisor","Complete remaining undergrad IS reqs first"],
    description: "Accelerated MS in Information Systems or Business Analytics. 1 extra year.",
    effort: "Moderate: strong GPA makes you competitive"
  },
  "Supply Chain Minor": {
    type: "minor", credits: 15,
    already_have: ["MAN3025","MAN4504 (in progress)","QMB3250"],
    still_need: ["2 supply chain electives (e.g. QMB4310, LOG3502)"],
    description: "Already 3 of 5 courses done through core requirements.",
    effort: "Low: 2 electives needed"
  }
};
