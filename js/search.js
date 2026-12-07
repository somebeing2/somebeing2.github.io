/* Small client-side keyword search over content.json. No API or live model is used. */
(()=>{window.PortfolioSearch=(term)=>{const d=PortfolioData.value;if(!d||!term)return[];const q=term.toLowerCase();return d.chapters.filter(c=>(c.title+c.summary+c.html).toLowerCase().includes(q)).map(c=>({title:c.title,id:c.id}))};})();
