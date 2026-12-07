/* Load the single editable content source. Future text edits belong in data/content.json. */
window.PortfolioData={value:null,ready:fetch('data/content.json').then(r=>r.json()).then(d=>{window.PortfolioData.value=d;document.dispatchEvent(new Event('portfolio:data-ready'));return d})};
