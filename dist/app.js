const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s));
const root = document.documentElement,
  osMotion = matchMedia("(prefers-reduced-motion: reduce)"),
  reduce = () =>
    osMotion.matches ||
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
  all("time").forEach((t) => (t.textContent = localTime.format(new Date())));
  $("#year").textContent = new Date().getFullYear();
}
tick();
setInterval(tick, 1000);
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M5 19L19 5M5 5H19V19"/></svg>';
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
            '" fill="#fffefa"/><path fill="#edda86" d="M0 0l14-9h42L42 0Z"/><path fill="#303645" d="M42 0l14-9v' +
            h +
            'l-14 9Z"/></g>',
        )
        .join("") +
      '<path stroke-width="4" d="M56 157l89-69 75 23L322 29m-32 0h32v32"/>',
    '<path d="M154 44h176v224H154z" fill="#edda86"/><path d="M130 28h180v221H130z" fill="#fffefa"/><path d="M160 74h112m-112 30h112m-112 30h72m-72 30h50"/><circle cx="296" cy="203" r="57" fill="#edda86"/><path d="M267 201l20 21 39-42" stroke-width="7"/>',
    '<rect x="56" y="36" width="348" height="226" rx="16" fill="#fffefa"/><path d="M56 80h348M80 58h8m10 0h8m10 0h8M90 120h90m-90 35h66m-66 35h90"/><circle cx="296" cy="168" r="65" fill="#edda86"/><path d="M296 103v65l60 25" fill="#fffefa"/>',
    [0, 1, 2]
      .map(
        (i) =>
          '<g transform="translate(80 ' +
          (22 + 84 * i) +
          ')"><path d="M0 24L44 0H300l-44 24Z" fill="#edda86"/><path d="M256 24L300 0v54l-44 24Z" fill="#303645"/><rect y="24" width="256" height="54" fill="#fffefa"/><circle cx="28" cy="51" r="8" fill="#edda86"/><path d="M150 50h80"/></g>',
      )
      .join(""),
  ];
  return (
    '<svg class="art" viewBox="0 0 460 300" fill="none" stroke="#303645" stroke-linejoin="round" stroke-width="2" aria-hidden="true">' +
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

const icons = {
  "chart-no-axes-combined":
    '<svg aria-hidden="true" \n  class="lucide lucide-chart-no-axes-combined"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 16v5" />\n  <path d="M16 14.639V21" />\n  <path d="M20 10.656V21" />\n  <path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" />\n  <path d="M4 18.463V21" />\n  <path d="M8 14.656V21" />\n</svg>',
  "shield-check":
    '<svg aria-hidden="true" \n  class="lucide lucide-shield-check"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />\n  <path d="m9 12 2 2 4-4" />\n</svg>',
  server:
    '<svg aria-hidden="true" \n  class="lucide lucide-server"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />\n  <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />\n  <line x1="6" x2="6.01" y1="6" y2="6" />\n  <line x1="6" x2="6.01" y1="18" y2="18" />\n</svg>',
  "panels-top-left":
    '<svg aria-hidden="true" \n  class="lucide lucide-panels-top-left"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <rect width="18" height="18" x="3" y="3" rx="2" />\n  <path d="M3 9h18" />\n  <path d="M9 21V9" />\n</svg>',
  phone:
    '<svg aria-hidden="true" \n  class="lucide lucide-phone"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />\n</svg>',
  mail: '<svg aria-hidden="true" \n  class="lucide lucide-mail"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />\n  <rect x="2" y="4" width="20" height="16" rx="2" />\n</svg>',
  landmark:
    '<svg aria-hidden="true" \n  class="lucide lucide-landmark"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M10 18v-7" />\n  <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />\n  <path d="M14 18v-7" />\n  <path d="M18 18v-7" />\n  <path d="M3 22h18" />\n  <path d="M6 18v-7" />\n</svg>',
  "book-open":
    '<svg aria-hidden="true" \n  class="lucide lucide-book-open"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 5v16" />\n  <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />\n</svg>',
  "graduation-cap":
    '<svg aria-hidden="true" \n  class="lucide lucide-graduation-cap"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />\n  <path d="M22 10v6" />\n  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />\n</svg>',
  calculator:
    '<svg aria-hidden="true" \n  class="lucide lucide-calculator"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <rect width="16" height="20" x="4" y="2" rx="2" />\n  <line x1="8" x2="16" y1="6" y2="6" />\n  <line x1="16" x2="16" y1="14" y2="18" />\n  <path d="M16 10h.01" />\n  <path d="M12 10h.01" />\n  <path d="M8 10h.01" />\n  <path d="M12 14h.01" />\n  <path d="M8 14h.01" />\n  <path d="M12 18h.01" />\n  <path d="M8 18h.01" />\n</svg>',
  receipt:
    '<svg aria-hidden="true" \n  class="lucide lucide-receipt"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 17V7" />\n  <path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />\n  <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />\n</svg>',
  "arrow-up-right":
    '<svg aria-hidden="true" \n  class="lucide lucide-arrow-up-right"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M7 7h10v10" />\n  <path d="M7 17 17 7" />\n</svg>',
  "map-pin":
    '<svg aria-hidden="true" \n  class="lucide lucide-map-pin"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />\n  <circle cx="12" cy="10" r="3" />\n</svg>',
  "briefcase-business":
    '<svg aria-hidden="true" \n  class="lucide lucide-briefcase-business"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 12h.01" />\n  <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />\n  <path d="M22 13a18.15 18.15 0 0 1-20 0" />\n  <rect width="20" height="14" x="2" y="6" rx="2" />\n</svg>',
  "message-circle":
    '<svg aria-hidden="true" \n  class="lucide lucide-message-circle"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />\n</svg>',
  download:
    '<svg aria-hidden="true" \n  class="lucide lucide-download"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 15V3" />\n  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />\n  <path d="m7 10 5 5 5-5" />\n</svg>',
  "file-text":
    '<svg aria-hidden="true" \n  class="lucide lucide-file-text"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />\n  <path d="M14 2v5a1 1 0 0 0 1 1h5" />\n  <path d="M10 9H8" />\n  <path d="M16 13H8" />\n  <path d="M16 17H8" />\n</svg>',
  menu: '<svg aria-hidden="true" \n  class="lucide lucide-menu"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M4 5h16" />\n  <path d="M4 12h16" />\n  <path d="M4 19h16" />\n</svg>',
  x: '<svg aria-hidden="true" \n  class="lucide lucide-x"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M18 6 6 18" />\n  <path d="m6 6 12 12" />\n</svg>',
  clock:
    '<svg aria-hidden="true" \n  class="lucide lucide-clock"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <circle cx="12" cy="12" r="10" />\n  <path d="M12 6v6l4 2" />\n</svg>',
  "arrow-right":
    '<svg aria-hidden="true" \n  class="lucide lucide-arrow-right"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M5 12h14" />\n  <path d="m12 5 7 7-7 7" />\n</svg>',
  copy: '<svg aria-hidden="true" \n  class="lucide lucide-copy"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />\n  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />\n</svg>',
  search:
    '<svg aria-hidden="true" \n  class="lucide lucide-search"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m21 21-4.34-4.34" />\n  <circle cx="11" cy="11" r="8" />\n</svg>',
  "code-xml":
    '<svg aria-hidden="true" \n  class="lucide lucide-code-xml"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m18 16 4-4-4-4" />\n  <path d="m6 8-4 4 4 4" />\n  <path d="m14.5 4-5 16" />\n</svg>',
};
const ribbon = [
  "University of Dhaka",
  "ICAB",
  "Brain Station 23 PLC",
  "Hasan Mohin CA",
  "UDAF",
  "Accounting Bulletin",
  "Income Tax Act 2023",
  "VAT & SD Act 2012",
  "Odoo ERP",
  "Power BI",
  "Excel",
  "Python",
];
const group = ribbon
  .map(
    (name, i) =>
      "<span>" +
      icons[
        [
          "graduation-cap",
          "landmark",
          "briefcase-business",
          "shield-check",
          "book-open",
          "file-text",
          "receipt",
          "calculator",
          "server",
          "chart-no-axes-combined",
          "panels-top-left",
          "code-xml",
        ][i]
      ] +
      name +
      "</span>",
  )
  .join("");
$("#ribbon").innerHTML =
  "<div>" + group + '</div><div aria-hidden="true">' + group + "</div>";
let statusIndex = 0;
const statuses = all("figcaption div");
setInterval(() => {
  if (reduce() || document.hidden || $("figcaption").matches(":hover")) return;
  statuses[statusIndex].hidden = true;
  statusIndex = (statusIndex + 1) % statuses.length;
  statuses[statusIndex].hidden = false;
}, 3500);
function syncMotionControl() {
  const pause = $("#pause");
  pause.classList.toggle("paused", reduce());
  pause.disabled = osMotion.matches;
  pause.setAttribute("aria-label", osMotion.matches
    ? "Automatic motion disabled by system preference"
    : reduce() ? "Resume automatic motion" : "Pause automatic motion");
}
function toggleMotion() {
  if (osMotion.matches) return;
  root.classList.toggle("reduced");
  syncMotionControl();
  update();
}
$("#pause").onclick = toggleMotion;
syncMotionControl();
const specs = [
  [
    "Grameenphone Ltd.",
    "chart-no-axes-combined",
    ["DSE", "Capital Structure", "Dividend Yield", "Financial Analysis"],
    ["Financial Ratios", "Market Share"],
  ],
  [
    "Tax Compliance & ERP Controls",
    "shield-check",
    ["TDS & VDS", "Odoo ERP", "Income Tax Act 2023", "VAT & SD Act 2012"],
    ["ERP Checkpoints", "Tax Records"],
  ],
  [
    "Interactive Portfolio & Web",
    "panels-top-left",
    ["HTML / Tailwind", "JavaScript", "Data Dashboards"],
    ["Responsive UI", "Analytics"],
  ],
  [
    "SujonHost / HomeDroid",
    "server",
    ["Caddy", "Cloudflare Tunnel", "Tailscale", "Jellyfin"],
    ["Self-Hosted", "Private Services"],
  ],
];
const tags = (items) =>
  '<span class="tags">' +
  items.map((v, i) => '<span style="--i:' + i + '">' + v + "</span>").join("") +
  "</span>";
const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("seen");
      observer.unobserve(target);

    }
  },
  { threshold: 0.12 },
);
function choose(row, b) {
  for (const item of row.children)
    item.setAttribute("aria-pressed", item === b);
}
let panels = [];
function renderProjects(filter) {
  const container = $("#cards");
  container.replaceChildren();
  specs.forEach(([title, icon, labels, badges], i) => {
    const [, kind, summary] = projects[i];
    if (filter !== "All" && filter !== kind) return;
    const panel = document.createElement("article");
    panel.style.setProperty("--n", container.childElementCount);
    panel.style.setProperty("z-index", container.childElementCount + 1);
    panel.innerHTML = `<button class="project"><span class="strip">${icons[icon]} <b>${two(i + 1)}</b> ${title}</span>
 <span class="body"><span class="copy"><span class="summary">${summary
   .split(" ")
   .map((word, j) => '<span style="--i:' + j + '">' + word + "</span>")
   .join(" ")}</span>
 ${tags(labels)}<span class="btn navy">Inspect details ${icons["arrow-up-right"]}</span></span>
 <span class="dashboard"><span class="window"><span class="toolbar">● ● ●　 ${kind}</span>${art(i)}</span>
 <span class="badge">${icons[icon]}${badges[0]}</span><span class="badge">${icons["shield-check"]}${badges[1]}</span></span></span></button>`;
    panel.firstElementChild.onclick = () => showProject(i);
    container.append(panel);
    observer.observe(panel);
  });
  panels = all("#cards article");
  container.classList.toggle("deck", panels.length > 1);
}
for (const name of ["All", "Academic", "Personal", "Technical"]) {
  const b = document.createElement("button");
  b.textContent = name;
  b.onclick = () => {
    choose($("#projectTabs"), b);
    renderProjects(name);
    requestAnimationFrame(update);
  };
  $("#projectTabs").append(b);
}
const hubs = [
  ["University of Dhaka", "BBA in Accounting · 28th Batch"],
  ["ICAB (CA)", "Professional Level · Certificate Level completed"],
  ["Brain Station 23 PLC", "Accounts & Finance Intern · October 2026"],
  ["Hasan Mohin CA", "Audit training · May 2026"],
  ["Powerpreneur 3.0 / DUEDC", "Finalist · September 2026"],
];
let hubIndex = 0;
function selectHub(i) {
  if (hubIndex === i && $("#place").childElementCount) return;
  hubIndex = i;
  $("#pin").setAttribute("aria-label", hubs[i][0] + ". Explore the next Dhaka hub");
  choose($("#hubs"), $("#hubs").children[i]);
  choose($("#mapDock"), $("#mapDock").children[i]);
  $("#place").innerHTML =
    "<div><small>Dhaka · " +
    two(i + 1) +
    " / 05</small><h3>" +
    hubs[i][0] +
    "</h3>" +
    hubs[i][1] +
    "</div>";
}
hubs.forEach(([name], i) => {
  const b = document.createElement("button");
  b.textContent = name;
  b.onpointerenter = (e) => {
    if (e.pointerType === "mouse") selectHub(i);
  };
  b.onclick = b.onfocus = () => selectHub(i);
  $("#hubs").append(b);
  const dock = document.createElement("button");
  dock.textContent = two(i + 1);
  dock.setAttribute("aria-label", name);
  dock.onclick = dock.onfocus = () => selectHub(i);
  dock.onpointerenter = b.onpointerenter;
  $("#mapDock").append(dock);
});
selectHub(0);
$("#pin").onclick = () => selectHub((hubIndex + 1) % hubs.length);
function graph(type) {
  let marks = "";
  if (type === 2 || type === 4) {
    marks =
      '<path d="M0 64Q60 0 120 44T260 12" stroke="#edda86" stroke-width="4" fill="none"/><path d="M0 46Q70 78 135 28T260 42" stroke="#454c58" stroke-width="2" fill="none"/><circle cx="120" cy="44" r="6" fill="#edda86"/><circle cx="254" cy="18" r="5" fill="#edda86"/>';
  } else {
    const total = type === 1 ? 3 : 25;
    for (let i = 0; i < total; i++) {
      const h = type === 3 ? 12 + i * 2.4 : type === 1 ? 10 : 38;
      marks +=
        '<rect style="--i:' +
        i +
        '" rx="4" x="' +
        (i * 260) / total +
        '" y="' +
        (74 - h) +
        '" width="' +
        (260 / total - 3) +
        '" height="' +
        h +
        '" fill="' +
        (type === 1
          ? ["#303645", "#edda86", "#ede9e0"][i]
          : type === 0 && i > 21
            ? "#ede9e0"
            : i % 4 === 0
              ? "#303645"
              : "#edda86") +
        '"/>';
    }
  }
  return (
    '<svg aria-hidden="true" class="chart" viewBox="0 0 260 80">' +
    marks +
    "</svg>"
  );
}
const metrics = [
  [
    '<span data-value="3.63">3.63</span> <small>/ 4.00</small>',
    "University of Dhaka · BBA in Accounting",
    "Accounting & Information Systems · Final semester",
  ],
  [
    '<span data-value="2027">2027</span>',
    "ICAB · CA Professional Level",
    "Expected completion · Certificate Level completed",
  ],
  [
    "Tax & ERP",
    "TDS, VDS and Odoo ERP",
    "Income Tax Act 2023 and VAT & SD Act 2012",
  ],
  [
    "Analytics Stack",
    "Excel, Power BI and Python",
    "XLOOKUP, PivotTables, Pandas, NumPy and Seaborn",
  ],
];
$("#metrics").innerHTML = metrics
  .map(
    ([title, label, text], i) =>
      `<article class="glass metric"><span class="water" aria-hidden="true">${two(i + 1)}</span><h3>${title}</h3><b>${label}</b><p>${text}</p>${graph(i)}</article>`,
  )
  .join("");
all("#career button").forEach(
  (b, i) =>
    (b.onclick = () => {
      choose($("#career"), b);
      $("#roles").innerHTML = career[i]
        .map(
          ([date, name, title, scope], j) =>
            `<article class="glass role"><small>${date}</small><h3>${name}</h3><b>${title}</b><p>${scope}</p>${tags(i ? (j ? ["ICAB", "CA"] : ["BBA", "Accounting"]) : j ? ["Audit", "Case analysis"] : ["Excel", "Odoo ERP"])}${graph(4)}</article>`,
        )
        .join("");
      all("#roles article").forEach((e) => observer.observe(e));
    }),
);
$("#career button").click();
$("#tools").innerHTML = [
  ["Financial Reporting", "calculator", 0],
  ["Audit & Controls", "shield-check", 1],
  ["Tax & Compliance", "receipt", 2],
  ["Web & Self-Hosting", "server", 6],
]
  .map(
    ([name, icon, i]) =>
      `<article class="glass capability"><div>${icons[icon]}</div><h3>${name}</h3><p>${skills[i][2]}</p></article>`,
  )
  .join("");
$("#tools").insertAdjacentHTML(
  "afterend",
  '<details class="supplement"><summary>Analytics, software & teamwork</summary>' +
    [3, 4, 5, 7, 8]
      .map((i) => "<h3>" + skills[i][1] + "</h3><p>" + skills[i][2] + "</p>")
      .join("") +
    "</details>",
);
const orgs = [
  "UDAF · 2025–26",
  "Accounting Bulletin · 2025–26",
  "DUEDC · Sep 2026",
  "ICAB & DU · Jul 2025",
  "UDAF · Jan 2025",
];
$("#honors").innerHTML = honors
  .map(
    ([org, title, desc], i) =>
      `<article class="glass"><small>${orgs[i]}</small><h3>${i >= 3 ? "Co-organizer · " : ""}${title}</h3><p>${i === 0 ? org + ". " : ""}${desc}</p></article>`,
  )
  .join("");
all(".steps,.glass,.bands section > h2,#leadership > h2,#contact,#contact > *,.map,footer .columns,footer .wordmark").forEach((e) => observer.observe(e));
$("#profile").onpointermove = (e) => {
  const card = e.target.closest(".glass");
  if (!card || reduce()) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--mx", e.clientX - box.left + "px");
  card.style.setProperty("--my", e.clientY - box.top + "px");
};
const links = all("#nav a"),
  chapters = all("#index a");
function highlight(list, threshold) {
  const current =
    list
      .filter((a) => $(a.hash).getBoundingClientRect().top <= threshold)
      .pop() || list[0];
  for (const a of list)
    if (a.ariaCurrent !== (a === current ? "location" : "false"))
      a.ariaCurrent = a === current ? "location" : "false";
}
let pending = false;
const clamp = (n) => Math.max(0, Math.min(1, n));
function update() {
  pending = false;
  const vh = innerHeight;
  const desktopScene = matchMedia("(min-width: 960px) and (min-height: 560px)").matches && !reduce();
  const deck = desktopScene && panels.length > 1;
  const positions = panels.map((panel) => panel.getBoundingClientRect().top);
  const profile = $("#profile").getBoundingClientRect();
  const dhaka = $("#dhaka"), mapStage = $(".dhaka-stage");
  const mapBounds = dhaka.getBoundingClientRect();
  const scrollRoom = mapBounds.height - mapStage.clientHeight;
  const mapProgress = desktopScene ? clamp((86 - mapBounds.top) / Math.max(1, scrollRoom * 0.8)) : 0;
  const e = mapProgress * mapProgress * (3 - 2 * mapProgress);
  dhaka.style.setProperty("--expand", e);
  const dock = $("#mapDock");
  const showDock = desktopScene && (e > 0.66 || dock.contains(document.activeElement));
  if (dock.hidden === showDock) dock.hidden = !showDock;
  const map = $(".map");
  const mapCenter = map.offsetLeft + map.offsetWidth / 2;
  dhaka.style.setProperty("--map-x", ((mapStage.clientWidth / 2 - mapCenter) * e).toFixed(2) + "px");
  dhaka.style.setProperty("--map-y", (e * -12).toFixed(1) + "px");
  dhaka.style.setProperty("--copy-x", (-e * mapStage.clientWidth * 0.64).toFixed(1) + "px");
  root.classList.toggle("scrolled", scrollY > 24);
  highlight(links, Math.max(125, vh * 0.25));
  highlight(chapters, vh * 0.4);
  $(".progress i").style.transform = "scaleX(" + clamp(
    (vh * 0.4 - profile.top) / Math.max(1, profile.height - vh * 0.66)
  ) + ")";
  panels.forEach((panel, i) => {
    const next = panels[i + 1], card = panel.firstElementChild;
    const nextTop = next ? parseFloat(getComputedStyle(next).top) : 0;
    const amount = deck && next ? clamp((positions[i] + panel.offsetHeight - positions[i + 1]) /
      Math.max(1, positions[i] + panel.offsetHeight - nextTop)) : 0;
    card.style.setProperty("--stack-scale", (1 - 0.055 * amount).toFixed(4));
    card.style.setProperty("--content-opacity", (1 - 0.22 * amount).toFixed(4));
  });
}
function schedule() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(update);
  }
}
addEventListener("scroll", schedule, { passive: true });
addEventListener("resize", schedule);
osMotion.addEventListener("change", () => {
  syncMotionControl();
  schedule();
});
$("#projectTabs button").click();
const email = "sujonshikder736@gmail.com";
let timer;
function toast(message) {
  clearTimeout(timer);
  $("#toast").textContent = message;
  timer = setTimeout(() => ($("#toast").textContent = ""), 2200);
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast("Copied!");
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    const active = document.activeElement;
    field.style.cssText = "position:fixed;left:0;top:0;opacity:0;pointer-events:none";
    field.readOnly = true;
    (document.querySelector("dialog[open]") || document.body).append(field);
    let ok = false;
    try {
      field.select();
      ok = document.execCommand("copy");
    } catch (_) {
      // Some in-app browsers disable both clipboard APIs.
    } finally {
      field.remove();
      active?.focus({ preventScroll: true });
    }
    if (ok) toast("Copied!");
    else prompt("Copy this text", text);
  }
}
$("#copy").onclick = () => copy(email);
const form = $("form");
function draft() {
  const { fullName, email, topic, message } = Object.fromEntries(
    new FormData(form),
  );
  return { topic, body: message + "\n\n" + fullName + "\n" + email };
}
for (const input of form.querySelectorAll("input,textarea"))
  input.oninput = () =>
    input.setCustomValidity(input.value.trim() ? "" : "Please enter a value.");
form.onsubmit = (e) => {
  e.preventDefault();
  const { topic, body } = draft();
  location.href =
    "mailto:" +
    email +
    "?subject=" +
    encodeURIComponent(topic) +
    "&body=" +
    encodeURIComponent(body);
};
$("#copyMessage").onclick = () => {
  if (form.reportValidity()) {
    const { topic, body } = draft();
    copy(topic + "\n\n" + body);
  }
};
const dial = $(".dial"),
  trigger = $(".dial button");
function setDial(open, restoreFocus = false) {
  if (restoreFocus && !open && dial.contains(document.activeElement))
    trigger.focus({ preventScroll: true });
  trigger.setAttribute("aria-expanded", open);
  $(".dial div").inert = !open;
  dial.classList.toggle("open", open);
}
trigger.onclick = () => setDial(!dial.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!dial.contains(e.target)) setDial(false);
  else if (e.target.closest(".dial a")) setDial(false, true);
  if (e.target.closest('a[href="#education"]')) {
    $("#education").click();
    e.preventDefault();
    $("#experience").scrollIntoView();
  }
  if (e.target.closest('a[href="#experience"]')) $("#career button").click();
});
$("#menu").onclick = () => {
  detail.innerHTML =
    '<h2 id="sheetTitle">Menu</h2>' + links.map((a) => a.outerHTML).join("");
  all("#detail a").forEach((a) => (a.onclick = () => sheet.close()));
  sheet.showModal();
};
all("dialog").forEach((d) => {
  d.querySelector(".close").onclick = () => d.close();
  function isBackdrop(event) {
    if (event.target !== d) return false;
    const box = d.getBoundingClientRect();
    return event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom;
  }
  let pressedBackdrop = false;
  d.onpointerdown = (event) => {
    pressedBackdrop = isBackdrop(event);
  };
  d.onclick = (event) => {
    if (pressedBackdrop && isBackdrop(event)) d.close();
    pressedBackdrop = false;
  };
});
const commands = [
  ...links.map((a) => ["Go to " + a.textContent, () => a.click()]),
  ["Go to experience", () => $("#index a:nth-child(2)").click()],
  ["Go to education", () => $('a[href="#education"]').click()],
  ["Dhaka map", () => $("#dhaka").scrollIntoView()],
  ...projects.map(([name], i) => ["Open " + name, () => showProject(i)]),
  ...all("#projectTabs button").map((b) => [
    "Filter projects · " + b.textContent,
    () => {
      b.click();
      $("#projectTabs").scrollIntoView();
    },
  ]),
  ["Copy email", () => copy(email)],
  ["Download CV", () => $("[download]").click()],
  ["Open LinkedIn", () => $("#linkedin").click()],
  ["PDF Suite", () => $("#pdf").click()],
  ["Toggle reduced motion", toggleMotion],
];
const query = $("#query");
let selected = 0;
function chooseResult(index) {
  const items = all("#results button");
  if (!items.length) return;
  selected = (index + items.length) % items.length;
  items.forEach((b, i) => b.classList.toggle("chosen", i === selected));
  const results = $("#results"), active = items[selected];
  const clip = results.getBoundingClientRect(), item = active.getBoundingClientRect();
  if (item.top < clip.top) results.scrollTop -= clip.top - item.top;
  if (item.bottom > clip.bottom) results.scrollTop += item.bottom - clip.bottom;
}
query.oninput = () => {
  const results = $("#results");
  results.replaceChildren();
  commands
    .filter(([name]) =>
      name.toLowerCase().includes(query.value.toLowerCase().trim()),
    )
    .forEach(([name, run]) => {
      const b = document.createElement("button");
      b.textContent = name;
      b.onclick = () => {
        palette.close();
        run();
      };
      results.append(b);
    });
  if (!results.children.length) results.textContent = "No results";
  chooseResult(0);
};
query.onkeydown = (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    $("#results .chosen")?.click();
  }
  if (["ArrowDown", "ArrowUp"].includes(e.key)) {
    e.preventDefault();
    chooseResult(selected + (e.key === "ArrowDown" ? 1 : -1));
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
  if (e.key === "Escape" && dial.classList.contains("open")) setDial(false, true);
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    palette.open ? palette.close() : $("#search").click();
  }
});

// Loading screen — remove when content is ready.
function hideLoading() {
  const el = document.getElementById("loading");
  if (el) el.classList.add("hidden");
}
if (document.readyState === "complete") {
  hideLoading();
} else {
  addEventListener("load", hideLoading, { once: true });
  setTimeout(hideLoading, 3000);
}
