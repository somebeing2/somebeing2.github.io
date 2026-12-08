/* Client-side keyword search over content.json. */
(() => {
  window.PortfolioSearch = (term) => {
    const d = window.PortfolioData.value;
    if (!d || !term) return [];
    const q = term.toLowerCase();
    const chapters = window.PortfolioViews.getChapters(d);
    return chapters
      .filter((c) => (c.title + ' ' + c.lead + ' ' + c.render()).toLowerCase().includes(q))
      .map((c) => ({ title: c.title, id: c.id }));
  };
})();
