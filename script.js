// Renders PORTFOLIO_DATA (from data.js) into the page.
// You shouldn't need to edit this file — edit data.js instead.

(function () {
  const d = window.PORTFOLIO_DATA;
  if (!d) return;

  document.title = d.name + " — Portfolio";
  const heroName = document.getElementById("hero-name");
  const heroTagline = document.getElementById("hero-tagline");
  const aboutText = document.getElementById("about-text");
  if (heroName) heroName.textContent = d.name;
  if (heroTagline) heroTagline.textContent = d.tagline;
  if (aboutText) aboutText.textContent = d.about;

  // Contact links
  const contactWrap = document.getElementById("contact-links");
  if (contactWrap && Array.isArray(d.contact)) {
    contactWrap.innerHTML = "";
    d.contact.forEach((c) => {
      const a = document.createElement("a");
      a.className = "contact-link";
      a.href = c.href;
      a.textContent = c.label + " — " + c.value;
      if (c.href && c.href.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      contactWrap.appendChild(a);
    });
  }

  // Project rows
  const list = document.getElementById("project-list");
  if (list && Array.isArray(d.projects)) {
    list.innerHTML = "";
    d.projects.forEach((p, i) => {
      const row = document.createElement("div");
      row.className = "project-row";
      row.tabIndex = 0;

      const idx = String(i + 1).padStart(2, "0");

      const toolTags = (p.tools || [])
        .map((t) => `<span class="tool-tag">${escapeHtml(t)}</span>`)
        .join("");

      const artifactLinks = (p.links || [])
        .map((l) => {
          const external = l.href && l.href.startsWith("http");
          return `<a class="artifact-link" href="${l.href}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(l.label)}</a>`;
        })
        .join("");

      row.innerHTML = `
        <div class="row-head">
          <span class="row-index">${idx}</span>
          <div>
            <span class="row-title">${escapeHtml(p.title)}</span>
            <p class="row-tagline">${escapeHtml(p.tagline || "")}</p>
          </div>
          <span class="row-toggle">expand ▾</span>
        </div>
        <div class="row-detail">
          <p class="row-summary">${escapeHtml(p.summary || "")}</p>
          ${p.team ? `<p class="row-team"><strong>Team:</strong> ${escapeHtml(p.team)}</p>` : ""}
          ${p.myContribution ? `<p class="row-team"><strong>My role:</strong> ${escapeHtml(p.myContribution)}</p>` : ""}
          <div class="tool-tags">${toolTags}</div>
          <div class="artifact-links">${artifactLinks}</div>
        </div>
      `;

      const toggle = () => {
        row.classList.toggle("open");
        const t = row.querySelector(".row-toggle");
        t.textContent = row.classList.contains("open") ? "collapse ▴" : "expand ▾";
      };

      row.addEventListener("click", (e) => {
        // don't toggle when clicking an actual link inside the row
        if (e.target.closest("a")) return;
        toggle();
      });
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });

      list.appendChild(row);
    });
  }

  function escapeHtml(str) {
    if (!str) return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
})();
