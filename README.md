# EDUVERA University — Academic & Institutional Web Portal

A responsive, international-standard university web portal built with semantic **HTML5**, modular **CSS3**, and **Vanilla JavaScript**, designed for static deployment on **GitHub Pages**

> **Motto:** *Learn With Trust. Grow With Confidence.*
---

## Live Demo

* **Live Website:** [View EDUVERA University Live](https://<your-username>.github.io/eduvera_website_/)
  

## Key Features

* **105+ Dynamic Degree & Course Catalog:** Real-time keyword search, faculty-level filtering across **8 Academic Faculties**, and tier filtering across **Undergraduate (UG)**, **Postgraduate (PG)**, **Doctoral (Ph.D.)**, and **Upcoming (2027–28)** cohorts.
* **Interactive Syllabus & Scope Modal:** Allows prospective students to inspect core modules, seminar topics, eligibility rules, and career/research outcomes for every listed program.
* **Interactive Academic Term Calendar:** Tabbed schedule switcher covering **Autumn**, **Spring**, and **Summer & Doctoral** milestones.
* **Research Institutes & Fellowships Showcase:** Dynamic switcher highlighting active research centers, laboratories, grants, and doctoral tracks across AI/Cybersecurity, Economics, Medical/Life Sciences, and Linguistics/Aviation.
* **Direct Admissions Inquiry Workflow:** Auto-populates the selected degree and entry track into the admissions desk form with instant WhatsApp inquiry routing.
* **Cohesive Collegiate Branding & Mobile-First UX:** Custom navy-and-gold color palette, editorial serif headings paired with crisp UI controls, and a responsive mobile navigation drawer[span_4](start_span)[span_4](end_span)[span_5](start_span)[span_5](end_span).

---

## Project Structure

```text
├── index.html        # Main semantic HTML structure and layout sections
├── styles.css        # Custom CSS variables, responsive grids, modals, and collegiate theme
├── script.js         # 105+ course database, live search/filter engine, and interactive tabs
├── 1000261020.png    # Official EDUVERA University emblem/logo
└── README.md         # Project documentation
```

## Project Structure

- `index.html` — Main semantic HTML structure and layout sections
- `styles.css` — Custom CSS variables, responsive grids, modals, and collegiate theme
- `script.js` — 105+ course database, live search/filter engine, and interactive tabs
- `Edu_logo.png` — Official EDUVERA University emblem/logo
- `README.md` — Project documentation

---

## Getting Started & Deployment

### Run Locally
1. Clone or download this repository.
2. Open `index.html` directly in any modern web browser—no build tools or external dependencies required.

### Deploy on GitHub Pages
1. Push `index.html`, `styles.css`, `script.js`, and `1000261020.png` to the `main` branch of your GitHub repository.
2. Navigate to **Settings → Pages** in your repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Your site will be live within 1–3 minutes at `https://<your-username>.github.io/<your-repository-name>/`.

---

## Customization

* **Admissions Contact Number:** Update the `phone` variable inside `submitInquiry()` in `script.js` to route inquiries to your institution's official WhatsApp number.
* **Adding New Courses:** Append new course objects to `featuredCourses` or `expansionTemplates` inside `script.js`—the course counter and admissions dropdown update automatically.

---

## License

© 2026 EDUVERA University. All Rights Reserved.
