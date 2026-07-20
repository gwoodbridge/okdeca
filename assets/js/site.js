/* Shared header + footer, injected on every page so there is a single
   source of truth while prototyping. In the Wix rebuild these become the
   site-wide Header and Footer sections. */

const NAV = [
  { label: "Home", href: "index.html", key: "home" },
  {
    label: "About", href: "about.html", key: "about",
    children: [
      { label: "Mission & Vision", href: "about.html" },
      { label: "Executive Council", href: "leadership.html" },
      { label: "State Advisor", href: "about.html#state-advisor" },
      { label: "Oklahoma DECA Bylaws", href: "https://www.decaok.org/_files/ugd/8ef585_d0b5b53327fb4413b07f8841d407e211.pdf", ext: true },
      { label: "Contact Us", href: "about.html#contact" },
    ],
  },
  {
    label: "Membership", href: "membership.html", key: "membership",
    children: [
      { label: "Divisions & Dues", href: "membership.html" },
      { label: "2026–27 Membership Theme", href: "membership.html#campaign" },
      { label: "Bring DECA to Your School", href: "https://www.deca.org/start", ext: true },
      { label: "Member Registration System", href: "https://membership.decaregistration.com/deca", ext: true },
    ],
  },
  {
    label: "Conferences", href: "conferences.html", key: "conferences",
    children: [
      { label: "Fall Leadership Conference", href: "flc.html" },
      { label: "Career Development Conference", href: "conferences.html#cdc" },
      { label: "ICDC", href: "https://www.deca.org/conferences/icdc", ext: true },
      { label: "PEAK Conference (Collegiate)", href: "conferences.html#peak" },
      { label: "Oklahoma DECA Days", href: "conferences.html#deca-days" },
      { label: "Advisor Training", href: "conferences.html#advisor-training" },
      { label: "DECA Dress Code", href: "conferences.html#dress-code" },
    ],
  },
  {
    label: "Compete", href: "compete.html", key: "compete",
    children: [
      { label: "Competitive Events Program", href: "https://www.deca.org/compete#competitive-events", ext: true },
      { label: "Role Play Resources", href: "https://www.deca.org/advisor-resources/use-role-plays-and-case-studies-in-the-classroom", ext: true },
      { label: "DECA+", href: "https://www.decaplus.org/", ext: true },
      { label: "Statesman Award", href: "compete.html#statesman" },
    ],
  },
  {
    label: "Get Involved", href: "get-involved.html", key: "get-involved",
    children: [
      { label: "Run for Executive Office", href: "run-for-office.html" },
      { label: "Scholarships & Awards", href: "get-involved.html#scholarships" },
      { label: "Chapter Diamond Program", href: "get-involved.html#diamond" },
      { label: "Advisor Resources", href: "get-involved.html#advisor-resources" },
      { label: "Forms & Documents", href: "get-involved.html#forms" },
      { label: "Shop DECA", href: "https://www.shopdeca.org/", ext: true },
    ],
  },
];

function navItem(item, activeKey) {
  const active = item.key === activeKey ? " active" : "";
  let html = `<li><a class="${active.trim()}" href="${item.href}">${item.label}</a>`;
  if (item.children) {
    html += `<ul class="dropdown">` + item.children.map((c) =>
      `<li><a href="${c.href}"${c.ext ? ' class="ext" target="_blank" rel="noopener"' : ""}>${c.label}</a></li>`
    ).join("") + `</ul>`;
  }
  return html + `</li>`;
}

function renderHeader() {
  const activeKey = document.body.dataset.page || "";
  return `
  <div class="nav-row">
    <a class="brand" href="index.html">
      <img src="assets/img/okdeca-wordmark-white.png" alt="Oklahoma DECA">
    </a>
    <ul class="main-nav" id="main-nav">
      ${NAV.map((i) => navItem(i, activeKey)).join("")}
      <li class="mobile-cta"><a class="btn" href="https://www.deca.org/start" target="_blank" rel="noopener">Join DECA</a></li>
    </ul>
    <a class="btn sm on-blue nav-cta" href="https://www.deca.org/start" target="_blank" rel="noopener">Join DECA</a>
    <button class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="main-nav">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
    </button>
  </div>`;
}

function renderFooter() {
  const year = new Date().getFullYear();
  return `
  <div class="wrap">
    <div class="footer-main">
      <div class="footer-brand">
        <img src="assets/img/okdeca-wordmark-white.png" alt="Oklahoma DECA">
        <p><strong style="color:#fff">Oklahoma DECA</strong><br>
        1500 West Seventh Avenue<br>Stillwater, Oklahoma 74074-4398</p>
        <p>State Advisor: Jake Phillips<br>
        <a href="mailto:jake.phillips@careertech.ok.gov">jake.phillips@careertech.ok.gov</a><br>
        405.743.5419</p>
      </div>
      <div>
        <h2>Explore</h2>
        <ul>
          <li><a href="about.html">Mission &amp; Vision</a></li>
          <li><a href="leadership.html">Executive Council</a></li>
          <li><a href="membership.html">Membership &amp; Dues</a></li>
          <li><a href="conferences.html">Conferences</a></li>
          <li><a href="run-for-office.html">Run for Office</a></li>
          <li><a href="get-involved.html#forms">Forms &amp; Documents</a></li>
        </ul>
      </div>
      <div>
        <h2>DECA Network</h2>
        <ul>
          <li><a href="https://www.deca.org/" target="_blank" rel="noopener">DECA Inc.</a></li>
          <li><a href="https://membership.decaregistration.com/deca" target="_blank" rel="noopener">Member Registration</a></li>
          <li><a href="https://www.decadirect.org/" target="_blank" rel="noopener">DECA Direct</a></li>
          <li><a href="https://www.decaplus.org/" target="_blank" rel="noopener">DECA+</a></li>
          <li><a href="https://www.shopdeca.org/" target="_blank" rel="noopener">Shop DECA</a></li>
        </ul>
      </div>
      <div>
        <h2>Upcoming Dates</h2>
        <ul>
          <li><strong style="color:#fff">FLC</strong> &mdash; October 5, 2026 &middot; Norman</li>
          <li><strong style="color:#fff">CDC</strong> &mdash; February 3&ndash;4, 2027</li>
          <li><strong style="color:#fff">ICDC</strong> &mdash; April 17&ndash;20, 2027 &middot; Anaheim</li>
          <li><strong style="color:#fff">ICDC 2028</strong> &mdash; April 22&ndash;25 &middot; Orlando</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; ${year} Oklahoma DECA. All rights reserved.</span>
      <span>DECA prepares emerging leaders and entrepreneurs.</span>
    </div>
  </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  if (header) header.innerHTML = renderHeader();
  if (footer) footer.innerHTML = renderFooter();

  const toggle = document.getElementById("nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const body = document.body;
      const open = !body.classList.contains("nav-open");
      if (open) {
        body.dataset.scrollY = String(window.scrollY);
        body.style.top = `-${window.scrollY}px`;
        body.classList.add("nav-open");
      } else {
        body.classList.remove("nav-open");
        body.style.top = "";
        window.scrollTo(0, parseInt(body.dataset.scrollY || "0", 10));
      }
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
});
