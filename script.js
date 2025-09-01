const elHH   = document.querySelector(".hh");
const elMM   = document.querySelector(".mm");
const elSS   = document.querySelector(".ss");
const elDate = document.querySelector(".date");
const elTZ   = document.querySelector(".tz");
const pills  = document.querySelectorAll(".pill");   
const timeWrap = document.querySelector(".time");    


let elAMPM = document.querySelector(".ampm");
if (!elAMPM) {
  elAMPM = document.createElement("span");
  elAMPM.className = "ampm";
  elAMPM.style.marginLeft = "10px";
  elAMPM.style.opacity = "0.8";
  elAMPM.style.fontWeight = "600";
  elAMPM.style.fontSize = "clamp(.9rem, 2.3vw, 1.05rem)";
  
  timeWrap.appendChild(elAMPM);
}


const pad2 = n => String(n).padStart(2, "0");
const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

let is24h = true; 


function renderNow() {
  const now = new Date();

  let hh = now.getHours();
  const mm = now.getMinutes();
  const ss = now.getSeconds();

  
  const ampm = hh < 12 ? "AM" : "PM";
  const displayHH = is24h ? hh : (hh % 12 || 12);

  elHH.textContent = pad2(displayHH);
  elMM.textContent = pad2(mm);
  elSS.textContent = pad2(ss);

 
  elAMPM.textContent = is24h ? "" : ampm;
  elAMPM.style.display = is24h ? "none" : "inline-block";

 
  const dateStr = now.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });
  elDate.textContent = dateStr.replace(",", " •");

 
  elTZ.textContent = timeZone;
}


function setMode(use24h) {
  is24h = use24h;

  
  pills.forEach((btn, idx) => {
    const shouldBeActive = (use24h && idx === 0) || (!use24h && idx === 1);
    btn.classList.toggle("active", shouldBeActive);
  });

  renderNow(); 
}

pills.forEach((btn, idx) => {
  btn.addEventListener("click", () => {
    
    setMode(idx === 0);
  });
});


renderNow();
setInterval(renderNow, 250);
