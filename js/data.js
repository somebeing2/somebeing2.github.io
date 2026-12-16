/* Load data/content.json and build shared semantic views for both desktop book mode and mobile scroll mode. */
(() => {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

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

  const renderWork = (d) => {
    const w = d.work;
    const f = w.featured;
    const sp = w.sideProject;
    return `
      <article class="featured-case" id="${esc(f.id)}">
        <div class="featured-head">
          <div>
            <span class="eyebrow">${esc(f.kicker)}</span>
            <h3>${esc(f.title)}</h3>
            <p class="case-subtitle">${esc(f.subtitle)}</p>
          </div>
          <span class="pill-badge">${esc(f.status)}</span>
        </div>
        <div class="metrics-strip">
          ${f.metrics.map((m) => `
            <div class="metric-box">
              <strong>${esc(m.value)}</strong>
              <span>${esc(m.label)}</span>
            </div>
          `).join('')}
        </div>
        <div class="case-grid">
          ${f.blocks.map((b) => `
            <section class="case-block">
              <h4>${esc(b.title)}</h4>
              <p>${esc(b.body)}</p>
            </section>
          `).join('')}
        </div>
      </article>

      <div class="projects-stack">
        ${w.projects.map((p) => `
          <article class="project-card" id="${esc(p.id)}">
            <div class="project-top">
              <span class="project-kicker">${esc(p.index)} / ${esc(p.category)}</span>
              <div class="tag-row">${p.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
            </div>
            <h3>${esc(p.title)}</h3>
            <p class="project-tagline">${esc(p.tagline)}</p>
            ${p.badge ? `<div class="project-badge">${esc(p.badge)}</div>` : ''}
            <p class="project-summary">${esc(p.summary)}</p>
            ${p.highlights ? `<ul class="project-highlights">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
            ${p.disclaimer ? `<p class="project-disclaimer">${esc(p.disclaimer)}</p>` : ''}
            ${p.detailsHtml ? `
              <details class="editorial-details">
                <summary>${esc(p.detailsSummary)}</summary>
                <div class="detail-body">${p.detailsHtml}</div>
              </details>
            ` : ''}
            <div class="project-links">
              ${p.links.map((l) => `<a class="inline-link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} <span aria-hidden="true">&#8599;</span></a>`).join('')}
            </div>
          </article>
        `).join('')}
      </div>

      <aside class="side-project-bar" aria-label="Side project">
        <div class="side-project-copy">
          <span class="eyebrow">${esc(sp.label)}</span>
          <h3>${esc(sp.title)}</h3>
          <p>${esc(sp.description)}</p>
        </div>
        <div class="side-project-actions">
          <a class="button button-quiet" href="${esc(sp.url)}" target="_blank" rel="noopener noreferrer">${esc(sp.cta)} <span aria-hidden="true">&#8599;</span></a>
          <a class="button button-quiet" href="${esc(w.githubUrl)}" target="_blank" rel="noopener noreferrer">All on GitHub <span aria-hidden="true">&#8599;</span></a>
        </div>
      </aside>
    `;
  };

  const renderExperience = (d) => d.experience.groups.map((g) => `
    <section class="exp-group">
      <h3 class="group-heading">${esc(g.title)}</h3>
      <div class="exp-list">
        ${g.items.map((item) => `
          <article class="exp-card">
            <div class="exp-meta">
              <span class="exp-date">${esc(item.date)}</span>
              <span class="pill-badge">${esc(item.type)}</span>
              ${item.ongoing ? '<span class="pill-badge pill-ongoing">Ongoing</span>' : ''}
            </div>
            <h3>${esc(item.role)}</h3>
            <p class="exp-org">${esc(item.org)}</p>
            ${item.progression ? `<p class="exp-progression">${esc(item.progression)}</p>` : ''}
            ${item.summary ? `<p class="exp-summary">${esc(item.summary)}</p>` : ''}
            ${item.bullets ? `<ul class="exp-bullets">${item.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
            ${item.teaching ? `
              <div class="teaching-box">
                <h4>Teaching & Workshops</h4>
                <p>${esc(item.teaching.text)}</p>
                <a class="inline-link" href="${esc(item.teaching.linkUrl)}" target="_blank" rel="noopener noreferrer">${esc(item.teaching.linkLabel)} <span aria-hidden="true">&#8599;</span></a>
              </div>
            ` : ''}
          </article>
        `).join('')}
      </div>
    </section>
  `).join('');

  const renderEducation = (d) => {
    const ed = d.education;
    return `
      <div class="edu-grid">
        ${ed.degrees.map((deg) => `
          <article class="edu-card">
            <div class="edu-card-top">
              <span class="edu-period">${esc(deg.period)}</span>
              ${deg.ongoing ? '<span class="pill-badge pill-ongoing">In progress</span>' : ''}
            </div>
            <h3>${esc(deg.title)}</h3>
            <p class="edu-inst">${esc(deg.institution)}</p>
            ${deg.links ? `<div class="card-links">${deg.links.map((l) => `<a class="inline-link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} <span aria-hidden="true">&#8599;</span></a>`).join('')}</div>` : ''}
          </article>
        `).join('')}
      </div>
      <section class="certs-section" id="professional-learning">
        <div class="certs-head">
          <h3>Certifications & Professional Learning</h3>
          <span class="certs-note">Ordered by rigour & selectivity</span>
        </div>
        <div class="cert-grid">
          ${ed.certifications.map((c) => `
            <article class="cert-card">
              <div class="edu-card-top">
                <span class="cert-meta">${esc(c.meta)}</span>
                ${c.ongoing ? '<span class="pill-badge pill-ongoing">Ongoing</span>' : ''}
              </div>
              <h4>${esc(c.title)}</h4>
              <p class="cert-issuer">${esc(c.issuer)}</p>
              <p class="cert-detail">${esc(c.detail)}</p>
              ${c.links ? `<div class="card-links">${c.links.map((l) => `<a class="inline-link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} <span aria-hidden="true">&#8599;</span></a>`).join('')}</div>` : ''}
            </article>
          `).join('')}
        </div>
      </section>
    `;
  };

  const renderRecognition = (d) => {
    const r = d.recognition;
    const comp = r.competitions;
    return `
      <div class="rec-grid">
        ${r.highlights.map((h, i) => `
          <article class="rec-card ${i === 0 ? 'rec-card-primary' : ''}">
            <span class="rec-num">${esc(h.number)}</span>
            <h3>${esc(h.title)}</h3>
            <p class="rec-lead">${esc(h.lead)}</p>
            <p class="rec-body">${esc(h.body)}</p>
            ${h.links ? `<div class="card-links">${h.links.map((l) => `<a class="inline-link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} <span aria-hidden="true">&#8599;</span></a>`).join('')}</div>` : ''}
          </article>
        `).join('')}
      </div>

      <section class="comp-section" aria-label="Competition record">
        <div class="comp-header">
          <div>
            <h3>Competition Record</h3>
            <p class="comp-institutions">Across premier institutions including ${esc(comp.institutions)}.</p>
          </div>
          <div class="comp-tally">
            <div><strong>${esc(comp.top3)}</strong><span>Top-3 Finishes</span></div>
            <div><strong>${esc(comp.finalists)}</strong><span>Finalist Positions</span></div>
          </div>
        </div>

        <div class="comp-spotlight">
          <div class="comp-spotlight-top">
            <span class="eyebrow">${esc(comp.spotlight.badge)}</span>
            <span class="pill-badge">${esc(comp.spotlight.rank)}</span>
          </div>
          <h4>${esc(comp.spotlight.title)}</h4>
          <p>${esc(comp.spotlight.detail)}</p>
        </div>

        <ul class="results-ledger" aria-label="Selected competition results">
          ${comp.results.map((res) => `
            <li>
              <span class="result-rank">${esc(res.rank)}</span>
              <div>
                <span class="result-event">${esc(res.event)}</span>
                <span class="result-context">${esc(res.context)}</span>
              </div>
            </li>
          `).join('')}
        </ul>
      </section>
    `;
  };

  const renderShelf = (d) => {
    const sh = d.shelf;
    const allItems = [
      ...sh.books.map((b) => ({ title: b[0], type: 'Book', key: 'books', url: b[2] })),
      ...sh.articles.map((a) => Array.isArray(a) ? { title: a[0], type: 'Article', key: 'articles', url: a[1] } : { title: a, type: 'Article', key: 'articles' }),
      ...sh.others.map((o) => ({ title: o[0], type: 'Other', key: 'others' }))
    ];
    return `
      <section class="shelf-block" aria-label="Books that influenced me most">
        <div class="shelf-heading">
          <h3>Books That Influenced Me Most</h3>
          <span>${sh.influenced.length} Core Volumes</span>
        </div>
        <div class="bookshelf-case">
          <ul class="bookshelf-row">
            ${sh.influenced.map((b, i) => `
              <li class="book-volume">
                <span class="book-volume-num">0${i + 1}</span>
                <strong class="book-volume-title">${b[2] ? `<a href="${esc(b[2])}" target="_blank" rel="noopener">${esc(b[0])}</a>` : esc(b[0])}</strong>
              </li>
            `).join('')}
          </ul>
          <div class="shelf-plank" aria-hidden="true"></div>
        </div>
      </section>

      <section class="shelf-block" aria-label="Selected books and articles">
        <div class="shelf-heading">
          <h3>Selected Reading</h3>
          <span>Books & Articles</span>
        </div>
        <ul class="reading-grid">
          ${sh.selectedReading.map((item) => `
            <li class="reading-card">
              <strong>${esc(item.title)}</strong>
              <span class="reading-type">${esc(item.type)}</span>
            </li>
          `).join('')}
        </ul>
      </section>

      <details class="library-drawer">
        <summary>
          <span>Complete Library (${allItems.length} titles)</span>
          <span>Expand &#9662;</span>
        </summary>
        <div class="library-inner" data-library>
          <div class="library-controls">
            <div class="library-tabs" role="tablist" aria-label="Filter library by type">
              <button class="library-tab is-active" type="button" data-filter="all">All (${allItems.length})</button>
              <button class="library-tab" type="button" data-filter="books">Books (${sh.books.length})</button>
              <button class="library-tab" type="button" data-filter="articles">Articles (${sh.articles.length})</button>
              <button class="library-tab" type="button" data-filter="others">Other (${sh.others.length})</button>
            </div>
            <input class="library-filter" type="search" placeholder="Filter titles..." aria-label="Filter library titles">
          </div>
          <ul class="library-list">
            ${allItems.map((item) => `
              <li data-kind="${item.key}" data-title="${esc(item.title.toLowerCase())}">
                <span>${item.url ? `<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.title)}</a>` : esc(item.title)}</span>
                <small>${esc(item.type)}</small>
              </li>
            `).join('')}
          </ul>
        </div>
      </details>
    `;
  };

  const bindShelfControls = (root) => {
    const lib = root.querySelector('[data-library]');
    if (!lib) return;
    let activeKind = 'all';
    const tabs = [...lib.querySelectorAll('.library-tab')];
    const input = lib.querySelector('.library-filter');
    const items = [...lib.querySelectorAll('.library-list li')];
    const apply = () => {
      const q = (input.value || '').trim().toLowerCase();
      items.forEach((li) => {
        const matchKind = activeKind === 'all' || li.dataset.kind === activeKind;
        const matchText = !q || li.dataset.title.includes(q);
        li.hidden = !(matchKind && matchText);
      });
    };
    tabs.forEach((tab) => {
      tab.onclick = () => {
        activeKind = tab.dataset.filter;
        tabs.forEach((t) => t.classList.toggle('is-active', t === tab));
        apply();
      };
    });
    input.oninput = apply;
  };

  const getChapters = (d) => [
    {
      id: 'home',
      folio: 'Cover',
      number: '',
      shortTitle: 'Cover',
      title: d.profile.title,
      lead: '',
      isCover: true,
      render: () => renderCover(d)
    },
    {
      id: 'preface',
      folio: '01',
      number: '01',
      shortTitle: 'Preface',
      title: 'Preface',
      lead: d.preface.headline,
      render: () => renderPreface(d)
    },
    {
      id: 'work',
      folio: '02',
      number: '02',
      shortTitle: 'Work',
      title: 'Selected Work',
      lead: d.work.intro,
      render: () => renderWork(d)
    },
    {
      id: 'experience',
      folio: '03',
      number: '03',
      shortTitle: 'Experience',
      title: 'Experience & Leadership',
      lead: 'Community leadership, applied AI in banking, analytics internships, and research fellowships.',
      render: () => renderExperience(d)
    },
    {
      id: 'education',
      folio: '04',
      number: '04',
      shortTitle: 'Education',
      title: 'Education & Credentials',
      lead: 'Academic degrees and selective professional credentials.',
      render: () => renderEducation(d)
    },
    {
      id: 'recognition',
      folio: '05',
      number: '05',
      shortTitle: 'Recognition',
      title: 'Recognition & Competitions',
      lead: 'Global rankings, national competition podiums, and youth fellowships.',
      render: () => renderRecognition(d)
    },
    {
      id: 'shelf',
      folio: '06',
      number: '06',
      shortTitle: 'Bookshelf',
      title: 'The Bookshelf',
      lead: 'Core influences first, followed by selected books and articles, and the complete finished library.',
      render: () => renderShelf(d)
    }
  ];

  window.PortfolioViews = { getChapters, bindShelfControls };
  window.PortfolioData = {
    value: null,
    ready: fetch('data/content.json?v=20261208a')
      .then((r) => r.json())
      .then((d) => {
        window.PortfolioData.value = d;
        document.dispatchEvent(new Event('portfolio:data-ready'));
        return d;
      })
  };
})();
