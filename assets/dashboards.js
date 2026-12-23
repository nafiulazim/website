/* Dev Data Weekly registry: ONE entry per published dashboard, newest first.
   topic = main theme key; also = up to 2 secondary theme keys; region = region key. */
window.DDW_TOPICS = {
  humanitarian: { label: "Humanitarian & Crises", icon: "⛑" },
  climate:      { label: "Climate & Environment", icon: "🌿" },
  health:       { label: "Health", icon: "✚" },
  children:     { label: "Children & Education", icon: "✎" },
  gender:       { label: "Gender & Inclusion", icon: "⚥" },
  migration:    { label: "Migration & Displacement", icon: "➜" },
  finance:      { label: "SDGs & Development Finance", icon: "◎" }
};
window.DDW_REGIONS = { global: "Global", asiapac: "Asia-Pacific", africa: "Africa", mena: "Middle East & North Africa", latam: "Latin America & Caribbean", europe: "Europe" };
window.DDW = [
  { n: 9, title: "2026 in data: hunger and child deaths fell. Aid fell a record 20.5%.", url: "/devdataweekly/issues/2026-12-23-2026-development-data-recap/", date: "2026-12-23",
    topic: "health", also: ["gender", "finance"], region: "global", summary: "Year in review: ten charts on maternal health, child survival, climate, hunger, poverty, femicide, malaria and aid." },
  { n: 8, title: "117.8M forcibly displaced in 2025. 39% of refugees are children.", url: "/devdataweekly/issues/2026-12-16-forced-displacement-refugees/", date: "2026-12-16",
    topic: "migration", also: ["humanitarian", "children"], region: "global", summary: "Refugees by age and sex, top host countries, 2025 returns, resettlement and deaths on migration routes." },
  { n: 7, title: "2027 aid appeal: $37B for 148M people. 35% went unreached in 2026.", url: "/devdataweekly/issues/2026-12-09-global-humanitarian-overview-2027/", date: "2026-12-09",
    topic: "humanitarian", also: ["health", "gender"], region: "global", summary: "234M in need, the $37B appeal by region, who went unreached in 2026, and cuts to health and GBV services." },
  { n: 6, title: "HIV funding fell to $17.6B in 2025, $4.3B short of need.", url: "/devdataweekly/issues/2026-12-02-hiv-funding-gap/", date: "2026-12-02",
    topic: "health", also: ["gender", "finance"], region: "global", summary: "The HIV funding gap, infections and deaths since 2010, 95-95-95 by group, and rising regions." },
  { n: 5, title: "Partners or relatives killed 47,000 women and girls in 2025.", url: "/devdataweekly/issues/2026-11-27-gender-based-violence/", date: "2026-11-27",
    topic: "gender", also: ["health"], region: "global", summary: "Femicide by region, partner and sexual violence, and how few survivors reach the police." },
  { n: 4, title: "150.2M young children are stunted. In Africa, the number is still rising.", url: "/devdataweekly/issues/2026-11-18-child-malnutrition/", date: "2026-11-18",
    topic: "children", also: ["health"], region: "global", summary: "Stunting, wasting and overweight in under-5s, child deaths, and two ways to count child poverty." },
  { n: 3, title: "Extreme weather killed 832,000 in 30 years. 6 of 10 worst hit are poorer.", url: "/devdataweekly/issues/2026-11-11-climate-disaster-exposure/", date: "2026-11-11",
    topic: "climate", also: ["humanitarian", "gender"], region: "global", summary: "Who extreme weather hits hardest, who is forced from home, and the cost for women and health." },
  { n: 2, title: "$136.7B in climate finance. Just 7% reached the poorest countries.", url: "/devdataweekly/issues/2026-11-04-climate-finance/", date: "2026-11-04",
    topic: "climate", also: ["finance"], region: "global", summary: "$136.7B delivered in 2024, $300B promised by 2035. Who is still waiting." },
  { n: 1, title: "239M people need humanitarian aid. The 2026 plan targets 87M.", url: "/devdataweekly/issues/2026-10-28-aid-gap/", date: "2026-10-28",
    topic: "humanitarian", also: ["finance"], region: "global", summary: "239M people in need, 87M prioritised. Where the money goes, and who pays now." }
];

/* "More on this theme" on dashboard pages: <section data-related="<url of this page>"></section> */
(() => {
  const box = document.querySelector("[data-related]"); if (!box) return;
  const me = box.dataset.related, list = window.DDW || [], T = window.DDW_TOPICS, R = window.DDW_REGIONS;
  const self = list.find((d) => d.url === me); if (!self) return;
  const mine = [self.topic, ...(self.also || [])];
  const score = (d) => (d.topic === self.topic ? 3 : 0) + (d.also || []).concat(d.topic).filter((t) => mine.includes(t)).length + (d.region === self.region ? 0.5 : 0);
  const others = list.filter((d) => d.url !== me).sort((a, b) => score(b) - score(a) || (a.date < b.date ? 1 : -1)).slice(0, 3);
  if (!others.length) { box.remove(); return; }
  const same = others.some((d) => d.topic === self.topic || (d.also || []).includes(self.topic));
  const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  box.innerHTML = `<div class="wrap"><div class="sec-head" style="margin-bottom:20px"><span class="eyebrow">${same ? "More on " + e(T[self.topic].label) : "Explore more dashboards"}</span><h2 style="font-size:clamp(26px,3.4vw,38px)">Keep exploring</h2></div>
    <div class="rel-grid">${others.map((d) => `<a class="panel rel" href="${d.url}"><div class="rel-tags"><span class="ttag t-${d.topic}">${T[d.topic].icon} ${e(T[d.topic].label)}</span><span class="rtag">${e(R[d.region] || "")}</span></div><h3>${e(d.title)}</h3><p>${e(d.summary)}</p><span class="rel-go">#${String(d.n).padStart(2, "0")} · Open dashboard →</span></a>`).join("")}</div></div>`;
})();

/* Theme filter on the homepage dashboards list */
(() => {
  const bar = document.getElementById("topic-filter"), cards = document.querySelector(".cards"); if (!bar || !cards) return;
  const T = window.DDW_TOPICS, items = [...cards.querySelectorAll(".card")];
  const present = new Set(); items.forEach((c) => (c.dataset.topics || "").split(" ").filter(Boolean).forEach((t) => present.add(t)));
  const keys = Object.keys(T).filter((k) => present.has(k));
  bar.innerHTML = `<button type="button" class="fpill on" data-k="all" aria-pressed="true">All</button>` + keys.map((k) => `<button type="button" class="fpill t-${k}" data-k="${k}" aria-pressed="false"><span aria-hidden="true">${T[k].icon}</span> ${T[k].label}</button>`).join("");
  const status = document.getElementById("topic-status");
  function apply(k) {
    let shown = 0;
    items.forEach((c) => { const ok = k === "all" || (c.dataset.topics || "").split(" ").includes(k); c.hidden = !ok; if (ok && !c.classList.contains("soon")) shown++; });
    cards.classList.toggle("filtered", k !== "all");
    bar.querySelectorAll(".fpill").forEach((b) => { const on = b.dataset.k === k; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    if (status) status.textContent = k === "all" ? "" : shown ? `Showing ${shown} dashboard${shown === 1 ? "" : "s"} on ${T[k].label}` : `No live dashboards on ${T[k].label} yet. One is on the way.`;
  }
  bar.addEventListener("click", (e) => { const b = e.target.closest(".fpill"); if (b) apply(b.dataset.k); });
})();

/* Copy citation buttons */
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-copy]"); if (!b) return;
  const t = document.getElementById(b.dataset.copy)?.textContent || "";
  const done = () => { const o = b.textContent; b.textContent = "Copied ✓"; setTimeout(() => (b.textContent = o), 1600); };
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(done).catch(() => { const r = document.createRange(); r.selectNodeContents(document.getElementById(b.dataset.copy)); getSelection().removeAllRanges(); getSelection().addRange(r); });
});

/* Newsletter sign-up: <section data-subscribe></section> */
(() => {
  document.querySelectorAll("[data-subscribe]").forEach((box) => {
    box.classList.add("tight", "gut");
    box.innerHTML = `<div class="wrap"><div class="panel sub reveal in"><div class="sub-copy"><span class="eyebrow">Dev Data Weekly by email · free</span><h3>Get each dashboard in your inbox</h3><p>One new dashboard every Wednesday: 3 key takeaways and a link to the full dashboard. No spam, unsubscribe anytime.</p></div>
      <form class="sub-form" action="https://buttondown.com/api/emails/embed-subscribe/nafiulazim" method="post">
        <label class="sr-only" for="sub-${Math.random().toString(36).slice(2,7)}">Email address</label>
        <input type="email" name="email" required placeholder="you@example.org" autocomplete="email" aria-label="Email address">
        <input type="hidden" name="tag" value="${location.pathname === "/" ? "homepage" : "dashboard"}">
        <input type="hidden" value="1" name="embed"><input type="hidden" name="redirect" value="https://nafiulazim.com/subscribed/">
        <button type="submit" class="btn btn-primary">Subscribe</button>
      </form><p class="sub-note">Check your inbox to confirm. Views my own.</p></div></div>`;
    const f = box.querySelector("form");
    f.addEventListener("submit", () => setTimeout(() => { f.reset(); box.querySelector(".sub-note").textContent = "Almost done: check your inbox and click the confirmation link."; }, 300));
  });
})();

/* keep "latest dashboard" link on /subscribed current */
(() => { const a = document.getElementById("latest"); if (a && window.DDW && DDW[0]) a.href = DDW[0].url; })();

/* Chart image download icons (images pre-rendered in ./charts/chart-N.png by tools/build_assets.py) */
(() => {
  if (!document.querySelector("[data-related]")) return;
  const ps = [...document.querySelectorAll(".panel")].filter((p) => p.querySelector("h2,h3") && p.querySelectorAll("[data-tip]").length >= 2);
  ps.forEach((p, i) => {
    const a = document.createElement("a");
    a.className = "chart-dl"; a.href = `charts/chart-${i + 1}.png`; a.download = `DevDataWeekly-chart-${i + 1}.png`;
    a.title = "Download this chart as an image"; a.setAttribute("aria-label", "Download chart as image: " + p.querySelector("h2,h3").textContent.trim());
    a.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>PNG</span>';
    p.querySelector("h2,h3").appendChild(a);
  });
})();

/* "Read next" link after the last chart, just above the "Take it with you" downloads.
   Remembers (in this browser only) which dashboards the reader has opened, and always suggests
   the best-matching dashboard they have NOT opened yet; if they have seen them all, the one seen longest ago. */
(() => {
  const rel = document.querySelector("[data-related]"); if (!rel || document.querySelector(".read-next")) return;
  const anchor = document.querySelector(".reuse")?.closest("section") || document.querySelector("[data-subscribe]") || rel;
  const me = rel.dataset.related, list = window.DDW || [];
  const self = list.find((d) => d.url === me); if (!self) return;
  const KEY = "ddw-seen";
  let seen = {};
  try { seen = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { seen = {}; }
  seen[me] = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch (e) {}
  const mine = [self.topic, ...(self.also || [])];
  const score = (d) => (d.topic === self.topic ? 3 : 0) + (d.also || []).concat(d.topic).filter((t) => mine.includes(t)).length;
  const others = list.filter((d) => d.url !== me);
  const unseen = others.filter((d) => !seen[d.url]);
  const next = unseen.length
    ? unseen.sort((a, b) => score(b) - score(a) || (a.date < b.date ? 1 : -1))[0]
    : others.sort((a, b) => (seen[a.url] || 0) - (seen[b.url] || 0))[0];
  if (!next) return;
  const label = !unseen.length ? "Revisit" : score(next) > 0 ? "Related dashboard" : "Read next";
  const e = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sec = document.createElement("section"); sec.className = "tight gut rn-sec";
  sec.innerHTML = `<div class="wrap"><a class="read-next t-${next.topic}" href="${next.url}"><span class="rn-lab">${label}</span><span class="rn-t">${e(next.title)}</span><span class="rn-go" aria-hidden="true">→</span></a></div>`;
  anchor.parentNode.insertBefore(sec, anchor);
})();

/* "On this page": numbered chart sections + a simple contents row under the key takeaways */
(() => {
  const tk = document.querySelector(".takeaways-sec"); if (!tk || document.querySelector(".toc")) return;
  const stop = document.querySelector(".rn-sec") || document.querySelector(".reuse")?.closest("section");
  const secs = []; let n = tk.nextElementSibling;
  while (n && n !== stop) {
    if (n.tagName === "SECTION") n.querySelectorAll(".panel, .ph").forEach((p) => {
      const ey = p.querySelector(":scope > .eyebrow, :scope > div > .eyebrow"), h = p.querySelector("h2, h3");
      if (ey && h && !p.closest(".takeaways") && !secs.some((s) => s.el.contains(p))) secs.push({ el: p, ey, h });
    });
    n = n.nextElementSibling;
  }
  if (secs.length < 2) return;
  const items = secs.map((s, i) => {
    const id = s.el.id || "s" + (i + 1); s.el.id = id; s.el.style.scrollMarginTop = "90px";
    const label = s.ey.textContent.trim();
    s.ey.innerHTML = `<span class="sec-no">${String(i + 1).padStart(2, "0")}</span>` + s.ey.innerHTML;
    return `<a href="#${id}"><span>${String(i + 1).padStart(2, "0")}</span>${label}</a>`;
  });
  const nav = document.createElement("nav"); nav.className = "toc"; nav.setAttribute("aria-label", "On this page");
  nav.innerHTML = `<span class="toc-lab">On this page</span>${items.join("")}`;
  tk.querySelector(".takeaways").appendChild(nav);
})();

/* Homepage hero meta: live dashboard count, next-issue timing, most-cited sources (assets/site-stats.js) */
(() => {
  const c = document.getElementById("meta-count"); if (!c) return;
  c.textContent = (window.DDW || []).length || c.textContent;
  const s = document.getElementById("meta-src"), k = window.DDW_ORG_COUNT;
  
  const w = document.getElementById("meta-when");
  if (w && w.dataset.latest) {
    const next = new Date(w.dataset.latest + "T05:00:00Z"); next.setUTCDate(next.getUTCDate() + 7);
    const days = Math.ceil((next - Date.now()) / 864e5);
    w.textContent = days > 1 ? `in ${days} days` : days === 1 ? "tomorrow" : "this week";
  }
})();

/* Hero: show this week's dashboard (cloned from the first card) so real data is visible in the first screen.
   In the "All" view the same card is then hidden from the list below, so nothing appears twice. */
(() => {
  const box = document.getElementById("hero-latest"), first = document.querySelector(".cards > .card:not(.soon)");
  if (!box || !first) return;
  const c = first.cloneNode(true);
  c.classList.remove("reveal"); c.classList.add("hero-card"); c.removeAttribute("data-topics");
  const lab = document.createElement("span"); lab.className = "hero-card-lab"; lab.textContent = "Latest dashboard";
  c.prepend(lab);
  box.appendChild(c);
})();

/* Archive page (/dashboards/): search + topic filter + compact list grouped by month */
(() => {
  const list = document.getElementById("arch-list"); if (!list) return;
  const D = (window.DDW || []).slice().sort((a, b) => (a.date < b.date ? 1 : -1)), T = window.DDW_TOPICS || {}, R = window.DDW_REGIONS || {}, IMG = window.DDW_IMG || {};
  const e = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const q = document.getElementById("arch-q"), bar = document.getElementById("arch-topics"), st = document.getElementById("arch-status");
  const present = [...new Set(D.flatMap((d) => [d.topic, ...(d.also || [])]))].filter((k) => T[k]);
  bar.innerHTML = `<button type="button" class="fpill on" data-k="all">All</button>` + present.map((k) => `<button type="button" class="fpill t-${k}" data-k="${k}">${T[k].icon} ${e(T[k].label)}</button>`).join("");
  let topic = "all";
  try { const p = new URLSearchParams(location.search).get("q"); if (p) q.value = p; } catch (_) {}
  if (location.hash === "#search") setTimeout(() => q.focus(), 50);
  const fmt = (d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const month = (d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
  function render() {
    const words = (q.value || "").toLowerCase().trim().split(/\s+/).filter(Boolean);
    const hits = D.filter((d) => {
      if (topic !== "all" && d.topic !== topic && !(d.also || []).includes(topic)) return false;
      const hay = [d.title, d.summary, R[d.region], ...[d.topic, ...(d.also || [])].map((k) => T[k] && T[k].label)].join(" ").toLowerCase();
      return words.every((w) => hay.includes(w));
    });
    let html = "", cur = "";
    hits.forEach((d) => {
      const m = month(d.date); if (m !== cur) { html += `${cur ? "</ul>" : ""}<h2 class="arch-month">${m}</h2><ul class="arch-ul">`; cur = m; }
      const tags = [d.topic, ...(d.also || [])].filter((k) => T[k]).map((k) => `<span class="ttag t-${k}">${T[k].icon} ${e(T[k].label.split(" & ")[0])}</span>`).join("");
      html += `<li><a class="arch-row" href="${d.url}">${IMG[d.url] ? `<img src="${IMG[d.url]}" alt="" loading="lazy" width="168" height="88">` : `<span class="arch-ph"></span>`}<span class="arch-body"><span class="arch-meta">#${String(d.n).padStart(2, "0")} · ${fmt(d.date)}</span><span class="arch-t">${e(d.title)}</span><span class="arch-s">${e(d.summary || "")}</span><span class="arch-tags">${tags}</span></span><span class="arch-go" aria-hidden="true">→</span></a></li>`;
    });
    list.innerHTML = html + (cur ? "</ul>" : "") || "";
    if (!hits.length) list.innerHTML = `<p class="arch-empty">No dashboards match that yet. Try another word, or <a href="#" id="arch-reset">show all</a>.</p>`;
    st.textContent = topic === "all" && !words.length ? `${D.length} dashboards` : `${hits.length} of ${D.length} dashboards`;
    const r = document.getElementById("arch-reset"); if (r) r.onclick = (ev) => { ev.preventDefault(); q.value = ""; topic = "all"; sync(); render(); };
  }
  function sync() { bar.querySelectorAll(".fpill").forEach((b) => b.classList.toggle("on", b.dataset.k === topic)); }
  bar.addEventListener("click", (ev) => { const b = ev.target.closest(".fpill"); if (!b) return; topic = b.dataset.k; sync(); render(); });
  q.addEventListener("input", render);
  const p = new URLSearchParams(location.search); if (p.get("q")) q.value = p.get("q"); if (p.get("topic") && T[p.get("topic")]) { topic = p.get("topic"); sync(); }
  render();
})();

/* Homepage: show the latest 6 in the "All" view, with a link to the full archive */
(() => {
  const cards = document.querySelector("#dashboards .cards"); if (!cards || document.getElementById("see-all")) return;
  const LIMIT = 6, live = [...cards.querySelectorAll(".card:not(.soon)")];
  live.forEach((c, i) => { if (i >= LIMIT) c.classList.add("over-limit"); });
  const n = (window.DDW || []).length || live.length;
  const a = document.createElement("div"); a.id = "see-all"; a.className = "see-all";
  a.innerHTML = `<a class="btn btn-ghost" href="/dashboards/">See all ${n} dashboards <span class="arr">→</span></a>`;
  cards.after(a);
})();
