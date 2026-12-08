/* Route hash navigation and preserve legacy section/project anchor compatibility. */
(() => {
  const ROUTE_MAP = {
    '': { page: 'home' },
    'home': { page: 'home' },
    'contents': { page: 'home' },
    'contact': { page: 'home' },
    'preface': { page: 'preface' },
    'about': { page: 'preface' },
    'outside-work': { page: 'preface' },
    'work': { page: 'work' },
    'chapter-1': { page: 'work', anchor: 'sql-studio' },
    'chapter-2': { page: 'work', anchor: 'finsight-project' },
    'chapter-3': { page: 'work', anchor: 'architect-project' },
    'chapter-4': { page: 'work', anchor: 'paytm-project' },
    'chapter-5': { page: 'work', anchor: 'aurora-project' },
    'sql-studio': { page: 'work', anchor: 'sql-studio' },
    'finsight-project': { page: 'work', anchor: 'finsight-project' },
    'architect-project': { page: 'work', anchor: 'architect-project' },
    'paytm-project': { page: 'work', anchor: 'paytm-project' },
    'aurora-project': { page: 'work', anchor: 'aurora-project' },
    'experience': { page: 'experience' },
    'chapter-6': { page: 'experience' },
    'education': { page: 'education' },
    'chapter-7': { page: 'education' },
    'professional-learning': { page: 'education', anchor: 'professional-learning' },
    'recognition': { page: 'recognition' },
    'chapter-8': { page: 'recognition' },
    'additional-recognition': { page: 'recognition' },
    'shelf': { page: 'shelf' }
  };

  window.PortfolioRouter = {
    raw() {
      return location.hash.replace('#', '') || 'home';
    },
    resolve(hash) {
      const key = (hash ?? this.raw()).replace('#', '');
      return ROUTE_MAP[key] || { page: 'home' };
    },
    current() {
      return this.resolve().page;
    },
    go(id) {
      if (location.hash !== `#${id}`) {
        location.hash = id;
      } else {
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      }
    },
    syncNav(activeId) {
      document.querySelectorAll('#nav a[data-route]').forEach((a) => {
        a.classList.toggle('is-active', a.dataset.route === activeId);
      });
    }
  };
})();
