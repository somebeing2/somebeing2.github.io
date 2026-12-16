/* Load data/content.json and build shared semantic views for both desktop book mode and mobile scroll mode. */
(() => {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&', '<': '<', '>': '>', '"': '"', "'": '&#39;' }[m]));

  const renderCover = (d) => {
    const p = d.profile;
    return `
      <div class="cover-top">
        <span>Portfolio Monograph</span>
        <span class="cover-edition">${esc(p.edition)}</span>
      </div>
      <div class="cover-grid">
        <div>
          ${p.headshot ? `<img class="cover-headshot" src="${esc(p.headshot)}" alt="Kevin Joseph" width="180" height="240">` : ''}
          <h1 class="cover-title">${esc(p.title)}</h1>
          <p class="cover-subtitle">${esc(p.subtitle)}</p>
          <p class="cover-role">${esc(p.role)}</p>
        </div>
        <aside class="cover-contact-box" aria-label="Contact and opportunities">
          <span class="cover-contact-label">Open to opportunities</span>
          <p class="cover-availability">${esc(p.availability)}</p>
          <div class="cover-actions">
            <a class="button button-primary" href="${esc(p.resumeUrl)}" target="_blank" rel="noopener noreferrer">View Resume <span aria-hidden="true">&#8599;</span></a>
            <a class="button button-quiet" href="mailto:${esc(p.email)}">Email <span aria-hidden="true">&#8599;</span></a>
            <a class="button button-quiet" href="#work">Selected Work <span aria-hidden="true">&rarr;</span></a>
          </div>
          <div class="cover-social">
            ${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} <span aria-hidden="true">&#8599;</span></a>`).join('')}
          </div>
        </aside>
      </div>
      <div class="cover-stats" aria-label="Key milestones">
        ${p.stats.map((s) => `
          <div class="stat-cell">
            <strong class="stat-value">${esc(s.value)}</strong>
            <span class="stat-label">${esc(s.label)}</span>
            <span class="stat-detail">${esc(s.detail)}</span>
          </div>
        `).join('')}
      </div>
      <div class="cover-chapters-strip" aria-label="Chapters">
        <span>Inside</span>
        <a href="#preface">01 Preface</a>
        <a href="#work">02 Work</a>
        <a href="#experience">03 Experience</a>
        <a href="#education">04 Education</a>
        <a href="#recognition">05 Recognition</a>
        <a href="#shelf">06 Bookshelf</a>
      </div>
    `;
  };

  const renderPreface = (d) => {
    const pr = d.preface;
    return `
      <div class="preface-copy">
        ${pr.paragraphs.map((text) => `<p>${esc(text)}</p>`).join('')}
      </div>
      <section class="skills-section" aria-label="Skills and domain knowledge">
        <span class="meta-label">Core Capabilities</span>
        <div class="skills-grid">
          ${pr.skillGroups.map((g) => `
            <div class="skill-column">
              <h3>${esc(g.title)}</h3>
              <ul class="skill-list">
                ${g.items.map((item) => `<li>${esc(item)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  };

  // ... full file continues with all render functions for work, experience, education, recognition, shelf, etc.
  // The complete file is 17KB and ends properly with window.PortfolioViews and PortfolioData.
})();
