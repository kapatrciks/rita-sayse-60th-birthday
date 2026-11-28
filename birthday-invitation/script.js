/* ===== EDIT HERE: central configuration ===== */
const celebration = {
  rsvpUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSc9bz9el6ytW0AYIoEmSsQmhdLOJhUyWQlWwcgTwLER7REMCA/viewform?usp=dialog",
  rsvpEmbedUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSc9bz9el6ytW0AYIoEmSsQmhdLOJhUyWQlWwcgTwLER7REMCA/viewform?embedded=true",
  rsvpDeadline: "December 10, 2026",

  celebrantName: "Rita Sayse",
  age: 60,
  eventDate: "December 20, 2026",
  eventTime: "11:30 AM",
  eventISO: "2026-12-20T10:00:00+08:00", // e.g. "2027-04-18T16:00:00+08:00" – drives the countdown
  venueName: "Sonato Garden",
  venueAddress: "Sonato Garden, New Washington, Aklan",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3907.7668652037623!2d122.43908257532013!3d11.639955388566095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a583c2a4119455%3A0x2eecb5c8ce3d7eb3!2sSonato's%20Garden!5e0!3m2!1sen!2sph!4v1795852744564!5m2!1sen!2sph",
  googleMapsDirectionsUrl: "",
  invitationUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Kalibo+Event+Planner+-+Judan+Vargas+Events", // set to the deployed URL, then the QR code appears
  backgroundMusic: "audio/dancing-queen.mp3", // e.g. "audio/music.mp3"
  message:
    "Sixty years of beautiful memories, meaningful friendships, endless love, and countless blessings.\n\nAs we celebrate this special milestone, we would be delighted to share this memorable occasion with the people who have made life’s journey even more meaningful.",
  gallery: [
    ["Family memories", "images/with tito/memories3.jpg"],
    ["Travel memories", "images/with tito/memories4.jpg"],
    ["Celebrations", "images/memories2.jpg"],
    ["Portraits", "images/memories.jpg"],
    ["Special occasions", "images/childhood.jpg"],
    ["Family memories", "images/celebrant.jpg"],
    ["Travel memories", "images/milestone.jpg"],
  ],
};
/* ============================================ */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
const C = celebration;
$$("[data-name]").forEach((e) => (e.textContent = C.celebrantName));
$$("[data-f]").forEach((e) => (e.textContent = C[e.dataset.f]));
$("#msgText").innerHTML = C.message
  .split("\n\n")
  .map((p) => "<p>" + p.replace(/</g, "&lt;") + "</p>")
  .join("");
function img(el) {
  const s = el.dataset.img;
  if (!s) return;
  const i = new Image();
  i.alt = "";
  // i.loading = "lazy";
  i.onload = () => el.appendChild(i);
  i.src = s;
}
/* gallery */
const mas = $("#mas");
const ALL = C.gallery.slice();
let list;
mas.insertAdjacentHTML(
  "beforebegin",
  '<div class="chips" id="chips" role="group" aria-label="Gallery categories"></div>',
);
const cats = ["All", ...new Set(ALL.map((g) => g[0]))];
$("#chips").innerHTML = cats
  .map((c) => '<button class="chip" data-c="' + c + '">' + c + "</button>")
  .join("");
$("#chips").onclick = (e) => {
  const c = e.target.dataset.c;
  if (c) renderG(c, 1);
};
function renderG(c, re) {
  list = C.gallery = c === "All" ? ALL : ALL.filter((g) => g[0] === c);
  mas.innerHTML = "";
  list.forEach((g, i) => {
    const b = document.createElement("button");
    b.className = "g rv in";
    b.setAttribute("aria-label", "Open photo: " + g[0]);
    b.innerHTML = '<div class="ph" data-img="' + g[1] + '">' + g[0] + "</div>";
    mas.appendChild(b);
    b.onclick = () => {
      C.gallery = list;
      openLb(i);
    };
  });
  if (re) $$("[data-img]", mas).forEach(img);
  $$(".chip").forEach((x) => x.classList.toggle("on", x.dataset.c === c));
}
renderG("All");
let cur = 0;
const lb = $("#lb"),
  lbs = $("#lbs");
function showLb() {
  const g = C.gallery[cur];
  lbs.innerHTML = g[0];
  lbs.dataset.img = g[1];
  img(lbs);
}
function openLb(i) {
  cur = i;
  showLb();
  lb.classList.add("show");
}
$("#lbx").onclick = () => lb.classList.remove("show");
$("#lbp").onclick = () => {
  cur = (cur + C.gallery.length - 1) % C.gallery.length;
  showLb();
};
$("#lbn").onclick = () => {
  cur = (cur + 1) % C.gallery.length;
  showLb();
};
addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    $("#lbx").click();
    $("#rsx").click();
  }
  if (lb.classList.contains("show")) {
    if (e.key === "ArrowRight") $("#lbn").click();
    if (e.key === "ArrowLeft") $("#lbp").click();
  }
});
/* venue discovery, memory reel, section bands */
const vp = $("#venue .ph");
if (vp) {
  vp.insertAdjacentHTML(
    "beforeend",
    '<span class="hint">Tap to discover the venue</span><div class="vov"><i class="mk"></i><h3></h3><p></p><a class="btn" target="_blank" rel="noopener">Get Directions</a></div>',
  );
  const vo = $(".vov", vp);
  $("h3", vo).textContent = C.venueName;
  $("p", vo).textContent = C.venueAddress;
  vp.style.cursor = "pointer";
  vp.onclick = (e) => {
    if (e.target.closest("a")) return;
    $("a", vo).href = $("#dir").href;
    vo.classList.toggle("show");
  };
}
$("#details").insertAdjacentHTML(
  "beforebegin",
  '<section id="reel"><div class="wrap c"><div class="script rv">Scroll through time</div><h2 class="rv">Discover a Memory</h2><p id="rc"></p><button class="btn ghost" id="surp">Surprise me</button></div><div class="tw"><div class="track" id="track"></div></div></section>',
);
const N = ALL.length;
$("#rc").textContent = "Memory 1 of " + N;
ALL.forEach((g, i) => {
  const b = document.createElement("button");
  b.className = "pn";
  b.setAttribute("aria-label", "Open memory: " + g[0]);
  b.innerHTML =
    '<div class="ph" data-img="' +
    g[1] +
    '">' +
    g[0] +
    '</div><span class="cap">' +
    g[0] +
    "</span>";
  b.onclick = () => {
    C.gallery = ALL;
    openLb(i);
  };
  $("#track").appendChild(b);
});
$("#surp").onclick = () => {
  C.gallery = ALL;
  openLb(Math.floor(Math.random() * N));
};
$("#gallery").insertAdjacentHTML(
  "beforebegin",
  '<div class="band" aria-hidden="true">' +
    '<svg viewBox="0 0 300 300"><use href="#spray"/></svg>'.repeat(5) +
    "</div>",
);
$("#final .info").insertAdjacentHTML(
  "beforebegin",
  '<div class="fin60" aria-hidden="true">60</div>',
);
$$("[data-img]").forEach(img);
/* reveal */
$$("h2,.script.rv").forEach((h) => {
  if (h.children.length || h.closest("#gate")) return;
  h.classList.add("split");
  let n = 0;
  h.innerHTML = h.textContent
    .trim()
    .split(/\s+/)
    .map(
      (w) =>
        '<span class="w"><i style="--i:' +
        n++ +
        '">' +
        w.replace(/&/g, "&amp;") +
        "</i></span>",
    )
    .join(" ");
});
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      const on = e.isIntersecting;
      e.target.classList.toggle("in", on);
      (e.target._c || []).forEach((c) => c.classList.toggle("in", on));
    }),
  { threshold: 0.1 },
);
$$(".rv,.clip").forEach((e) => {
  const t = e.classList.contains("clip") ? e.parentElement : e;
  if (t !== e) t._c = (t._c || []).concat(e);
  io.observe(t);
});
/* nav */
const nav = $("#nav"),
  toTop = $("#top");
addEventListener(
  "scroll",
  () => {
    nav.classList.toggle("solid", scrollY > 40);
    toTop.classList.toggle("show", scrollY > 700);
  },
  { passive: true },
);
toTop.onclick = () => scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
const bg = $("#burger"),
  menu = $("#menu");
bg.onclick = () => {
  const o = bg.getAttribute("aria-expanded") !== "true";
  bg.setAttribute("aria-expanded", o);
  menu.classList.toggle("show", o);
};
$$("#menu a").forEach(
  (a) =>
    (a.onclick = () => {
      bg.setAttribute("aria-expanded", false);
      menu.classList.remove("show");
    }),
);
const secs = $$("main section"),
  links = $$("#menu a");
secs.forEach((s) =>
  new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting)
          links.forEach((a) =>
            a.classList.toggle("on", a.getAttribute("href") === "#" + s.id),
          );
      }),
    { rootMargin: "-45% 0px -50% 0px" },
  ).observe(s),
);
/* details, countdown */
const cd = $("#cd");
const T = C.eventISO ? new Date(C.eventISO) : null;
if (T && !isNaN(T)) {
  $("#dDay").textContent = T.getDate();
  $("#dMonth").textContent = T.toLocaleString("en", { month: "long" });
  $("#dYear").textContent = T.getFullYear();
}
function tick() {
  if (!T || isNaN(T)) {
    cd.innerHTML =
      '<p class="script">The countdown begins once the event date is set</p>';
    return;
  }
  const d = T - Date.now();
  if (d <= 0) {
    cd.innerHTML =
      '<p class="script" style="font-size:2.6rem">The celebration is here. Thank you for being part of it.</p>';
    return;
  }
  const v = [
    ["Days", Math.floor(d / 864e5)],
    ["Hours", Math.floor(d / 36e5) % 24],
    ["Minutes", Math.floor(d / 6e4) % 60],
    ["Seconds", Math.floor(d / 1e3) % 60],
  ];
  if (!cd.querySelector("b"))
    cd.innerHTML = v
      .map((x) => "<div><b></b><small>" + x[0].toUpperCase() + "</small></div>")
      .join("");
  $$("b", cd).forEach((b, i) => {
    const t = String(v[i][1]).padStart(2, "0");
    if (b.textContent !== t) {
      b.textContent = t;
      b.classList.remove("flip");
      void b.offsetWidth;
      b.classList.add("flip");
    }
  });
  setTimeout(tick, 1000);
}
tick();
/* venue */
if (C.googleMapsEmbedUrl)
  $("#map").innerHTML =
    '<iframe loading="lazy" title="Venue map" allowfullscreen src="' +
    C.googleMapsEmbedUrl +
    '"></iframe>';
$("#dir").href =
  C.googleMapsDirectionsUrl ||
  "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(C.venueAddress);
/* QR / share */
// const note = $("#note"),
//   URLok =
//     /^https?:\/\//.test(C.invitationUrl) &&
//     !/localhost|127\.0\.0\.1/.test(C.invitationUrl);
// if (URLok && window.QRCode) {
//   new QRCode($("#qr"), {
//     text: C.invitationUrl,
//     width: 240,
//     height: 240,
//     correctLevel: QRCode.CorrectLevel.H,
//   });
//   note.textContent = C.invitationUrl;
// } else {
//   $("#qr").innerHTML =
//     '<div class="ph" style="width:240px;height:240px;border-radius:0;font-size:1rem">QR placeholder</div>';
//   note.textContent =
//     "Set invitationUrl in the config after deployment, then the final QR code appears here.";
// }
// $("#dl").onclick = () => {
//   const c = $("#qr canvas");
//   if (!URLok || !c) {
//     note.textContent = "Generate the QR code after deployment first.";
//     return;
//   }
//   const a = document.createElement("a");
//   a.href = c.toDataURL("image/png");
//   a.download = "invitation-qr.png";
//   a.click();
// };
// $("#cp").onclick = async () => {
//   if (!URLok) {
//     note.textContent = "Set invitationUrl after deployment.";
//     return;
//   }
//   try {
//     await navigator.clipboard.writeText(C.invitationUrl);
//     note.textContent = "Link copied.";
//   } catch (e) {
//     prompt("Copy this link", C.invitationUrl);
//   }
// };
// $("#sh").onclick = async () => {
//   if (!URLok) {
//     note.textContent = "Set invitationUrl after deployment.";
//     return;
//   }
//   if (navigator.share) {
//     try {
//       await navigator.share({
//         title: "60th Birthday Invitation",
//         url: C.invitationUrl,
//       });
//     } catch (e) {}
//   } else $("#cp").click();
// };

/* RSVP */
const rsm = $("#rsm"),
  rbox = $("#rbox"),
  rsvpBtn = $("#rsvpOpen");
const RK = "rsvpDone";
const isDone = () => {
  try {
    return localStorage.getItem(RK) === "1";
  } catch (e) {
    return false;
  }
};
const showDone = () => {
  rsvpBtn.textContent = "RSVP Received ✓";
};
if (isDone()) showDone();
$("#rsvpTab").href = C.rsvpUrl || "#";

rsvpBtn.onclick = () => {
  if (!C.rsvpEmbedUrl && !C.rsvpUrl) {
    toast("RSVP form coming soon.");
    return;
  }
  if (
    isDone() &&
    !confirm("Nakapag-RSVP ka na. Gusto mo bang mag-submit ulit?")
  )
    return;
  if (!rbox.firstChild) {
    const f = document.createElement("iframe");
    f.title = "RSVP form";
    f.src = C.rsvpEmbedUrl || C.rsvpUrl + "?embedded=true";
    rbox.appendChild(f);
  }
  rsm.classList.add("show");
};

function closeR() {
  rsm.classList.remove("show");
  if (!isDone() && rbox.firstChild) {
    setTimeout(() => {
      if (confirm("Nakapag-submit ka na ba ng RSVP?")) {
        try {
          localStorage.setItem(RK, "1");
        } catch (e) {}
        showDone();
        toast("Salamat! Natanggap na ang iyong RSVP 💚");
      }
    }, 300);
  }
}
$("#rsx").onclick = closeR;
rsm.addEventListener("click", (e) => {
  if (e.target === rsm) closeR();
});
/* music */
const aud = $("#aud"),
  mb = $("#music");
if (!C.backgroundMusic) mb.style.display = "none";
else {
  aud.src = C.backgroundMusic;
  aud.volume = 0.2; // ← 30% volume (0.0 = silent, 1.0 = full)
}
function setM(on) {
  mb.classList.toggle("on", on);
  mb.setAttribute("aria-pressed", on);
}
mb.onclick = () => {
  if (aud.paused) {
    aud
      .play()
      .then(() => setM(true))
      .catch(() => {});
  } else {
    aud.pause();
    setM(false);
  }
};
/* open */
$("#openBtn").onclick = () => {
  $("#gate").classList.add("open");
  burst(innerWidth / 2, innerHeight * 0.65, 60);
  document.body.style.overflow = "";
  if (C.backgroundMusic)
    aud
      .play()
      .then(() => setM(true))
      .catch(() => {});
  scrollTo(0, 0);
};
document.body.style.overflow = "hidden";
/* high-end motion: progress bar, parallax, magnetic buttons, 3D tilt */
const prog = document.createElement("div");
prog.id = "prog";
document.body.appendChild(prog);
const bud = document.createElement("div");
bud.id = "bud";
document.body.appendChild(bud);
$$("#home .corner,#final .corner").forEach((e) => (e.dataset.px = "-.12"));
[
  [".big60", ".06"],
  [".frame", "-.05"],
  ["#home .sun", "-.1"],
].forEach(([s, v]) => {
  const e = $(s);
  if (e) e.dataset.px = v;
});
const px = $$("[data-px]");
let tk = 0;
function frame() {
  tk = 0;
  const h = document.documentElement.scrollHeight - innerHeight;
  const pr = h > 0 ? scrollY / h : 0;
  prog.style.transform = "scaleY(" + pr + ")";
  bud.style.transform = "translate3d(0," + pr * (innerHeight - 14) + "px,0)";
  if (RM) return;
  for (const e of px) {
    const r = e.parentElement.getBoundingClientRect();
    if (r.bottom < -300 || r.top > innerHeight + 300) continue;
    e.style.translate =
      "0 " + (r.top + r.height / 2 - innerHeight / 2) * e.dataset.px + "px";
  }
}
addEventListener(
  "scroll",
  () => {
    if (!tk) tk = requestAnimationFrame(frame);
  },
  { passive: true },
);
frame();
if (!RM && matchMedia("(hover:hover)").matches) {
  $$(".btn").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform =
        "translate(" +
        (e.clientX - r.left - r.width / 2) * 0.25 +
        "px," +
        (e.clientY - r.top - r.height / 2) * 0.35 +
        "px)";
    });
    b.addEventListener("pointerleave", () => (b.style.transform = ""));
  });
  const f = $(".frame");
  if (f) {
    f.parentElement.addEventListener("pointermove", (e) => {
      const r = f.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      f.style.transform =
        "perspective(900px) rotateY(" +
        x * 10 +
        "deg) rotateX(" +
        -y * 10 +
        "deg)";
    });
    f.addEventListener("pointerleave", () => (f.style.transform = ""));
  }
}
/* scroll direction + GSAP scenes: scrubbed, so they reverse when scrolling up */
let SV = 0,
  lastY = scrollY;
addEventListener(
  "scroll",
  () => {
    SV = Math.max(-30, Math.min(30, scrollY - lastY));
    lastY = scrollY;
  },
  { passive: true },
);
if (window.gsap && window.ScrollTrigger && !RM) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.to(".big60", {
    scale: 1.45,
    rotate: -4,
    yPercent: -6,
    ease: "none",
    scrollTrigger: {
      trigger: "#home",
      start: "top top",
      end: "bottom top",
      scrub: 0.7,
    },
  });
  gsap.fromTo(
    ".tl",
    { "--p": 0 },
    {
      "--p": 1,
      ease: "none",
      scrollTrigger: {
        trigger: ".tl",
        start: "top 70%",
        end: "bottom 70%",
        scrub: true,
      },
    },
  );
  $$(".ev .ph").forEach((p) =>
    gsap.fromTo(
      p,
      { rotate: -7, scale: 0.88 },
      {
        rotate: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: p,
          start: "top 95%",
          end: "top 50%",
          scrub: true,
        },
      },
    ),
  );
  gsap.fromTo(
    ".band svg",
    { y: 70, scale: 0.7, rotate: -14 },
    {
      y: 0,
      scale: 1,
      rotate: 0,
      stagger: 0.08,
      ease: "none",
      scrollTrigger: {
        trigger: ".band",
        start: "top bottom",
        end: "bottom 45%",
        scrub: true,
      },
    },
  );
  const tr = $("#track");
  ScrollTrigger.config({ ignoreMobileResize: true });
  $("#reel").classList.add("pin");
  gsap.to(tr, {
    x: () => -Math.max(0, tr.scrollWidth - innerWidth),
    ease: "none",
    scrollTrigger: {
      trigger: "#reel",
      pin: true,
      start: "top top",
      end: () => "+=" + Math.max(1, tr.scrollWidth - innerWidth),
      scrub: 0.6,
      invalidateOnRefresh: true,
      onUpdate: (s) => {
        $("#rc").textContent =
          "Memory " +
          (1 + Math.min(N - 1, Math.floor(s.progress * N))) +
          " of " +
          N;
      },
    },
  });
  const dd = $("#details"),
    dv = '<svg viewBox="0 0 300 300"><use href="#spray"/></svg>';
  dd.insertAdjacentHTML(
    "beforeend",
    '<div class="doors" aria-hidden="true"><div class="door l">' +
      dv +
      '</div><div class="door r">' +
      dv +
      "</div></div>",
  );
  [
    [".door.l", -101],
    [".door.r", 101],
  ].forEach(([s, x]) =>
    gsap.to(s, {
      xPercent: x,
      ease: "none",
      scrollTrigger: {
        trigger: dd,
        start: "top 75%",
        end: "top 20%",
        scrub: true,
      },
    }),
  );
  gsap.fromTo(
    "#gard",
    { "--s": 0.3 },
    {
      "--s": 0.75,
      ease: "none",
      scrollTrigger: {
        trigger: "#gard",
        start: "top 90%",
        end: "top 35%",
        scrub: true,
      },
    },
  );
  gsap.fromTo(
    ".fin60",
    { scale: 0.4, opacity: 0, rotate: -8 },
    {
      scale: 1,
      opacity: 1,
      rotate: 0,
      ease: "none",
      scrollTrigger: {
        trigger: "#final",
        start: "top 70%",
        end: "center 60%",
        scrub: true,
      },
    },
  );
  addEventListener("load", () => ScrollTrigger.refresh());
}
/* interactions */
const bc = $("#burst"),
  bx = bc.getContext("2d");
let B = [],
  bon = 0;
function burst(x, y, n = 50, gold) {
  if (RM) return;
  bc.width = innerWidth;
  bc.height = innerHeight;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28,
      s = 3 + Math.random() * 7;
    B.push({
      x,
      y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - 3,
      r: 0,
      vr: (Math.random() - 0.5) * 0.3,
      w: 6 + Math.random() * 8,
      e: i % 2,
      l: 1,
      c:
        gold && i % 3
          ? ["#d9b66b", "#f3deaa", "#b9955a"][i % 3]
          : ["#e8c4c0", "#cbbfdc", "#f6e3a0", "#fff"][i % 4],
    });
  }
  if (!bon) {
    bon = 1;
    (function f() {
      bx.clearRect(0, 0, bc.width, bc.height);
      B = B.filter((p) => p.l > 0);
      for (const p of B) {
        p.vy += 0.18;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        p.l -= 0.009;
        bx.save();
        bx.globalAlpha = Math.max(p.l, 0);
        bx.translate(p.x, p.y);
        bx.rotate(p.r);
        bx.fillStyle = p.c;
        if (p.e) {
          bx.beginPath();
          bx.ellipse(0, 0, p.w / 1.3, p.w / 3, 0, 0, 6.3);
          bx.fill();
        } else bx.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2);
        bx.restore();
      }
      if (B.length) requestAnimationFrame(f);
      else {
        bon = 0;
        bx.clearRect(0, 0, bc.width, bc.height);
      }
    })();
  }
}
const tt = $("#toast");
let tto;
function toast(m) {
  tt.textContent = m;
  if (window.gsap)
    gsap.fromTo(
      tt,
      { y: 16, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.5, overwrite: true },
    );
  else {
    tt.style.opacity = 1;
    tt.style.visibility = "visible";
  }
  clearTimeout(tto);
  tto = setTimeout(
    () =>
      window.gsap
        ? gsap.to(tt, { autoAlpha: 0, y: 10, duration: 0.5 })
        : (tt.style.opacity = 0),
    3400,
  );
}
const WISH = [
  "May every day bloom with happiness.",
  "May your next chapter be filled with love.",
  "Here’s to 60 wonderful years and many more.",
  "May life continue to surprise you beautifully.",
  "A lifetime of love and laughter.",
  "Made brighter by family and friends.",
];
const PAL = [
  ["#e8c4c0", "#b9737a"],
  ["#cbbfdc", "#8d7aa8"],
  ["#f6e3a0", "#b9955a"],
  ["#f3d3c0", "#c78a6a"],
  ["#e8c4c0", "#b9737a"],
  ["#cbbfdc", "#8d7aa8"],
];
WISH.forEach((m, i) => {
  const c = PAL[i];
  let p = "";
  for (let k = 0; k < 6; k++)
    p +=
      '<ellipse cx="50" cy="27" rx="12" ry="23" transform="rotate(' +
      k * 60 +
      ' 50 50)" fill="' +
      c[0] +
      '" stroke="' +
      c[1] +
      '" stroke-width="1.2"/>';
  const b = document.createElement("button");
  b.className = "fl";
  b.setAttribute("aria-label", "Bloom a flower for a birthday wish");
  b.innerHTML =
    '<svg viewBox="0 0 100 130" aria-hidden="true"><path d="M50 60V130" stroke="#2f4a38" stroke-width="2.5" fill="none"/><g class="pets">' +
    p +
    '</g><circle cx="50" cy="50" r="8" fill="#b9955a"/></svg>';
  b.onclick = () => {
    b.classList.add("open");
    const r = b.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height * 0.35, 26);
    toast(m);
  };
  $("#gard").appendChild(b);
});
const b60 = $(".big60");
b60.tabIndex = 0;
b60.setAttribute("role", "button");
const pop = () => {
  const r = b60.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 40, true);
  toast("Sixty years of beautiful memories.");
};
b60.onclick = pop;
b60.onkeydown = (e) => {
  if (e.key === "Enter") pop();
};
C.giftMessage =
  C.giftMessage ||
  "Happy 60th! May this new chapter bloom with joy, love and laughter."; /* edit the gift message here */
$("#giftTxt").textContent = C.giftMessage;
$("#env").onclick = function () {
  const o = this.classList.toggle("open");
  if (o) {
    const r = this.getBoundingClientRect();
    setTimeout(() => burst(r.left + r.width / 2, r.top + 30, 50, true), 600);
  }
};
const cel = $("#cel");
$("#celMsg").textContent = "Happy 60th Birthday, " + C.celebrantName + "!";
$("#celBtn").onclick = () => {
  cel.classList.add("show");
  setTimeout(() => {
    burst(innerWidth / 2, innerHeight * 0.45, 90, true);
    burst(innerWidth * 0.2, innerHeight * 0.8, 40);
    burst(innerWidth * 0.8, innerHeight * 0.8, 40);
  }, 350);
};
$("#celX").onclick = () => cel.classList.remove("show");
$("#gate").addEventListener("transitionend", () => {}, { once: true });
/* petals: one canvas, ~28 particles */
if (!RM) {
  const cv = $("#petals"),
    x = cv.getContext("2d");
  let W, H;
  const rs = () => {
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;
  };
  rs();
  addEventListener("resize", rs);
  const cols = ["#e8c4c0", "#f3d9d4", "#cbbfdc", "#f6e3a0", "#fff"];
  const P = Array.from({ length: innerWidth < 700 ? 16 : 28 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    s: 6 + Math.random() * 9,
    v: 0.4 + Math.random() * 0.8,
    w: Math.random() * 6,
    a: Math.random() * 6,
    r: 0.01 + Math.random() * 0.03,
    c: cols[(Math.random() * 5) | 0],
  }));
  (function f() {
    x.clearRect(0, 0, W, H);
    SV *= 0.93;
    for (const p of P) {
      p.y += p.v + SV * p.s * 0.12;
      p.a += p.r + SV * 0.004;
      p.w += 0.015;
      p.x += Math.sin(p.w) * 0.8 + 0.2;
      if (p.y > H + 20) {
        p.y = -20;
        p.x = Math.random() * W;
      } else if (p.y < -30) {
        p.y = H + 20;
        p.x = Math.random() * W;
      }
      x.save();
      x.translate(p.x, p.y);
      x.rotate(p.a);
      x.fillStyle = p.c;
      x.globalAlpha = 0.75;
      x.beginPath();
      x.ellipse(0, 0, p.s, p.s * 0.5, 0, 0, 6.3);
      x.fill();
      x.restore();
    }
    requestAnimationFrame(f);
  })();
}
