// Albert: AI Academic Advisor (demo)
// Tool definitions sent to Claude, and the JavaScript functions that run them over the sample data.

const TOOLS = [
  { name: "check_degree_requirements", description: "Check the student's degree audit: completed, in-progress, and remaining requirements.", input_schema: { type: "object", properties: { area: { type: "string", description: "Area to check: 'all', 'Critical Tracking', 'College Core (BSBA)', 'IS Major Requirements', 'Gen Ed (36 credits)', 'AI Certificate', 'Upper Div Electives'" } }, required: ["area"] } },
  { name: "search_courses", description: "Search UF IS courses by requirement or topic.", input_schema: { type: "object", properties: { requirement: { type: "string" }, topic: { type: "string" } }, required: ["requirement"] } },
  { name: "build_schedule_plan", description: "Build a semester-by-semester graduation plan for the student.", input_schema: { type: "object", properties: { include_program: { type: "string" }, target_graduation: { type: "string" } }, required: [] } },
  { name: "check_program_fit", description: "Analyze fit of a certificate, minor, or grad program for the student.", input_schema: { type: "object", properties: { program_name: { type: "string" } }, required: ["program_name"] } }
];

function executeTool(name, input) {
  if (name === "check_degree_requirements") {
    const areas = input.area === "all" ? Object.keys(REQUIREMENTS) : [input.area];
    const result = { student: "Sample Student", audit_as_of: "Fall 2026", areas: {} };
    areas.forEach(a => { if (REQUIREMENTS[a]) result.areas[a] = REQUIREMENTS[a]; });
    result.summary = { credits_completed: 90, credits_needed: 120, credits_remaining: 30, credits_in_progress: 12, remaining_after_current_term: 18, gpa_uf: 3.5, gpa_ct: 3.5, key_gaps: ["ISM3254+ISM3255 (not started, sequential)", "ISM4220+ISM4330 (not started)", "AI Certificate: 1 more course"], expected_graduation: "Spring 2027 (May) if the plan is followed" };
    return result;
  }
  if (name === "search_courses") {
    const req = (input.requirement || "").toLowerCase();
    const topic = (input.topic || "").toLowerCase();
    const matches = Object.entries(COURSES_DB).filter(([code, c]) => {
      const byReq = req && (c.req.toLowerCase().includes(req) || req.includes(c.req.toLowerCase()));
      const byTopic = topic && c.name.toLowerCase().includes(topic);
      return byReq || byTopic;
    }).map(([code, c]) => ({ code, ...c, prereqs_met: c.prereqs.every(p => STUDENT.completed.includes(p) || STUDENT.in_progress.includes(p)), status: STUDENT.completed.includes(code) ? "completed" : STUDENT.in_progress.includes(code) ? "in_progress" : "available" }));
    return { courses: matches };
  }
  if (name === "build_schedule_plan") {
    return { plan: [
      { semester: "Spring 2027 (final term)", courses: ["ISM3254 Business Systems 1 (2cr)", "ISM3255 Business Systems 2 (2cr)", "ISM4220 Business Data Comm (4cr)", "ISM4330 IS & Operations Strategy (4cr)", "CAP4784 AI certificate course (3cr)", "Free elective (3cr)"], credits: 18, note: "Clears both remaining IS major groups and the AI certificate, and reaches 120 credits" },
      { semester: "Summer 2027 (fallback)", courses: ["Any course that is full or unavailable in Spring"], credits: 0, note: "Only needed if a required course cannot be scheduled" }
    ], note: "ISM3254 must come before ISM3255. Course availability is illustrative; confirm with an advisor." };
  }
  if (name === "check_program_fit") {
    const prog = Object.entries(PROGRAMS).find(([k]) => k.toLowerCase().includes(input.program_name.toLowerCase()));
    if (!prog) return { error: "Program not found", available: Object.keys(PROGRAMS) };
    const [pname, pdata] = prog;
    return { program: pname, ...pdata, fit_score: pdata.still_need.length <= 1 ? "Excellent" : "Good" };
  }
  return { error: "Unknown tool" };
}
