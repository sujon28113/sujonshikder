const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s));
const root = document.documentElement,
  reduce = () =>
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
    root.classList.contains("reduced");
const two = (n) => String(n).padStart(2, "0");
const localTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Dhaka",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});
function tick() {
  $("#clock").textContent = localTime.format(new Date());
  $("#year").textContent = new Date().getFullYear();
}
tick();
setInterval(tick, 1000);
const arrow = $(".snapshots svg:last-child").outerHTML;
const projects = [
  [
    "Grameenphone Ltd. Financial & Market Analysis",
    "Academic",
    "How do financing decisions and dividend yield fit into Grameenphone’s position in the telecom market?",
    "Financial analysis of a listed company on the Dhaka Stock Exchange.",
    "DSE market data · Capital structure · Dividend yield",
    "Compare the mix of debt and equity, relate dividends to share price, then review telecom market share alongside the financial picture.",
  ],
  [
    "Tax Compliance & ERP Controls Framework",
    "Academic",
    "A public, educational walkthrough of tax deductions and the documents behind them.",
    "Generalized controls for IT and export accounting. No employer records are included.",
    "TDS · VDS · ERP controls · Bangladesh tax and VAT legislation",
    "Trace a transaction from supporting evidence to tax and VAT checks. Identify what needs verification before posting and what to retain for review.",
  ],
  [
    "Interactive Portfolio & Analytics Builds",
    "Personal",
    "Responsive dashboards, study tools and the website you’re exploring.",
    "Design and development of personal web and productivity tools.",
    "HTML · Tailwind CSS · JavaScript · Analytics",
    "Group related information, build filters around common questions and test layouts with touch and keyboard input. The PDF Suite is another tool available on this domain.",
    ["https://sujon.website/", "https://sujon.website/pdf/"],
  ],
  [
    "SujonHost / HomeDroid",
    "Technical",
    "A personal hosting platform and home server built on repurposed Android hardware.",
    "Multi-user subdomain dashboard, private media and service hosting.",
    "Linux · Caddy · Cloudflare Tunnels · Tailscale · Jellyfin",
    "Route subdomains through a reverse proxy, manage access to private services and organize media on a low-resource home server.",
  ],
];
const skills = [
  [
    "Accounting & Audit",
    "Financial reporting",
    "Financial and cost accounting, capital structure, dividend yield and analytical reporting.",
  ],
  [
    "Accounting & Audit",
    "Audit documentation",
    "Review supporting evidence, document procedures and work through structured cases.",
  ],
  [
    "Tax & Compliance",
    "Corporate tax & VAT",
    "Bangladesh Income Tax Act 2023 and VAT & SD Act 2012. Verification of TDS and VDS documentation.",
  ],
  [
    "Analytics & Code",
    "Microsoft Excel",
    "PivotTables, XLOOKUP, SUMIFS, COUNTIFS, INDEX/MATCH and FILTER for schedules and analysis.",
  ],
  [
    "Analytics & Code",
    "Business analytics",
    "Power BI and basic Python with NumPy, Pandas and Seaborn for data analysis and visualization.",
  ],
  [
    "ERP & Web",
    "Accounting software",
    "Odoo ERP under departmental supervision, Tally ERP and Xero.",
  ],
  [
    "ERP & Web",
    "Web & infrastructure",
    "Responsive HTML, Tailwind CSS, JavaScript, Linux, Caddy, Cloudflare Tunnels, Tailscale and Jellyfin.",
  ],
  [
    "ERP & Web",
    "Productivity",
    "Google Workspace, AI productivity tools and automation workflows.",
  ],
  [
    "People & planning",
    "Working with teams",
    "Leadership, communication, analytical thinking and time management across study, editorial work and events.",
  ],
];
const honors = [
  [
    "University of Dhaka Accounting Forum",
    "Vice President, Promotion & Content Development Wing",
    "I lead promotion and coordinate content and communications for the forum’s student audience.",
  ],
  [
    "2025–26",
    "Managing Editor, Accounting Bulletin",
    "I bring contributions together, edit copy and coordinate publication of academic updates.",
  ],
  [
    "September 2026",
    "Finalist, Powerpreneur 3.0",
    "I led my team’s startup analysis for the Dhaka University Entrepreneurship Development Club (DUEDC) competition.",
  ],
  [
    "July 2025 · Co-organizer",
    "Inter-University IFRS Poster Presentation",
    "Presented by ICAB, with students from 13+ participating universities.",
  ],
  [
    "January 2025 · Co-organizer",
    "UDAF Says Hi: UDAF Cafe",
    "I helped organize this Accounting Forum event at TSC Auditorium, University of Dhaka.",
  ],
];
const career = [
  [
    [
      "From October 2026 · Dhaka",
      "Brain Station 23 PLC",
      "Accounts & Finance Intern",
      "I prepare and update Excel schedules and check supporting documents for fixed assets, TDS, VDS, export cash incentives and employee funds. I use Odoo ERP under departmental supervision.",
    ],
    [
      "May 2026",
      "Hasan Mohin, Chartered Accountants",
      "Audit Trainee",
      "I completed Hands-On Training on Audit Procedures, reviewing documentation and applying core audit procedures to structured cases.",
    ],
  ],
  [
    [
      "Expected graduation 2026",
      "University of Dhaka",
      "BBA in Accounting",
      "Accounting & Information Systems, 28th Batch, final semester. CGPA 3.63 / 4.00. My studies cover financial and cost accounting, management auditing and analytical reporting.",
    ],
    [
      "Expected completion 2027",
      "Institute of Chartered Accountants of Bangladesh (ICAB)",
      "Chartered Accountancy",
      "Certificate Level completed. As a Professional Level candidate, I’m studying corporate taxation, advanced auditing standards and financial compliance.",
    ],
  ],
];
function art(n) {
  const shapes = [
    '<path d="M65 250H407M65 200H407M65 150H407M65 100H407M65 50H407" opacity=".2" stroke-dasharray="6 5"/>' +
      [53, 96, 78, 147, 192]
        .map(
          (h, i) =>
            '<g transform="translate(' +
            (78 + i * 65) +
            " " +
            (250 - h) +
            ')"><rect width="42" height="' +
            h +
            '" fill="#fffdf7"/><path fill="#eab308" d="M0 0l14-9h42L42 0Z"/><path fill="#111827" d="M42 0l14-9v' +
            h +
            'l-14 9Z"/></g>',
        )
        .join("") +
      '<path stroke-width="4" d="M56 157l89-69 75 23L322 29m-32 0h32v32"/>',
    '<path d="M154 44h176v224H154z" fill="#eab308"/><path d="M130 28h180v221H130z" fill="#fffdf7"/><path d="M160 74h112m-112 30h112m-112 30h72m-72 30h50"/><circle cx="296" cy="203" r="57" fill="#facc15"/><path d="M267 201l20 21 39-42" stroke-width="7"/>',
    '<rect x="56" y="36" width="348" height="226" rx="16" fill="#fffdf7"/><path d="M56 80h348M80 58h8m10 0h8m10 0h8M90 120h90m-90 35h66m-66 35h90"/><circle cx="296" cy="168" r="65" fill="#eab308"/><path d="M296 103v65l60 25" fill="#fffdf7"/>',
    [0, 1, 2]
      .map(
        (i) =>
          '<g transform="translate(80 ' +
          (22 + 84 * i) +
          ')"><path d="M0 24L44 0H300l-44 24Z" fill="#eab308"/><path d="M256 24L300 0v54l-44 24Z" fill="#111827"/><rect y="24" width="256" height="54" fill="#fffdf7"/><circle cx="28" cy="51" r="8" fill="#eab308"/><path d="M150 50h80"/></g>',
      )
      .join(""),
  ];
  return (
    '<svg class="art" viewBox="0 0 460 300" fill="none" stroke="#111827" stroke-linejoin="round" stroke-width="2" aria-hidden="true">' +
    shapes[n] +
    "</svg>"
  );
}
const sheet = $("#sheet"),
  palette = $("#palette"),
  detail = $("#detail");
function showProject(i) {
  const [title, kind, intro, scope, tools, approach, links = []] = projects[i];
  detail.innerHTML =
    "<small>" +
    kind +
    " project / " +
    two(i + 1) +
    '</small><h2 id="sheetTitle">' +
    title +
    "</h2>" +
    art(i) +
    ["Overview", "Role & scope", "Tools & methods", "Approach"]
      .map(
        (h, j) =>
          "<h3>" + h + "</h3><p>" + [intro, scope, tools, approach][j] + "</p>",
      )
      .join("") +
    links
      .map(
        (url, j) =>
          '<a href="' +
          url +
          '" target="_blank" rel="noopener noreferrer">' +
          (j ? "PDF Suite" : "sujon.website") +
          arrow +
          "</a>",
      )
      .join("");
  sheet.showModal();
  sheet.scrollTop = 0;
}
const track = $(".track"),
  dots = $(".dots"),
  view = $(".viewport");
let index = 0,
  drag = null,
  prevent = false;
projects.forEach(([title, kind, description], i) => {
  const slide = document.createElement("button");
  slide.className = "slide";
  slide.innerHTML =
    "<span><small>" +
    kind +
    " project / " +
    two(i + 1) +
    "</small><strong>" +
    title +
    "</strong>" +
    description +
    '<span class="btn dark more">View project ' +
    arrow +
    "</span></span>" +
    art(i);
  slide.onclick = () => {
    if (!prevent) showProject(i);
  };
  track.append(slide);
  const dot = document.createElement("button");
  dot.ariaLabel = "Show project " + (i + 1);
  dot.onclick = () => go(i);
  dots.append(dot);
});
dots.append(document.createElement("i"));
function go(i) {
  index = (i + projects.length) % projects.length;
  track.style.transform = "translate3d(-" + index * 100 + "%,0,0)";
  $("#count").textContent = two(index + 1) + " / " + two(projects.length);
  $(".dots i").style.transform = "translateX(" + index * 48 + "px)";
  all(".slide").forEach((e, j) => {
    e.inert = j !== index;
    dots.children[j].setAttribute("aria-pressed", j === index);
  });
}
go(0);
$(".previous").onclick = () => go(index - 1);
$(".next").onclick = () => go(index + 1);
$("#projects").onkeydown = (e) => {
  if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    if (e.target.closest(".slide")) view.focus();
    go(index + (e.key === "ArrowLeft" ? -1 : 1));
  }
};
track.onpointerdown = (e) => {
  if (e.button || !e.isPrimary) return;
  drag = e.clientX;
  prevent = false;
};
track.onpointermove = (e) => {
  if (drag === null) return;
  let dx = e.clientX - drag;
  if (Math.abs(dx) < 6 && !prevent) return;
  prevent = true;
  track.setPointerCapture(e.pointerId);
  track.style.transition = "none";
  if ((!index && dx > 0) || (index === 3 && dx < 0)) dx *= 0.18;
  track.style.transform =
    "translate3d(calc(-" + index * 100 + "% + " + dx + "px),0,0)";
};
track.onpointercancel = track.onpointerup = (e) => {
  if (drag === null) return;
  const dx = e.clientX - drag;
  drag = null;
  track.style.transition = "";
  go(
    e.type === "pointerup" && Math.abs(dx) > 40
      ? Math.max(0, Math.min(3, index - Math.sign(dx)))
      : index,
  );
  setTimeout(() => (prevent = false), 0);
};
function mark(row, el) {
  const i =
    row.querySelector("i") || row.appendChild(document.createElement("i"));
  for (const b of row.querySelectorAll("button,a"))
    b.setAttribute(
      b.tagName === "A" ? "aria-current" : "aria-pressed",
      b === el ? "true" : "false",
    );
  i.style.transform =
    "translate3d(" +
    el.offsetLeft +
    "px," +
    el.offsetTop +
    "px,0) scale(" +
    el.offsetWidth / 100 +
    "," +
    el.offsetHeight / 40 +
    ")";
}
function tabs(selector, labels, render) {
  const row = $(selector);
  if (labels)
    row.innerHTML = labels.map((v) => "<button>" + v + "</button>").join("");
  row.querySelectorAll("button").forEach(
    (b, j) =>
      (b.onclick = () => {
        mark(row, b);
        render(j, b.textContent);
      }),
  );
  row.firstElementChild.click();
}
function boxes(list, target) {
  $(target).innerHTML = list
    .map(
      ([label, title, desc]) =>
        '<article class="box"><small>' +
        label +
        "</small><h3>" +
        title +
        "</h3><p>" +
        desc +
        "</p></article>",
    )
    .join("");
  animateBoxes(target);
}
function animateBoxes(target) {
  if (!reduce())
    $(target)
      .querySelectorAll(".box")
      .forEach((el, i) =>
        el.animate(
          [
            { opacity: 0.3, transform: "translateY(14px)" },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: 390,
            delay: 35 * i,
            easing: "cubic-bezier(.22,1,.36,1)",
            fill: "backwards",
          },
        ),
      );
}
tabs(
  "#skillTabs",
  [
    "All",
    "Accounting & Audit",
    "Tax & Compliance",
    "Analytics & Code",
    "ERP & Web",
  ],
  (i, label) =>
    boxes(
      skills.filter((s) => !i || s[0] === label),
      "#tools",
    ),
);
boxes(honors, "#honors");
tabs(
  "#projectTabs",
  ["All", "Academic", "Personal", "Technical"],
  (i, label) => {
    $("#cards").innerHTML = "";
    projects.forEach(([title, kind], j) => {
      if (i && label !== kind) return;
      const b = document.createElement("button");
      b.className = "box";
      b.innerHTML =
        "<small>" +
        two(j + 1) +
        " / " +
        kind +
        "</small><strong>" +
        title +
        "</strong>" +
        arrow;
      b.onclick = () => showProject(j);
      $("#cards").append(b);
    });
    animateBoxes("#cards");
  },
);
tabs("#career", null, (i) => {
  $(".timeline").innerHTML = career[i]
    .map(
      ([year, place, role, desc], j) =>
        '<article class="box"><button aria-expanded="false" aria-controls="role' +
        j +
        '"><span><small>' +
        year +
        "</small><br><strong>" +
        place +
        "</strong><br>" +
        role +
        '</span><svg aria-hidden="true" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 12h18M12 3v18"/></svg></button><p hidden id="role' +
        j +
        '">' +
        desc +
        "</p></article>",
    )
    .join("");
  all(".timeline button").forEach(
    (b) =>
      (b.onclick = () => {
        const p = b.nextElementSibling;
        p.hidden = !p.hidden;
        b.setAttribute("aria-expanded", !p.hidden);
        p.classList.toggle("reveal", !p.hidden);
      }),
  );
  animateBoxes(".timeline");
});
const links = all("#nav a");
function active() {
  let a =
    links
      .filter(
        (l) =>
          $(l.hash).getBoundingClientRect().top <=
          Math.max(155, innerHeight * 0.26),
      )
      .pop() || links[0];
  if (scrollY + innerHeight >= document.body.scrollHeight - 2) a = links.at(-1);
  if (a.ariaCurrent !== "true") mark($("#nav"), a);
}
function resize() {
  all(".tabs").forEach((t) =>
    mark(
      t,
      t.querySelector("[aria-pressed=true],[aria-current=true]") ||
        t.firstElementChild,
    ),
  );
  active();
}
addEventListener("scroll", active, { passive: true });
addEventListener("resize", resize);
document.fonts.ready.then(resize);
resize();
function education() {
  $("#education").click();
  $("#experience").scrollIntoView();
}
all('a[href="#education"]').forEach(
  (a) =>
    (a.onclick = (e) => {
      e.preventDefault();
      education();
    }),
);
if (location.hash === "#education") education();
$("#menu").onclick = () => {
  detail.innerHTML =
    '<h2 id="sheetTitle">Menu</h2>' +
    links
      .map((l) => '<a href="' + l.hash + '">' + l.textContent + arrow + "</a>")
      .join("");
  all("#detail a").forEach((l) => (l.onclick = () => sheet.close()));
  sheet.showModal();
  sheet.scrollTop = 0;
};
function dismiss(d) {
  if (reduce()) return d.close();
  d.animate(
    [
      { transform: "none", opacity: 1 },
      {
        transform: d === sheet ? "translateX(100%)" : "translateY(15px)",
        opacity: 0,
      },
    ],
    { duration: 235, easing: "ease-in" },
  ).finished.then(() => d.close());
}
all("dialog").forEach((d) => {
  d.querySelector(".close").onclick = () => dismiss(d);
  d.oncancel = (e) => {
    e.preventDefault();
    dismiss(d);
  };
  d.onclick = (e) => {
    if (e.target === d && !d.matches(":hover")) dismiss(d);
  };
});
let timer;
function toast(msg) {
  clearTimeout(timer);
  $("#toast").textContent = msg;
  timer = setTimeout(() => ($("#toast").textContent = ""), 2300);
}
async function copy() {
  const email = $(".email").textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    toast("Copied!");
  } catch {
    const r = document.createRange();
    r.selectNodeContents($(".email"));
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    toast(
      document.execCommand("copy")
        ? "Copied!"
        : "Select the email and copy it manually",
    );
  }
}
$("#copy").onclick = copy;
const commands = [
  ...links.map((l) => ["Go to " + l.textContent, () => l.click()]),
  ["Go to Education", education],
  ...projects.map(([name], i) => ["Open " + name, () => showProject(i)]),
  ...all("#projectTabs button").map((b) => [
    "Filter projects · " + b.textContent,
    () => {
      b.click();
      $("#projectTabs").scrollIntoView();
    },
  ]),
  ["Download CV", () => $("[download]").click()],
  ["Copy email", copy],
  ["Open LinkedIn", () => $("#linkedin").click()],
  ["Open PDF Suite", () => $("#contact a:last-child").click()],
  [
    "Toggle reduced motion",
    () => {
      root.classList.toggle("reduced");
      toast(reduce() ? "Reduced motion on" : "Motion restored");
    },
  ],
];
let pos, options;
const query = $("#query");
function select(i) {
  pos = (i + options.length) % options.length;
  all("#results button").forEach((b, j) => {
    b.classList.toggle("chosen", pos === j);
    if (pos === j) b.scrollIntoView({ block: "nearest" });
  });
}
query.oninput = () => {
  options = commands.filter(([name]) =>
    name.toLowerCase().includes(query.value.toLowerCase().trim()),
  );
  $("#results").innerHTML = options.length ? "" : "<p>No matching commands</p>";
  options.forEach(([name, run]) => {
    const b = document.createElement("button");
    b.textContent = name;
    b.onclick = () => {
      palette.close();
      run();
    };
    $("#results").append(b);
  });
  select(0);
};
query.onkeydown = (e) => {
  if (!options.length) return;
  if (e.key === "Enter") { e.preventDefault(); $("#results .chosen").click(); }
  if (["ArrowUp", "ArrowDown"].includes(e.key)) {
    e.preventDefault();
    select(pos + (e.key === "ArrowUp" ? -1 : 1));
  }
};
$("#search").onclick = () => {
  sheet.close();
  palette.showModal();
  query.value = "";
  query.oninput();
  query.focus();
};
addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    palette.open ? palette.close() : $("#search").click();
  }
  if (e.key === "Tab" && $("dialog[open]")) {
    const focusable = all("dialog[open] :is(button,a,input)"),
      first = focusable[0],
      last = focusable.at(-1);
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.style.setProperty(
          "--delay",
          (Array.from(target.parentElement.children).indexOf(target) % 3) *
            0.055 +
            "s",
        );
        target.classList.add("reveal");
        observer.unobserve(target);
      }),
    { threshold: 0.04 },
  );
  all("main h2,.grid .box,.timeline article,.viewport,#contact").forEach((e) =>
    observer.observe(e),
  );
}
// A direct link to the internship must restore the correct tab.
document.addEventListener("click", (e) => {
  if (e.target.closest('a[href="#experience"]')) $("#career button").click();
});
