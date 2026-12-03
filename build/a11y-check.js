/* REF Builders v3: repeatable axe-core check (Section B, Dec 4 2026).
   How to run: serve ../site locally (python -m http.server 5521 --directory site),
   open http://localhost:5521/index.html, paste this whole file into the browser console.
   It loads every page in a hidden iframe at 1440, 768 and 390px, runs axe-core 4.10.2
   (WCAG 2.0/2.1/2.2 A and AA rules) and prints violations plus the "needs review" items.
   This is not the AccessibilityChecker.org score Anthony's gate asks for: run that on the
   staging URL too. */
(async () => {
  const PAGES = ["index","about","services","full-home-remodeling","new-home-construction","kitchen-remodeling",
    "bathroom-remodeling","home-additions","accessory-dwelling-unit-construction",
    "commercial-construction-tenant-improvements","fire-restoration-reconstruction","projects",
    "custom-two-story-new-home","modern-kitchen-interior-finishes","service-areas","palo-alto","stanford",
    "redwood-city","saratoga","los-gatos","contact","faqs","blog","remodel-selections-before-rough-plumbing",
    "working-with-architect-engineer-and-builder","privacy-policy","terms-and-conditions"];
  const AXE = "https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.2/axe.min.js";
  const rows = [];
  for (const w of [1440, 768, 390]) {
    for (const p of PAGES) {
      const f = document.createElement("iframe");
      f.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:900px;border:0;opacity:0;pointer-events:none`;
      document.body.appendChild(f);
      await new Promise(r => { f.onload = r; f.src = p + ".html"; });
      const d = f.contentDocument;
      await new Promise((r, j) => { const s = d.createElement("script"); s.src = AXE; s.onload = r; s.onerror = j; d.head.appendChild(s); });
      d.querySelectorAll(".rv,.wipe,[data-split],.split").forEach(e => e.classList.add("in"));
      const res = await f.contentWindow.axe.run(d, { runOnly: { type: "tag", values: ["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"] } });
      rows.push({ width: w, page: p,
        violations: res.violations.map(v => `${v.id} (${v.nodes.length})`).join(", ") || "none",
        review: res.incomplete.map(v => `${v.id} (${v.nodes.length})`).join(", ") });
      f.remove();
    }
  }
  console.table(rows);
  const bad = rows.filter(r => r.violations !== "none");
  console.log(bad.length ? `${bad.length} page/width runs with violations` : "axe-core: no violations on any page at 1440, 768 or 390px");
})();
