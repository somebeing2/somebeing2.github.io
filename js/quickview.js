/* One-click recruiter snapshot dialog. */
(() => {
  document.addEventListener('portfolio:data-ready', () => {
    const panel = document.getElementById('quickview');
    const toggle = document.getElementById('quickToggle');
    if (!panel || !toggle) return;

    const close = () => {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    };

    const open = () => {
      const d = window.PortfolioData.value;
      const p = d.profile;
      panel.innerHTML = `
        <div class="quickview-top">
          <h2>Quick view</h2>
          <button class="quickview-close" type="button" id="quickClose" aria-label="Close quick view">Close</button>
        </div>
        <p class="quickview-role">${p.role}</p>
        <div class="quickview-grid">
          <div><strong>25.9% → 83.0%</strong><small>SQL Studio accuracy</small></div>
          <div><strong>#10 Global</strong><small>3.5M+ Unstop users</small></div>
          <div><strong>21 / 58</strong><small>Top-3 / Finalists</small></div>
        </div>
        <span class="meta-label">Core Stack</span>
        <p class="quickview-skills">Python, SQL, R, Power BI, Tableau, MS Excel, Data Science, Business Analytics, Data Engineering, Applied &amp; Generative AI, RAG and LLM Evaluation.</p>
        <div class="project-links">
          <a class="inline-link" href="${p.resumeUrl}" target="_blank" rel="noopener noreferrer">Resume &#8599;</a>
          <a class="inline-link" href="mailto:${p.email}">Email &#8599;</a>
          <a class="inline-link" href="https://github.com/somebeing2" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>
          <a class="inline-link" href="https://www.linkedin.com/in/kevin-joseph-in/" target="_blank" rel="noopener noreferrer">LinkedIn &#8599;</a>
        </div>
      `;
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      panel.querySelector('#quickClose').onclick = close;
    };

    toggle.onclick = () => (panel.hidden ? open() : close());
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) close();
    });
    document.addEventListener('click', (e) => {
      if (!panel.hidden && !panel.contains(e.target) && e.target !== toggle) close();
    });
  });
})();
