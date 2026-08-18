const params = new URLSearchParams(location.search);
const slug = params.get("project");
const project = projects.find(p => p.slug === slug) || projects[0];

function setText(id, value){ const el=document.getElementById(id); if(el) el.textContent=value || ""; }

document.title = `${project.title} — Mayur Lindait`;
document.getElementById("metaDescription").content = `${project.title} case study by Mayur Lindait, Senior Graphic Designer.`;

setText("caseKicker", `${String(project.id).padStart(2,"0")} · ${project.category.toUpperCase()} · ${project.year}`);
setText("caseTitle", project.title);
setText("caseSubtitle", project.subtitle);
setText("caseBrief", project.brief);
setText("caseObjective", project.objective);
setText("caseImpact", project.impact);
setText("caseRole", project.roleDetail);

document.getElementById("caseMeta").innerHTML = `
  <div><span>CLIENT</span><strong>${project.client}</strong></div>
  <div><span>YEAR</span><strong>${project.year}</strong></div>
  <div><span>INDUSTRY</span><strong>${project.industry}</strong></div>
  <div><span>ROLE</span><strong>${project.role}</strong></div>
  <div style="grid-column:1/-1"><span>SCOPE</span><strong>${project.scope}</strong></div>
`;

const cover = document.getElementById("caseCover");
cover.innerHTML = project.cover
  ? `<div class="case-cover-inner"><img src="${project.cover}" alt="${project.title}"></div>`
  : `<div class="case-cover-inner case-cover-placeholder"><span>${String(project.id).padStart(2,"0")}</span></div>`;

const sectionsWrap = document.getElementById("caseSections");
const sections = project.sections || [];
sectionsWrap.innerHTML = sections.map((s, i) => `
  <section class="case-section">
    <div class="case-section-grid">
      <div>
        <p class="eyebrow">${String(i+1).padStart(2,"0")}</p>
        <h2>${s.title}</h2>
      </div>
      <div>
        <p class="case-section-copy">${s.text}</p>
        <div class="case-media">
          ${s.image ? `<img src="${s.image}" alt="${s.title}">` : `<div class="case-media-placeholder"><span>${String(i+1).padStart(2,"0")}</span></div>`}
        </div>
      </div>
    </div>
  </section>
`).join("");

const currentIndex = projects.findIndex(p=>p.id===project.id);
const next = projects[(currentIndex+1)%projects.length];
document.getElementById("nextLink").href = `case-study.html?project=${encodeURIComponent(next.slug)}`;
setText("nextNumber", String(next.id).padStart(2,"0"));
setText("nextTitle", next.title);
setText("year", new Date().getFullYear());
