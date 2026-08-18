const grid = document.getElementById("projectGrid");
const filters = document.getElementById("filters");
const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");

const categories = ["All", ...new Set(projects.map(p => p.category))];

function placeholder(project, large=false){
  return `<div class="${large ? "modal-placeholder" : "project-placeholder"} accent-${project.accent}">
    <span>${String(project.id).padStart(2,"0")}</span>
  </div>`;
}

function imageOrPlaceholder(project, large=false){
  if(project.cover){
    return `<img src="${project.cover}" alt="${project.title}" loading="lazy">`;
  }
  return placeholder(project, large);
}

function renderFilters(active="All"){
  filters.innerHTML = categories.map(c =>
    `<button class="filter ${c===active ? "active":""}" data-filter="${c}">${c}</button>`
  ).join("");
  filters.querySelectorAll(".filter").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      renderFilters(btn.dataset.filter);
      renderProjects(btn.dataset.filter);
    });
  });
}

function renderProjects(active="All"){
  const list = active==="All" ? projects : projects.filter(p=>p.category===active);
  grid.innerHTML = list.map(p=>`
    <article class="project-card reveal visible" data-id="${p.id}" tabindex="0" aria-label="Open ${p.title}">
      <div class="project-image">
        ${imageOrPlaceholder(p)}
        <span class="project-no">${String(p.id).padStart(2,"0")}</span>
        <span class="project-category">${p.category}</span>
      </div>
      <div class="project-info">
        <h3>${p.title}</h3>
        <p>${p.subtitle}</p>
        <div class="project-tags">${p.tags.map(t=>`<span class="project-tag">${t}</span>`).join("")}</div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".project-card").forEach(card=>{
    card.addEventListener("click", ()=>openProject(Number(card.dataset.id)));
    card.addEventListener("keydown", e=>{
      if(e.key==="Enter" || e.key===" ") { e.preventDefault(); openProject(Number(card.dataset.id)); }
    });
  });
}

function openProject(id){
  const p = projects.find(x=>x.id===id);
  if(!p) return;
  window.location.href = `case-study.html?project=${encodeURIComponent(p.slug)}`;
}

function closeModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.classList.remove("modal-open");
}
document.querySelectorAll("[data-close-modal]").forEach(el=>el.addEventListener("click", closeModal));
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeModal(); });

document.querySelectorAll("[data-scroll]").forEach(el=>{
  el.addEventListener("click", ()=>{
    document.querySelector(el.dataset.scroll)?.scrollIntoView({behavior:"smooth"});
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle?.addEventListener("click", ()=>{
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open ? "true":"false");
});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

const cursor = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", e=>{
  cursor.style.left = e.clientX+"px";
  cursor.style.top = e.clientY+"px";
  cursor.style.opacity = "1";
});
window.addEventListener("pointerleave",()=>cursor.style.opacity="0");

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add("visible"); });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

renderFilters();
renderProjects();
