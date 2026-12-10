(function(){
"use strict";
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.getElementById("yr").textContent = new Date().getFullYear();

/* ---------- data ---------- */
var projects = [
  {name:"Meridian Tower", loc:"Chicago, IL", year:2023, cat:"Commercial", img:"assets/img-04.webp", alt:"Glass curtain-wall facade of Meridian Tower rising into a clear sky"},
  {name:"Cascade Bridge Upgrade", loc:"Portland, OR", year:2022, cat:"Infrastructure", img:"assets/img-05.jpg", alt:"Crane lifting a concrete segment during the Cascade Bridge upgrade"},
  {name:"Ridgeview Residences", loc:"Denver, CO", year:2024, cat:"Residential", img:"assets/img-06.webp", alt:"Modern white residential building with dark balconies at Ridgeview Residences"},
  {name:"Foundry Lofts", loc:"Brooklyn, NY", year:2021, cat:"Renovation", img:"assets/img-07.jpg", alt:"Exposed brick loft interior with leather seating at Foundry Lofts"},
  {name:"Northgate Logistics Hub", loc:"Dallas, TX", year:2023, cat:"Commercial", img:"assets/img-08.webp", alt:"Long low logistics warehouse with loading bays at Northgate"},
  {name:"Solstice Civic Centre", loc:"Austin, TX", year:2022, cat:"Design & Build", img:"assets/img-09.jpg", alt:"Glass-fronted Solstice Civic Centre behind a paved public plaza"}
];
var services = [
  {t:"Residential", d:"Custom homes, multi-unit housing and neighbourhood-scale developments.", items:["Custom single homes","Apartment & condo blocks","Passive-house & net-zero builds","Groundworks to landscaping"], tl:"Typical timeline: 8–18 months"},
  {t:"Commercial", d:"Offices, retail and logistics buildings that open on schedule.", items:["Office towers & fit-outs","Retail & hospitality shells","Warehouses & logistics hubs","Tenant improvement works"], tl:"Typical timeline: 10–24 months"},
  {t:"Infrastructure", d:"Bridges, utilities and public works engineered for decades of load.", items:["Bridge construction & repair","Roads, drainage & utilities","Water & energy facilities","Seismic strengthening"], tl:"Typical timeline: 12–36 months"},
  {t:"Renovation", d:"Structural rescue and reinvention of buildings worth keeping.", items:["Full gut renovations","Historic facade restoration","Loft & warehouse conversions","Seismic & code upgrades"], tl:"Typical timeline: 3–12 months"},
  {t:"Design & Build", d:"Architects and builders under one roof, one contract, one price.", items:["Concept & planning drawings","Permitting handled in-house","Fixed-price guarantee","Single point of accountability"], tl:"Typical timeline: 9–20 months"},
  {t:"Project Management", d:"Our site discipline applied to your build, whoever holds the tools.", items:["Budget & schedule control","Subcontractor coordination","Weekly client reporting","Quality & safety audits"], tl:"Typical timeline: full project term"}
];
var steps = [
  {t:"Planning", w:"Weeks 1–6", d:"Drawings, permits, budget lock and a fixed programme before a single machine arrives."},
  {t:"Foundation", w:"Weeks 6–12", d:"Excavation, piling and concrete pours, surveyed and signed off at every stage."},
  {t:"Structure", w:"Months 3–9", d:"Frame, floors and roof go up floor by floor, with crane lifts planned to the hour."},
  {t:"Finishing", w:"Months 9–14", d:"Services, cladding and interiors, snagged room by room against the spec."},
  {t:"Handover", w:"Final fortnight", d:"Commissioning, warranties, manuals and keys, plus a 12-month defects promise."}
];
var quotes = [
  {q:"They handed Meridian Tower over eleven days early, with a snag list you could fit on a postcard.", n:"Dana Whitfield", r:"Development Director, Meridian Group"},
  {q:"The only contractor who ever called us before we had to call them. Weekly reports, zero surprises.", n:"Marcus Oyelaran", r:"Facilities Lead, Northgate Logistics"},
  {q:"Our 1920s foundry was a shell with pigeons. Benign Build turned it into 42 homes people queue for.", n:"Priya Raman", r:"Owner, Foundry Lofts Brooklyn"},
  {q:"Safety culture you can feel the moment you step on site. Our insurers noticed before we did.", n:"Tom Beckett", r:"City Engineer, Solstice Civic Centre"}
];

/* ---------- nav ---------- */
var nav = document.getElementById("nav");
addEventListener("scroll", function(){ nav.classList.toggle("scrolled", scrollY > 40); }, {passive:true});

/* ---------- hero video ---------- */
var vid = document.getElementById("heroVideo"), vidBtn = document.getElementById("vidBtn"), vidIcon = document.getElementById("vidIcon");
function setIcon(){
  vidIcon.innerHTML = vid.paused ? '<path d="M7 4l13 8-13 8z"/>' : '<rect x="5" y="4" width="5" height="16"/><rect x="14" y="4" width="5" height="16"/>';
  vidBtn.setAttribute("aria-label", vid.paused ? "Play background video" : "Pause background video");
}
vidBtn.addEventListener("click", function(){ vid.paused ? vid.play() : vid.pause(); });
vid.addEventListener("play", setIcon); vid.addEventListener("pause", setIcon);
vid.addEventListener("error", function(){ vid.style.display = "none"; setIcon(); }, true);
if (reduced) { vid.removeAttribute("autoplay"); vid.pause(); }
setIcon();

/* ---------- marquee ---------- */
var words = ["Build","Design","Renovate","Deliver"];
var seq = words.concat(words).map(function(w,i){ return "<span>" + (i % 2 ? "<i>" + w + "</i>" : w) + " ✦</span>"; }).join("");
document.getElementById("mq").innerHTML = seq + seq;

/* ---------- projects gallery ---------- */
var gal = document.getElementById("gallery");
gal.innerHTML = projects.map(function(p){
  return '<article class="card"><div class="ph"><img src="' + p.img + '" alt="' + p.alt + '" loading="lazy"></div>' +
    '<div class="bd"><div><h3>' + p.name + '</h3><div class="loc">' + p.loc + '</div></div>' +
    '<div style="text-align:right"><span class="tag">' + p.cat + '</span><div class="yr" style="margin-top:10px">' + p.year + '</div></div></div></article>';
}).join("");
function galStep(){ var c = gal.querySelector(".card"); return c ? c.offsetWidth + 20 : 400; }
document.getElementById("galNext").addEventListener("click", function(){ gal.scrollBy({left: galStep(), behavior:"smooth"}); });
document.getElementById("galPrev").addEventListener("click", function(){ gal.scrollBy({left: -galStep(), behavior:"smooth"}); });
var drag = null;
gal.addEventListener("pointerdown", function(e){ drag = {x:e.clientX, l:gal.scrollLeft}; gal.classList.add("dragging"); });
addEventListener("pointermove", function(e){ if (drag) gal.scrollLeft = drag.l - (e.clientX - drag.x); });
addEventListener("pointerup", function(){ drag = null; gal.classList.remove("dragging"); });

/* ---------- services ---------- */
var svcGrid = document.getElementById("svcGrid");
svcGrid.innerHTML = services.map(function(s,i){
  return '<button class="svc rv" aria-expanded="false"><div class="top"><div><span class="no">0' + (i+1) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></div><span class="plus" aria-hidden="true">+</span></div>' +
    '<div class="detail"><div class="detail-in"><ul>' + s.items.map(function(x){ return "<li>" + x + "</li>"; }).join("") +
    '</ul><span class="tl">' + s.tl + '</span></div></div></button>';
}).join("");
svcGrid.querySelectorAll(".svc").forEach(function(card){
  card.addEventListener("click", function(){
    var open = card.classList.contains("open"), detail = card.querySelector(".detail");
    svcGrid.querySelectorAll(".svc.open").forEach(function(o){ o.classList.remove("open"); o.setAttribute("aria-expanded","false"); o.querySelector(".detail").style.maxHeight = "0"; });
    if (!open){ card.classList.add("open"); card.setAttribute("aria-expanded","true"); detail.style.maxHeight = detail.scrollHeight + "px"; }
  });
});

/* ---------- process steps ---------- */
var stepsEl = document.getElementById("steps");
steps.forEach(function(s,i){
  var d = document.createElement("div"); d.className = "step";
  d.innerHTML = '<div class="dot">' + (i+1) + '</div><span class="when">' + s.w + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p>';
  stepsEl.appendChild(d);
});
var railFill = document.getElementById("railFill"), stepEls = stepsEl.querySelectorAll(".step");
function processScroll(){
  var r = stepsEl.getBoundingClientRect(), vh = innerHeight;
  var p = Math.min(1, Math.max(0, (vh * 0.78 - r.top) / Math.max(1, r.height)));
  if (innerWidth >= 1000) railFill.style.transform = "scaleX(" + p + ")";
  else railFill.style.transform = "scaleY(" + p + ")";
  stepEls.forEach(function(el,i){ el.classList.toggle("lit", p >= (i + 0.35) / stepEls.length); });
}
addEventListener("scroll", processScroll, {passive:true});
addEventListener("resize", processScroll); processScroll();

/* ---------- before / after ---------- */
var ba = document.getElementById("ba"), baRange = document.getElementById("baRange");
baRange.addEventListener("input", function(){ ba.style.setProperty("--split", baRange.value + "%"); });

/* ---------- testimonials ---------- */
var tStage = document.getElementById("tStage"), tDots = document.getElementById("tDots"), tIdx = 0, tTimer = null;
tStage.innerHTML = quotes.map(function(q,i){
  return '<figure class="t-slide' + (i===0 ? " on" : "") + '"><blockquote>' + q.q + '”</blockquote><figcaption><b>' + q.n + '</b>' + q.r + '</figcaption></figure>';
}).join("");
tDots.innerHTML = quotes.map(function(_,i){
  return '<button class="dot-btn' + (i===0 ? " on" : "") + '" aria-label="Show testimonial ' + (i+1) + '"><i></i></button>';
}).join("");
function showT(i){
  tIdx = (i + quotes.length) % quotes.length;
  tStage.querySelectorAll(".t-slide").forEach(function(s,j){ s.classList.toggle("on", j === tIdx); });
  tDots.querySelectorAll(".dot-btn").forEach(function(s,j){ s.classList.toggle("on", j === tIdx); });
}
function tAuto(){ clearInterval(tTimer); if (!reduced) tTimer = setInterval(function(){ showT(tIdx + 1); }, 5200); }
document.getElementById("tNext").addEventListener("click", function(){ showT(tIdx + 1); tAuto(); });
document.getElementById("tPrev").addEventListener("click", function(){ showT(tIdx - 1); tAuto(); });
tDots.querySelectorAll(".dot-btn").forEach(function(b,i){ b.addEventListener("click", function(){ showT(i); tAuto(); }); });
tStage.addEventListener("pointerenter", function(){ clearInterval(tTimer); });
tStage.addEventListener("pointerleave", tAuto);
tAuto();

/* ---------- counters + bars + reveals ---------- */
function countUp(el){
  var target = +el.dataset.count, t0 = null;
  if (reduced){ el.textContent = target; return; }
  function frame(t){ if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1600);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(frame); }
  requestAnimationFrame(frame);
}
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll("[data-count]").forEach(countUp);
    if (en.target.dataset.count) countUp(en.target);
    en.target.querySelectorAll(".bar i").forEach(function(b){ b.style.transition="none"; b.style.width="0"; void b.offsetWidth; b.style.transition=""; b.style.width = b.dataset.w + "%"; });
    io.unobserve(en.target);
  });
}, {threshold:.08});
document.querySelectorAll(".rv, .stats, #bars").forEach(function(el){ io.observe(el); });

/* ---------- GSAP polish (optional layer) ---------- */
if (window.gsap && window.ScrollTrigger && !reduced){
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".hero h1", {y:70, opacity:0, duration:1.1, ease:"power3.out", delay:.15});
  gsap.from(".hero p, .hero-ctas, .hero-meta", {y:34, opacity:0, duration:.9, ease:"power3.out", stagger:.14, delay:.45});
  gsap.to(".hero-media", {yPercent:14, ease:"none", scrollTrigger:{trigger:".hero", start:"top top", end:"bottom top", scrub:true}});
}

/* ---------- calculator ---------- */
var TYPES = [
  {id:"res", label:"Residential", rate:1850, months:0.016, base:6},
  {id:"com", label:"Commercial", rate:2400, months:0.013, base:9},
  {id:"ren", label:"Renovation", rate:1200, months:0.010, base:3},
  {id:"inf", label:"Infrastructure", rate:3100, months:0.018, base:12}
];
var QUALS = [
  {id:"std", label:"Standard", mult:1},
  {id:"prm", label:"Premium", mult:1.35},
  {id:"lmk", label:"Landmark", mult:1.8}
];
var selType = TYPES[0], selQual = QUALS[0];
function pills(el, items, get, set){
  el.innerHTML = items.map(function(it){ return '<button class="pill" data-id="' + it.id + '" aria-pressed="' + (get() === it) + '">' + it.label + '</button>'; }).join("");
  el.querySelectorAll(".pill").forEach(function(b){
    b.addEventListener("click", function(){
      set(items.filter(function(x){ return x.id === b.dataset.id; })[0]);
      el.querySelectorAll(".pill").forEach(function(x){ x.setAttribute("aria-pressed", x === b); });
      calc();
    });
  });
}
var sizeRange = document.getElementById("sizeRange");
function money(n){
  if (n >= 1e6) return "$" + (n/1e6).toFixed(n >= 1e7 ? 1 : 2).replace(/\.?0+$/,"") + "m";
  return "$" + Math.round(n/1000) + "k";
}
function calc(){
  var size = +sizeRange.value;
  document.getElementById("sizeVal").textContent = size.toLocaleString("en-US");
  var rate = selType.rate * selQual.mult, mid = rate * size;
  document.getElementById("rPrice").innerHTML = money(mid * 0.88) + ' <span class="y">–</span> ' + money(mid * 1.12);
  document.getElementById("rSummary").textContent = selType.label + " · " + selQual.label + " finish · " + size.toLocaleString("en-US") + " m²";
  document.getElementById("rRate").textContent = "$" + Math.round(rate).toLocaleString("en-US") + " / m²";
  var months = Math.max(2, Math.round(selType.base + size * selType.months * (selQual.mult > 1.5 ? 1.25 : 1)));
  document.getElementById("rDur").textContent = months >= 24 ? (months/12).toFixed(1).replace(".0","") + " years" : months + " months";
  document.getElementById("rCrew").textContent = Math.min(220, Math.max(8, Math.round(size / 28))) + " people";
}
pills(document.getElementById("typePills"), TYPES, function(){ return selType; }, function(v){ selType = v; });
pills(document.getElementById("qualPills"), QUALS, function(){ return selQual; }, function(v){ selQual = v; });
sizeRange.addEventListener("input", calc);
calc();

/* ---------- contact form (front-end demo) ---------- */
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  var name = document.getElementById("fName").value.trim(),
      email = document.getElementById("fEmail").value.trim(),
      msg = document.getElementById("fMsg").value.trim(),
      err = document.getElementById("formErr");
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !msg){
    err.textContent = "Please add your name, a valid email and a line about the project.";
    err.style.display = "block"; return;
  }
  err.style.display = "none";
  document.getElementById("sentText").textContent =
    "Thanks, " + name.split(" ")[0] + " — your " + document.getElementById("fType").value.toLowerCase() +
    " enquiry is noted. A project lead will reply to " + email + " within one working day.";
  this.style.display = "none";
  document.getElementById("sentBox").classList.add("show");
});
})();
