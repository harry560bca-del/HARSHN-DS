const API_BASE = "https://harshn-cs.onrender.com";

async function loadTools(){
  const container = document.getElementById("quickTools");
  try {
    const res = await fetch(API_BASE + "/tools");
    const tools = await res.json();
    container.innerHTML = tools.map(t=>`<div style="padding:10px;background:rgba(255,255,255,0.05);margin:6px;border-radius:6px">${t.name}</div>`).join("");
  } catch(err){
    container.innerHTML = "<p>Login to access tools</p>";
  }
}
loadTools();