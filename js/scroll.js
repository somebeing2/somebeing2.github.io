/* Mobile and reduced-motion vertical scroll layout starting with the Cover and Contact hero. */
(() => {
  let lastScrollMode = null;

  function render() {
    const d = window.PortfolioData.value;
    if (!d) return;
    document.querySelector('.legacy-anchors')?.remove();

    const bookMode =
      window.innerWidth > 1024 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollMode = !bookMode;

    document.body.classList.toggle('book-mode', bookMode);
    document.body.classList.toggle('scroll-mode', scrollMode);

    if (lastScrollMode !== scrollMode) {
      lastScrollMode = scrollMode;
      document.dispatchEvent(new Event('portfolio-layout-change'));
    }

    const out = document.getElementById('scroll-content');
    if (!scrollMode) {
      out.innerHTML = '';
      return;
    }

    const chapters = window.PortfolioViews.getChapters(d);
    const jumpLinks = chapters.map((c) => `<a href="#${c.id}">${c.shortTitle}</a>`).join('');

    out.innerHTML = `
      <nav class="scroll-menu" aria-label="Section menu">${jumpLinks}</nav>
      ${chapters.map((ch) => `
        <section class="scroll-section ${ch.isCover ? 'cover-folio' : ''}" id="${ch.id}">
          ${ch.isCover ? ch.render() : `
            <div class="running-head">
              <span>Chapter ${ch.number}</span>
              <span>${ch.shortTitle}</span>
            </div>
            <header class="chapter-masthead">
              <span class="chapter-index">${ch.number}</span>
              <div>
                <h2>${ch.title}</h2>
                ${ch.lead ? `<p class="chapter-lead">${ch.lead}</p>` : ''}
              </div>
            </header>
            <div class="chapter-body">${ch.render()}</div>
          `}
        </section>
      `).join('')}
    `;

    window.PortfolioViews.bindShelfControls(out);
    scrollToCurrent();
  }

  function scrollToCurrent() {
    const out = document.getElementById('scroll-content');
    if (!out || !document.body.classList.contains('scroll-mode')) return;
    const resolved = window.PortfolioRouter.resolve();
    window.PortfolioRouter.syncNav(resolved.page);
    const targetId = resolved.anchor || resolved.page;
    if (!targetId || targetId === 'home') return;
    const target = out.querySelector(`#${CSS.escape(targetId)}`);
    if (target) {
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }

  document.addEventListener('portfolio:data-ready', render);
  window.addEventListener('resize', render);
  window.addEventListener('hashchange', scrollToCurrent);
})();
