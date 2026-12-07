/* Hash routing keeps old anchors working while adding book chapter deep links. */
window.PortfolioRouter={current(){return location.hash.replace('#','')||'home'},go(id){if(location.hash!==`#${id}`)location.hash=id},chapterFor(id){const d=PortfolioData.value||{};const c=(d.chapters||[]).find(x=>x.id===id);return c?c.number:null}};
