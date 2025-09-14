// script.js — frontend logic
const BACKEND = "https://harshn-cs.onrender.com"; // <-- backend link (already set)

document.addEventListener("DOMContentLoaded", () => {
  loadQuickTools();
  loadProjects();
  setupIntroModal();
});

// Quick tools loader
async function loadQuickTools(){
  const container = document.getElementById("quickTools");
  container.innerHTML = `<div class="muted">Loading tools...</div>`;
  try {
    const res = await fetch(`${BACKEND}/tools`);
    if (!res.ok) throw new Error("No tools");
    const tools = await res.json();
    if (!Array.isArray(tools) || tools.length===0){
      container.innerHTML = `<div class="muted">No tools available. Login to unlock.</div>`;
      return;
    }
    container.innerHTML = tools.map(t => `
      <div class="tool">
        <h4>${escapeHtml(t.name)}</h4>
        <p class="muted">${escapeHtml(t.desc || "")}</p>
        ${t.demo ? `<a class="btn ghost" href="${t.demo}" target="_blank">▶ Run</a>` : ""}
        ${t.source ? `<a class="btn" style="margin-left:8px" href="${t.source}" target="_blank">📂 Source</a>` : ""}
      </div>
    `).join("");
  } catch(err){
    // likely backend offline or CORS; show friendly message
    container.innerHTML = `<div class="muted">Login to access tools (or backend unreachable).</div>`;
    console.warn("Tools load error:", err);
  }
}

// Projects loader
async function loadProjects(){
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = `<div class="muted">Loading projects...</div>`;
  try {
    const res = await fetch(`${BACKEND}/projects`);
    if (!res.ok) throw new Error("No projects");
    const projects = await res.json();
    grid.innerHTML = projects.map(p => `
      <div class="project-card">
        <h4>${escapeHtml(p.title)}</h4>
        <p class="muted">${escapeHtml(p.desc || "")}</p>
        ${p.link ? `<a class="btn ghost" href="${p.link}" target="_blank">Open Demo</a>` : `<a class="btn ghost" href="projects.html">Open</a>`}
      </div>
    `).join("");
  } catch (err){
    grid.innerHTML = `<div class="muted">Projects currently unavailable (backend or CORS). Try again later.</div>`;
    console.warn("Projects load error:", err);
  }
}

// Intro modal
function setupIntroModal(){
  const modal = document.getElementById("introModal");
  const btn = document.getElementById("watchIntro");
  const closeBtn = document.getElementById("closeIntro");
  if(btn) btn.addEventListener("click", ()=> modal.classList.remove("hidden"));
  if(closeBtn) closeBtn.addEventListener("click", ()=> modal.classList.add("hidden"));
}

// small helper to avoid XSS
function escapeHtml(s){ if(!s) return ""; return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
