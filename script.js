(function () {
  const data = window.PORTFOLIO;
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  // Simple text bindings
  document.querySelectorAll("[data-bind]").forEach((node) => {
    const key = node.dataset.bind;
    if (key === "initials") node.textContent = data.name.charAt(0).toUpperCase();
    else if (data[key]) node.textContent = data[key];
    else node.remove();
  });
  document.title = `${data.name} — ${data.role}`;
  $("#year").textContent = new Date().getFullYear();

  if (data.resumeUrl) {
    const r = $("#resumeBtn");
    r.href = data.resumeUrl;
    r.hidden = false;
    $("#resume").hidden = false;
    $("#resumeDownload").href = data.resumeUrl;
    $("#resumeOpen").href = data.resumeUrl;
    $("#resumeViewer").src = data.resumeUrl + "#view=FitH";
  } else {
    document.querySelector('a[href="#resume"]').parentElement.remove();
  }

  // Open-to-work banner
  if (data.openToWork && data.openToWork.roles) {
    const parts = ["Open to " + data.openToWork.roles];
    if (data.openToWork.availability) parts.push(data.openToWork.availability);
    if (data.location) parts.push(data.location);
    $("#openText").textContent = parts.join(" · ");
    $("#openBanner").hidden = false;
  }

  // Current / previous company line
  if (data.experience.length) {
    const [now, ...before] = data.experience;
    let txt = (now.period.includes("Present") ? "Currently at " : "Most recently at ") + now.company;
    if (before.length) txt += " · Previously " + before.map((j) => j.company.replace(/ Pvt\. Ltd$/, "")).join(", ");
    $("#companies").textContent = txt;
  }

  // Stats
  (data.stats || []).forEach((st) => {
    const d = el("div", "stat");
    d.appendChild(el("dt", null, st.label));
    d.appendChild(el("dd", null, st.value));
    $("#stats").appendChild(d);
  });

  // About
  data.about.forEach((p) => $("#aboutText").appendChild(el("p", null, p)));

  // Skills
  (data.coreSkills || []).forEach((s) => $("#coreSkills").appendChild(el("li", null, s)));
  Object.entries(data.skills).forEach(([group, items]) => {
    const row = el("div", "skills-row");
    row.appendChild(el("dt", null, group));
    row.appendChild(el("dd", null, items.join(" · ")));
    $("#skillsGrid").appendChild(row);
  });

  // Experience
  data.experience.forEach((job) => {
    const li = el("li", "timeline-item");
    const head = el("div", "timeline-head");
    head.appendChild(el("h4", null, `${job.title} · ${job.company}`));
    head.appendChild(el("span", "period", job.period));
    li.appendChild(head);
    const SHOWN = 4;
    const ul = el("ul", "points");
    job.points.slice(0, SHOWN).forEach((p) => ul.appendChild(el("li", null, p)));
    li.appendChild(ul);
    const extra = job.points.slice(SHOWN);
    if (extra.length) {
      const more = el("details", "more");
      more.appendChild(el("summary", null, `Show ${extra.length} more`));
      const ul2 = el("ul", "points");
      extra.forEach((p) => ul2.appendChild(el("li", null, p)));
      more.appendChild(ul2);
      more.addEventListener("toggle", () => {
        more.querySelector("summary").textContent = more.open ? "Show less" : `Show ${extra.length} more`;
      });
      li.appendChild(more);
    }
    $("#timeline").appendChild(li);
  });

  // Projects
  data.projects.forEach((p) => {
    const card = el("article", "card project");
    card.appendChild(el("h4", null, p.name));
    if (p.org) card.appendChild(el("span", "org", p.org));
    card.appendChild(el("p", null, p.description));
    const ul = el("ul", "chips");
    p.tech.forEach((t) => ul.appendChild(el("li", "chip", t)));
    card.appendChild(ul);
    const links = el("div", "project-links");
    if (p.caseStudy) {
      const cs = el("a", null, "Read case study →");
      cs.href = p.caseStudy;
      links.appendChild(cs);
    }
    if (p.live) links.appendChild(link(p.live, "Live ↗"));
    if (p.code) links.appendChild(link(p.code, "Code ↗"));
    if (links.children.length) card.appendChild(links);
    $("#projectsGrid").appendChild(card);
  });

  // Education
  (data.education || []).forEach((e) => {
    const card = el("div", "card edu");
    const head = el("div", "timeline-head");
    head.appendChild(el("h4", null, e.school));
    head.appendChild(el("span", "period", e.period));
    card.appendChild(head);
    card.appendChild(el("p", "muted", e.degree));
    $("#educationList").appendChild(card);
  });

  function link(href, text, cls) {
    const a = el("a", cls || null, text);
    a.href = href;
    if (!/^(mailto|tel):/.test(href)) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    return a;
  }

  // Contact
  const c = $("#contactLinks");
  const details = el("ul", "contact-details");
  const addDetail = (label, href, text) => {
    const li = el("li");
    li.appendChild(el("span", "contact-label", label));
    li.appendChild(link(href, text));
    details.appendChild(li);
  };
  if (data.links.email) {
    addDetail("Email", `mailto:${data.links.email}`, data.links.email);
    const btn = el("button", "copy-btn", "Copy");
    btn.type = "button";
    btn.setAttribute("aria-label", "Copy email address");
    btn.addEventListener("click", async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(data.links.email); ok = true; } catch (e) {
        const t = el("textarea"); t.value = data.links.email; t.style.position = "fixed"; t.style.opacity = "0";
        document.body.appendChild(t); t.select();
        try { ok = document.execCommand("copy"); } catch (e2) {}
        t.remove();
      }
      btn.textContent = ok ? "Copied!" : "Copy failed";
      btn.classList.toggle("done", ok);
      setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("done"); }, 1800);
    });
    details.lastChild.appendChild(btn);
  }
  if (data.links.phone) addDetail("Phone", `tel:${data.links.phone.replace(/[^+\d]/g, "")}`, data.links.phone);
  if (details.children.length) c.before(details);
  if (data.links.email) c.appendChild(link(`mailto:${data.links.email}`, "Email me", "btn primary"));
  if (data.links.phone) c.appendChild(link(`tel:${data.links.phone.replace(/[^+\d]/g, "")}`, "Call me", "btn"));
  if (data.links.linkedin) c.appendChild(link(data.links.linkedin, "LinkedIn", "btn"));
  if (data.links.github) c.appendChild(link(data.links.github, "GitHub", "btn"));

  // Theme toggle
  $("#themeToggle").addEventListener("click", () => {
    const root = document.documentElement;
    const current =
      root.dataset.theme ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // Reveal sections on scroll
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
    { threshold: 0.1 }
  );
  document.querySelectorAll(".section").forEach((s) => io.observe(s));
})();
