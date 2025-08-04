// Datos de asociados
const asociados = [{"login": "bricafon", "turno": "DB", "procesos": ["Pick", "Pit", "Pack", "Rebin", "Dock"], "color": "dodgerblue"}, {"login": "islrica", "turno": "D5", "procesos": ["Pick", "Dock"], "color": "gold"}, {"login": "anorvpma", "turno": "DX", "procesos": ["Pick", "Dock"], "color": "tomato"}, {"login": "seguralm", "turno": "DB", "procesos": ["Pick", "Dock", "Trans"], "color": "violet"}, {"login": "ivzpauli", "turno": "DX", "procesos": ["Pick", "Dock"], "color": "limegreen"}, {"login": "isavargy", "turno": "D5", "procesos": ["Pick", "Dock"], "color": "orange"}, {"login": "pinedrol", "turno": "DX", "procesos": ["Dock", "Pick"], "color": "orchid"}, {"login": "gagibran", "turno": "DB", "procesos": ["Pick", "Pack", "Rebin", "Dock", "Capitan"], "color": "teal"}, {"login": "aedsonsa", "turno": "DB", "procesos": ["Pick", "Dock", "Capitan", "TDR"], "color": "darkred"}, {"login": "quirozzg", "turno": "DX", "procesos": ["Pick", "Pack", "Dock"], "color": "slateblue"}];

// Estado
let asignaciones = JSON.parse(localStorage.getItem("asignaciones_v4") || "{}");
let currentDate = new Date();

// DOM
const calendarEl = document.getElementById("calendar");
const monthYearEl = document.getElementById("monthYear");
const popup = document.getElementById("popup");
const popupBody = document.getElementById("popupBody");

// Render
function renderCalendar() {
  calendarEl.innerHTML = "";
  const y = currentDate.getFullYear(), m = currentDate.getMonth();
  monthYearEl.textContent = currentDate.toLocaleString("es-MX", { month:'long', year:'numeric' });
  const firstDay = new Date(y,m,1).getDay();
  const daysInMonth = new Date(y,m+1,0).getDate();
  for(let i=0;i<firstDay;i++) calendarEl.appendChild(document.createElement("div"));
  for(let d=1; d<=daysInMonth; d++) {
    const dateKey = `${y}-${m+1}-${d}`;
    const cell = document.createElement("div");
    cell.innerHTML = `<div class="day-number">${d}</div>`;
    (asignaciones[dateKey]||[]).forEach(a=>{
      const strip = document.createElement("div");
      strip.className = "asignacion";
      strip.style.background = a.color;
      strip.setAttribute("title", a.login);
      cell.appendChild(strip);
    });
    cell.onclick = () => showPopup(dateKey);
    calendarEl.appendChild(cell);
  }
}

// Popup
function showPopup(dateKey) {
  popup.classList.remove("hidden");
  popupBody.innerHTML = `<h3>Asignar a ${dateKey}</h3>`;
  asociados.forEach(a=>{
    const div = document.createElement("div");
    div.innerHTML = `
      <strong style="color:${a.color}">${a.login}</strong> (${a.turno})<br>
      <small>${a.procesos.join(", ")}</small><br>
      <button class="small" onclick="assignDay('${dateKey}','${a.login}',false)">Vacaciones</button>
      <button class="small" onclick="assignDay('${dateKey}','${a.login}',true)">DP</button>
    `;
    popupBody.appendChild(div);
  });
}

function closePopup() { popup.classList.add("hidden"); }

function assignDay(dateKey, login, dp) {
  const a = asociados.find(x=>x.login===login);
  if(!asignaciones[dateKey]) asignaciones[dateKey] = [];
  asignaciones[dateKey].push({ login, color: dp ? 'gray' : a.color });
  localStorage.setItem("asignaciones_v4", JSON.stringify(asignaciones));
  renderCalendar();
  closePopup();
}

// Navigation
document.getElementById("prevMonth").addEventListener("click", () => { currentDate.setMonth(currentDate.getMonth()-1); renderCalendar(); });
document.getElementById("nextMonth").addEventListener("click", () => { currentDate.setMonth(currentDate.getMonth()+1); renderCalendar(); });

// Init
window.onload = renderCalendar;
