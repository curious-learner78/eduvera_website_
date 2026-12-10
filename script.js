const featuredCourses = [
  // Linguistics
  { title: "B.A. (Hons.) Applied & Computational Linguistics", track: "UG", faculty: "Linguistics & Humanities", duration: "3 Years", desc: "Syntax, phonetics, corpus analysis, sociolinguistics, and computational language modeling.", modules: "Phonetics & Phonology, Syntax & Semantics, Corpus Linguistics, Language Acquisition", scope: "10+2 any stream • Computational Linguist, Language Technologist, Academic Researcher" },
  { title: "M.A. Theoretical & Multilingual Linguistics", track: "PG", faculty: "Linguistics & Humanities", duration: "2 Years", desc: "Historical linguistics, discourse analysis, translation theory, and bilingualism research.", modules: "Historical & Comparative Philology, Pragmatics, Sociolinguistics, Thesis", scope: "Bachelor's in Humanities/Languages • University Lecturer, Lexicographer, Policy Analyst" },
  { title: "Ph.D. in Linguistics & Language Cognition", track: "Doctoral", faculty: "Linguistics & Humanities", duration: "3–5 Years", desc: "Original doctoral research in syntax, endangered languages, psycholinguistics, and NLP.", modules: "Doctoral Colloquium, Empirical Fieldwork, Dissertation Defense", scope: "Master's in Linguistics/Related Field • Senior Researcher, Faculty Scholar" },

  // Psychology
  { title: "B.Sc. (Hons.) Psychology & Cognitive Neuroscience", track: "UG", faculty: "Psychology & Behavioral", duration: "3 Years", desc: "Experimental psychology, perception, developmental behavior, and quantitative research methods.", modules: "Cognitive Psychology, Developmental Science, Behavioral Statistics, Neuroanatomy", scope: "10+2 any stream • Behavioral Analyst, HR & UX Researcher, Graduate Clinical Track" },
  { title: "M.Sc. Clinical & Counseling Psychology", track: "PG", faculty: "Psychology & Behavioral", duration: "2 Years", desc: "Psychodiagnostics, evidence-based psychotherapy, psychopathology, and clinical practicum.", modules: "Psychopathology, Cognitive Behavioral Therapy, Clinical Assessment, Practicum", scope: "UG in Psychology • Counseling Psychologist, Mental Health Practitioner" },
  { title: "Ph.D. in Behavioral & Cognitive Sciences", track: "Doctoral", faculty: "Psychology & Behavioral", duration: "3–5 Years", desc: "Doctoral investigation into decision-making, human memory, stress resilience, and cognition.", modules: "Advanced Psychometrics, Lab Research, Doctoral Thesis", scope: "Master's in Psychology/Cognitive Science • Principal Investigator, Professor" },

  // Medical & Health
  { title: "B.Sc. Biomedical Sciences & Clinical Diagnostics", track: "UG", faculty: "Medical & Health", duration: "3 Years", desc: "Human anatomy, pathology fundamentals, molecular diagnostics, and clinical laboratory science.", modules: "Human Physiology, Clinical Biochemistry, Medical Microbiology, Pathology Lab", scope: "10+2 Science (PCB) • Clinical Lab Specialist, Biomedical Researcher" },
  { title: "Master of Public Health (MPH) & Epidemiology", track: "PG", faculty: "Medical & Health", duration: "2 Years", desc: "Biostatistics, infectious disease modeling, health systems policy, and global health equity.", modules: "Epidemiological Methods, Biostatistics, Health Policy, Field Practicum", scope: "Health/Life Science or Medical Degree • Epidemiologist, Public Health Advisor" },
  { title: "Ph.D. in Translational & Molecular Medicine", track: "Doctoral", faculty: "Medical & Health", duration: "3–5 Years", desc: "Doctoral research in cellular pathology, therapeutics, diagnostics, and clinical data science.", modules: "Translational Seminars, Wet/Dry Lab Research, Doctoral Dissertation", scope: "Master's / Medical Postgrad • Biomedical Scientist, Research Fellow" },

  // Aviation & Aerospace
  { title: "B.Sc. Aviation Operations & Flight Systems", track: "UG", faculty: "Aviation & Engineering", duration: "3 Years", desc: "Aerodynamics, air traffic management, aviation safety systems, and airline operations.", modules: "Aerodynamics, Meteorology & Navigation, Aviation Safety, Flight Operations", scope: "10+2 with Physics & Maths • Airline Operations Officer, Aviation Safety Analyst" },
  { title: "M.Sc. Aerospace Engineering & Avionics", track: "PG", faculty: "Aviation & Engineering", duration: "2 Years", desc: "Flight dynamics, propulsion, avionics systems, and structural aerodynamics.", modules: "Computational Fluid Dynamics, Avionics Control, Propulsion, Capstone", scope: "B.E./B.Tech or B.Sc. Physics/Maths • Aerospace Systems Engineer, R&D Specialist" },
  { title: "Ph.D. in Aeronautical & Autonomous Flight Systems", track: "Doctoral", faculty: "Aviation & Engineering", duration: "3–5 Years", desc: "Doctoral research in unmanned flight control, composite structures, and sustainable aviation.", modules: "Aerospace Research Seminar, Simulation & Testing, Doctoral Thesis", scope: "Master's in Engineering/Physics • Flight Systems Researcher, Faculty" },

  // Economics
  { title: "B.A. / B.Sc. (Hons.) Economics & Econometrics", track: "UG", faculty: "Business & Economics", duration: "3 Years", desc: "Microeconomic theory, macroeconomics, econometrics, and development policy.", modules: "Microeconomics, Macroeconomics, Econometrics I & II, Public Economics", scope: "10+2 with Maths/Economics • Economic Analyst, Policy Associate, Banking" },
  { title: "M.Sc. Quantitative Economics & Financial Policy", track: "PG", faculty: "Business & Economics", duration: "2 Years", desc: "Time-series modeling, monetary policy, international trade, and causal inference.", modules: "Advanced Econometrics, Monetary & Fiscal Policy, Causal Inference, Thesis", scope: "Bachelor's in Economics/Maths/Stats • Central Bank/Policy Economist, Quant Analyst" },
  { title: "Ph.D. in Economics & Public Policy", track: "Doctoral", faculty: "Business & Economics", duration: "3–5 Years", desc: "Original doctoral research in macro policy, labor markets, trade, or institutional economics.", modules: "Doctoral Theory & Econometrics, Dissertation Research", scope: "Master's in Economics/Quantitative Field • Economist, University Professor" },

  // Mathematics
  { title: "B.Sc. (Hons.) Pure & Applied Mathematics", track: "UG", faculty: "Mathematical Sciences", duration: "3 Years", desc: "Real & complex analysis, abstract algebra, differential equations, and mathematical proof.", modules: "Real Analysis, Linear & Abstract Algebra, Differential Equations, Probability", scope: "10+2 with Mathematics • Quantitative Analyst, Actuary, Data Scientist" },
  { title: "M.Sc. Mathematical Modeling & Stochastic Processes", track: "PG", faculty: "Mathematical Sciences", duration: "2 Years", desc: "Measure-theoretic probability, stochastic calculus, numerical methods, and optimization.", modules: "Stochastic Calculus, Numerical Analysis, Convex Optimization, Dissertation", scope: "B.Sc. Mathematics/Statistics • Quant Researcher, Risk Modeler" },
  { title: "Ph.D. in Mathematical Sciences", track: "Doctoral", faculty: "Mathematical Sciences", duration: "3–5 Years", desc: "Doctoral research in analysis, algebra, topology, applied math, or mathematical physics.", modules: "Research Colloquium, Pure/Applied Monograph, Dissertation", scope: "M.Sc. Mathematics • Mathematician, Research Fellow, Professor" },

  // Cybersecurity
  { title: "B.Sc. (Hons.) Cybersecurity & Network Defense", track: "UG", faculty: "Computing & Cyber", duration: "3 Years", desc: "Cryptography, intrusion detection, secure software design, and digital forensics.", modules: "Applied Cryptography, Network Security, Ethical Hacking, Incident Response", scope: "10+2 with Maths/CS • Security Analyst, Penetration Tester, SOC Engineer" },
  { title: "M.Sc. Cyber Threat Intelligence & InfoSec", track: "PG", faculty: "Computing & Cyber", duration: "2 Years", desc: "Malware analysis, cloud security architecture, governance risk & compliance (GRC).", modules: "Malware Reverse Engineering, Cloud SecOps, Threat Intelligence, Capstone", scope: "CS/IT/Engineering Degree • Security Architect, Threat Intelligence Lead" },
  { title: "Ph.D. in Cybersecurity & Cryptographic Systems", track: "Doctoral", faculty: "Computing & Cyber", duration: "3–5 Years", desc: "Doctoral research in post-quantum cryptography, privacy-preserving AI, and formal security.", modules: "Security Research Seminar, Protocol Proofs, Doctoral Thesis", scope: "Master's in CS/Security/Maths • Security Researcher, Cryptography Scientist" },

  // Digital Marketing
  { title: "B.B.A. (Hons.) Digital Marketing & Brand Analytics", track: "UG", faculty: "Business & Economics", duration: "3 Years", desc: "Performance marketing, search/social analytics, consumer behavior, and brand strategy.", modules: "SEO & Paid Acquisition, Marketing Analytics, Brand Strategy, Content Systems", scope: "10+2 any stream • Digital Marketing Specialist, Growth Analyst, Brand Executive" },
  { title: "M.Sc. Strategic Digital Marketing & Consumer Insights", track: "PG", faculty: "Business & Economics", duration: "2 Years", desc: "Marketing attribution modeling, omnichannel strategy, martech automation, and AI analytics.", modules: "Marketing Econometrics, Martech & CRM, Consumer Insights, Capstone", scope: "Any Bachelor's Degree • Growth Manager, Brand Strategist, Insights Lead" },

  // MBA
  { title: "MBA — Master of Business Administration (Global)", track: "PG", faculty: "Business & Economics", duration: "2 Years", desc: "Comprehensive management degree across finance, strategy, operations, analytics, and leadership.", modules: "Corporate Finance, Strategy, Operations & Supply Chain, Leadership Capstone", scope: "Any Bachelor's Degree • Product Manager, Strategy Consultant, Business Leader" },
  { title: "Executive MBA in Technology & Innovation Leadership", track: "PG", faculty: "Business & Economics", duration: "18 Months", desc: "Designed for emerging leaders driving digital transformation, ventures, and enterprise strategy.", modules: "Tech Strategy, Venture & Capital, Organizational Transformation, Practicum", scope: "Bachelor's Degree + Work/Project Portfolio • Director, Transformation Lead" },

  // Upcoming Courses (2027-28)
  { title: "B.Sc. Quantum Computing & Information Science (Upcoming 2027)", track: "Upcoming", faculty: "Mathematical Sciences", duration: "3 Years", desc: "Upcoming undergraduate program covering qubits, quantum algorithms, and quantum information.", modules: "Quantum Mechanics Basics, Quantum Circuits, Linear Algebra, Lab", scope: "Opening Autumn 2027 • 10+2 Maths & Physics • Quantum Research & Computing" },
  { title: "M.Sc. Computational Linguistics & AI Safety (Upcoming 2027)", track: "Upcoming", faculty: "Linguistics & Humanities", duration: "2 Years", desc: "Upcoming interdisciplinary master's bridging language science, evaluation, and alignment.", modules: "Formal Semantics, Evaluation & Safety, Multilingual Systems, Thesis", scope: "Opening Autumn 2027 • UG in CS/Linguistics/Maths • AI Evaluation & Language Roles" },
  { title: "M.B.A. in Health Systems & MedTech Management (Upcoming 2028)", track: "Upcoming", faculty: "Medical & Health", duration: "2 Years", desc: "Upcoming postgraduate management track for hospital networks, diagnostics, and health tech.", modules: "Healthcare Economics, Clinical Operations, Health Policy, Capstone", scope: "Opening 2028 • UG in Health/Science/Management • Healthcare Leadership" }
];

const expansionTemplates = [
  { faculty: "Computing & Cyber", prefix: "B.Sc. (Hons.)", track: "UG", dur: "3 Years", topics: ["Cloud Engineering", "Distributed Systems", "Software Architecture", "Data Engineering", "Computer Vision", "Human-Computer Interaction", "Compiler & Systems Design", "Edge & Embedded Computing", "Database Internals", "Algorithmic Problem Solving"] },
  { faculty: "Computing & Cyber", prefix: "M.Sc.", track: "PG", dur: "2 Years", topics: ["Artificial Intelligence & ML", "Cloud & DevSecOps", "Big Data Engineering", "Autonomous Systems", "Information Retrieval"] },
  { faculty: "Business & Economics", prefix: "B.Com. (Hons.)", track: "UG", dur: "3 Years", topics: ["Accounting & FinTech", "Corporate Finance & Audit", "International Taxation", "Banking & Risk Markets", "Investment & Portfolio Analysis"] },
  { faculty: "Business & Economics", prefix: "M.A.", track: "PG", dur: "2 Years", topics: ["Development Economics", "International Trade Policy", "Behavioral Economics", "Public Finance & Governance"] },
  { faculty: "Medical & Health", prefix: "B.Sc. (Hons.)", track: "UG", dur: "3 Years", topics: ["Biotechnology & Genomics", "Microbiology & Immunology", "Neuroscience & Physiology", "Clinical Nutrition & Dietetics", "Pharmaceutical Sciences", "Molecular Genetics", "Environmental Health Sciences"] },
  { faculty: "Medical & Health", prefix: "M.Sc.", track: "PG", dur: "2 Years", topics: ["Bioinformatics & Systems Biology", "Clinical Research & Trials", "Genomic Medicine", "Immunology & Therapeutics"] },
  { faculty: "Aviation & Engineering", prefix: "B.Sc. (Hons.)", track: "UG", dur: "3 Years", topics: ["Airport & Airline Management", "Avionics & Flight Telemetry", "Sustainable Propulsion Systems", "Robotics & Mechatronics", "Industrial Systems Engineering", "Materials & Composite Design"] },
  { faculty: "Aviation & Engineering", prefix: "M.Sc.", track: "PG", dur: "2 Years", topics: ["Flight Dynamics & Control", "Spacecraft Systems", "Smart Grid & Energy Systems"] },
  { faculty: "Mathematical Sciences", prefix: "B.Sc. (Hons.)", track: "UG", dur: "3 Years", topics: ["Applied Statistics & Data Science", "Actuarial & Financial Mathematics", "Operations Research", "Number Theory & Cryptography", "Mathematical Physics"] },
  { faculty: "Mathematical Sciences", prefix: "M.Sc.", track: "PG", dur: "2 Years", topics: ["Computational Statistics", "Financial Mathematics", "Combinatorics & Graph Theory"] },
  { faculty: "Psychology & Behavioral", prefix: "B.A. (Hons.)", track: "UG", dur: "3 Years", topics: ["Organizational & Industrial Psychology", "Educational & Child Psychology", "Social & Cultural Psychology", "Health & Wellbeing Psychology", "Forensic & Legal Psychology"] },
  { faculty: "Psychology & Behavioral", prefix: "M.Sc.", track: "PG", dur: "2 Years", topics: ["Organizational Behavior & Talent", "Applied Cognitive Neuroscience", "Child & Adolescent Counseling"] },
  { faculty: "Linguistics & Humanities", prefix: "B.A. (Hons.)", track: "UG", dur: "3 Years", topics: ["English & World Literature", "Comparative Literature & Translation", "Classical & Modern Philology", "Academic & Technical Rhetoric", "Cultural & Media Studies", "History & Archival Studies"] },
  { faculty: "Linguistics & Humanities", prefix: "M.A.", track: "PG", dur: "2 Years", topics: ["Modern Literary Theory", "Translation & Cross-Cultural Studies", "Archival & Heritage Studies"] },
  { faculty: "Law, Policy & Global", prefix: "B.A. LL.B. (Hons.)", track: "UG", dur: "5 Years", topics: ["Constitutional & International Law", "Corporate, Commercial & Cyber Law", "Intellectual Property & Innovation Law", "Environmental & Climate Law"] },
  { faculty: "Law, Policy & Global", prefix: "M.A. / LL.M.", track: "PG", dur: "2 Years", topics: ["Global Governance & Diplomacy", "Public Policy & Institutional Design", "Technology & AI Law", "Human Rights & International Justice"] },
  { faculty: "Law, Policy & Global", prefix: "Ph.D.", track: "Doctoral", dur: "3–5 Years", topics: ["Public Policy & Governance", "International & Comparative Law", "Climate & Sustainability Policy", "Global Political Economy"] },
  { faculty: "Business & Economics", prefix: "Ph.D.", track: "Doctoral", dur: "3–5 Years", topics: ["Financial Markets & Risk", "Strategic Management & Innovation", "Marketing & Consumer Analytics"] },
  { faculty: "Business & Economics", prefix: "M.Sc. (Upcoming 2027)", track: "Upcoming", dur: "2 Years", topics: ["Algorithmic Trading & FinTech", "Sustainable Supply Chain Analytics", "Digital Commerce & AI Strategy"] },
  { faculty: "Computing & Cyber", prefix: "B.Sc. (Upcoming 2027)", track: "Upcoming", dur: "3 Years", topics: ["AI Alignment & Governance", "Spatial Computing & XR Systems", "Bio-Computing & Computational Health"] }
];

const generatedCourses = [];
expansionTemplates.forEach(group => {
  group.topics.forEach(topic => {
    generatedCourses.push({
      title: `${group.prefix} ${topic}`,
      track: group.track,
      faculty: group.faculty,
      duration: group.dur,
      desc: `Structured ${group.track === "Upcoming" ? "upcoming " : ""}academic program in ${topic} under the ${group.faculty} faculty.`,
      modules: `Foundations of ${topic}, Core Methodologies, Seminar & Lab Work, Capstone / Dissertation`,
      scope: `${group.track === "UG" ? "10+2 Qualification" : group.track === "PG" ? "Bachelor's Degree" : "Master's / Research Qualification"} • Research, Industry & Academic Pathways`
    });
  });
});

const allCourses = [...featuredCourses, ...generatedCourses];
document.getElementById("totalCoursesStat").textContent = `${allCourses.length}+`;

let activeTrack = "all";

function toggleDrawer() {
  document.getElementById("mobileDrawer").classList.toggle("open");
}

function setTrack(track, btn) {
  activeTrack = track;
  document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  btn.classList.add("active");
  renderCatalog();
}

function getBadgeClass(track) {
  if (track === "Upcoming") return "badge upcoming";
  if (track === "Doctoral") return "badge doctoral";
  return "badge";
}

function getTrackLabel(track) {
  if (track === "UG") return "Undergraduate (UG)";
  if (track === "PG") return "Postgraduate (PG)";
  if (track === "Doctoral") return "Doctoral (Ph.D)";
  return "Upcoming (2027–28)";
}

function renderCatalog() {
  const q = document.getElementById("searchInput").value.toLowerCase().trim();
  const fac = document.getElementById("facultySelect").value;
  const grid = document.getElementById("coursesGrid");
  const countEl = document.getElementById("catalogCount");

  const matches = allCourses.filter(c => {
    const trackOk = activeTrack === "all" || c.track === activeTrack;
    const facOk = fac === "all" || c.faculty === fac;
    const textOk = !q ||
      c.title.toLowerCase().includes(q) ||
      c.desc.toLowerCase().includes(q) ||
      c.faculty.toLowerCase().includes(q) ||
      c.modules.toLowerCase().includes(q);
    return trackOk && facOk && textOk;
  });

  countEl.textContent = `Showing ${matches.length} of ${allCourses.length} Programs`;

  if (matches.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; background: #fff; padding: 36px; border-radius: 10px; text-align: center; border: 1px solid var(--line);">No courses matched your search or filter. Try another keyword or reset filters.</div>`;
    return;
  }

  grid.innerHTML = matches.map(c => {
    const safeTitle = c.title.replace(/'/g, "\\'");
    return `
      <article class="course-card">
        <div>
          <div class="card-top">
            <span class="${getBadgeClass(c.track)}">${getTrackLabel(c.track)}</span>
            <span class="faculty-label">${c.faculty}</span>
          </div>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
        </div>
        <div>
          <div class="meta-row">
            <span>Duration: ${c.duration}</span>
            <span>Credit-Based</span>
          </div>
          <div class="card-actions">
            <button class="btn-sm-light" onclick="openCourseModal('${safeTitle}')">Course Details</button>
            <button class="btn-sm-navy" onclick="jumpToInquiry('${safeTitle}', '${c.track}')">Inquire</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function populateCourseDropdown() {
  const sel = document.getElementById("appCourse");
  sel.innerHTML = allCourses.map(c => `<option value="${c.title}">${c.title} — ${getTrackLabel(c.track)}</option>`).join("");
}

function openCourseModal(title) {
  const course = allCourses.find(c => c.title === title);
  if (!course) return;
  document.getElementById("mBadge").className = getBadgeClass(course.track);
  document.getElementById("mBadge").textContent = getTrackLabel(course.track);
  document.getElementById("mFaculty").textContent = course.faculty;
  document.getElementById("mTitle").textContent = course.title;
  document.getElementById("mDesc").textContent = course.desc;
  document.getElementById("mModules").textContent = course.modules;
  document.getElementById("mScope").textContent = course.scope;
  document.getElementById("mApplyBtn").onclick = () => {
    closeModal();
    jumpToInquiry(course.title, course.track);
  };
  document.getElementById("courseModal").classList.add("open");
}

function closeModal() {
  document.getElementById("courseModal").classList.remove("open");
}

function handleModalBg(e) {
  if (e.target.id === "courseModal") closeModal();
}

function jumpToInquiry(title, track) {
  document.getElementById("appCourse").value = title;
  const trackSelect = document.getElementById("appTrack");
  if (track === "UG") trackSelect.value = "Undergraduate (UG)";
  else if (track === "PG") trackSelect.value = "Postgraduate (PG)";
  else if (track === "Doctoral") trackSelect.value = "Doctoral (Ph.D)";
  else trackSelect.value = "Upcoming Course Cohort";
  document.getElementById("admissions").scrollIntoView({ behavior: "smooth" });
}

const termSchedules = {
  autumn: [
    ["Admissions & Merit Review", "May – July"],
    ["Freshers Orientation & Convocation", "August (Week 1)"],
    ["Tutorial & Seminar Instruction", "August – November"],
    ["Autumn Examinations & Grades", "Late November – December"]
  ],
  spring: [
    ["Spring & Transfer Admissions", "November – December"],
    ["Spring Term Commencement", "January (Week 2)"],
    ["Mid-Term Colloquia & Lab Reviews", "February – March"],
    ["Spring Assessments & Colloquium", "April"]
  ],
  summer: [
    ["Doctoral Proposal & Fellowship Review", "March – May"],
    ["Summer Research & Fieldwork Term", "May – July"],
    ["Capstone & Dissertation Viva Voce", "June – July"],
    ["Upcoming 2027–28 Curriculum Preview", "July"]
  ]
};

function switchTerm(key, btn) {
  document.querySelectorAll(".term-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("calendarBody").innerHTML = termSchedules[key]
    .map(row => `<tr><td><strong>${row[0]}</strong></td><td>${row[1]}</td></tr>`)
    .join("");
}

const researchData = {
  ai_cyber: {
    title: "Institute for Artificial Intelligence, Systems & Cybersecurity",
    desc: "Investigating adversarial robustness, cryptographic protocols, formal verification, and trustworthy machine learning across high-stakes institutions.",
    items: ["Zero-Trust & Post-Quantum Cryptography", "Explainable & Safe ML Systems", "Distributed Cloud & Edge Architectures", "Digital Forensics & Threat Modeling"],
    big: "$18M+",
    statText: "Annual research grants, doctoral fellowships, and sponsored laboratory initiatives."
  },
  econ_biz: {
    title: "Center for Macroeconomics, Markets & Enterprise Policy",
    desc: "Empirical policy research, econometric modeling, digital market dynamics, and corporate governance studies informing global institutions.",
    items: ["Macroeconomic & Monetary Modeling", "Digital Economy & FinTech Policy", "Behavioral & Experimental Economics", "Global Trade & Supply Resilience"],
    big: "65+ Papers",
    statText: "Peer-reviewed policy briefs, working papers, and economic monographs published annually."
  },
  med_bio: {
    title: "School of Biomedical, Clinical & Population Health Research",
    desc: "Advancing molecular diagnostics, epidemiology, cellular therapeutics, and public health interventions through interdisciplinary labs.",
    items: ["Genomics & Molecular Diagnostics", "Epidemiology & Disease Modeling", "Clinical & Translational Research", "Nutrition & Preventive Health"],
    big: "14 Labs",
    statText: "Specialized wet labs, clinical analytics suites, and collaborative hospital partnerships."
  },
  ling_cog: {
    title: "Center for Linguistics, Cognition & Aerospace Systems",
    desc: "Exploring human language structure, cognitive psychology, decision science, and autonomous flight & aerospace engineering.",
    items: ["Computational & Corpus Linguistics", "Cognitive & Clinical Psychology", "Flight Dynamics & Avionics Labs", "Human-Machine & Language Cognition"],
    big: "18 Ph.D. Tracks",
    statText: "Funded doctoral research tracks spanning language, mind, engineering, and science."
  }
};

function switchResearch(key, btn) {
  document.querySelectorAll(".res-tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const d = researchData[key];
  document.getElementById("resTitle").textContent = d.title;
  document.getElementById("resDesc").textContent = d.desc;
  document.getElementById("resList").innerHTML = d.items.map(i => `<li>${i}</li>`).join("");
  document.getElementById("resStat").textContent = d.big;
  document.getElementById("resStatText").textContent = d.statText;
}

function submitInquiry() {
  const name = document.getElementById("appName").value.trim();
  const contact = document.getElementById("appEmail").value.trim();
  const track = document.getElementById("appTrack").value;
  const course = document.getElementById("appCourse").value;
  const notes = document.getElementById("appNotes").value.trim();

  if (!name) {
    alert("Please enter the applicant's full name.");
    return;
  }

  // Replace with your official university/admissions WhatsApp number
  const phone = "919876543210";
  const msg = `Hello EDUVERA University Admissions,\nCourse: *${course}*\nTrack: ${track}\nApplicant: ${name}\nContact: ${contact || "Not provided"}\nNotes: ${notes || "None"}`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
}

switchTerm("autumn", document.querySelector(".term-btn"));
populateCourseDropdown();
renderCatalog();
