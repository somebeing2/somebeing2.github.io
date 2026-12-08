/* Desktop book renderer: tactile bound folio pages with named chapter navigation and keyboard turning. */
(() => {
  const isBookMode = () =>
    window.innerWidth > 1024 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function render() {
    const d = window.PortfolioData.value;
    if (!d) return;
    document.querySelector('.legacy-anchors')?.remove();

    const root = document.getElementById('book');
    if (!isBookMode()) {
      root.innerHTML = '';
      return;
    }

    const chapters = window.PortfolioViews.getChapters(d);
    const resolved = window.PortfolioRouter.resolve();
    const idx = Math.max(0, chapters.findIndex((c) => c.id === resolved.page));
    const ch = chapters[idx];
    const prev = idx > 0 ? chapters[idx - 1] : null;
    const next = idx < chapters.length - 1 ? chapters[idx + 1] : null;

    window.PortfolioRouter.syncNav(ch.id);

    const inner = ch.isCover
      ? ch.render()
      : `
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
      `;

    root.innerHTML = `
      <article class="book-folio ${ch.isCover ? 'cover-folio' : ''}" id="${ch.id}">
        ${inner}
        <footer class="folio-footer" aria-label="Chapter navigation">
          ${prev ? `<button class="folio-turn" type="button" data-go="${prev.id}">&larr; ${prev.shortTitle}</button>` : '<span></span>'}
          <span class="folio-num">${String(idx + 1).padStart(2, '0')} / ${String(chapters.length).padStart(2, '0')}</span>
          ${next ? `<button class="folio-turn folio-turn-next" type="button" data-go="${next.id}">${next.shortTitle} &rarr;</button>` : '<span></span>'}
        </footer>
      </article>
    `;

    root.querySelectorAll('[data-go]').forEach((btn) => {
      btn.onclick = () => {
        window.PortfolioRouter.go(btn.dataset.go);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    });

    window.PortfolioViews.bindShelfControls(root);

    if (resolved.anchor) {
      const target = root.querySelector(`#${CSS.escape(resolved.anchor)}`);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }

  document.addEventListener('portfolio:data-ready', render);
  document.addEventListener('portfolio-layout-change', render);
  window.addEventListener('hashchange', render);
  window.addEventListener('keydown', (e) => {
    if (!isBookMode()) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    const prev = document.querySelector('.folio-turn:not(.folio-turn-next)');
    const next = document.querySelector('.folio-turn-next');
    if (e.key === 'ArrowRight' && next) next.click();
    if (e.key === 'ArrowLeft' && prev) prev.click();
  });
})();
