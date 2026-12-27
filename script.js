/* Progressive enhancement for the static portfolio. Content remains readable without JS. */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const nav = document.getElementById("nav");
  const menu = document.getElementById("menuToggle");
  const closeMenu = () => {
    if (!nav || !menu) return;
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.textContent = "Menu";
    document.getElementById("navBackdrop")?.remove();
  };
  const openMenu = () => {
    if (!nav || !menu) return;
    nav.classList.add("open");
    menu.setAttribute("aria-expanded", "true");
    menu.textContent = "Close";
    if (!document.getElementById("navBackdrop")) {
      const backdrop = document.createElement("button");
      backdrop.id = "navBackdrop";
      backdrop.className = "nav-backdrop";
      backdrop.type = "button";
      backdrop.setAttribute("aria-label", "Close navigation");
      backdrop.addEventListener("click", closeMenu);
      document.body.appendChild(backdrop);
    }
  };
  if (nav && menu) {
    menu.addEventListener("click", () => {
      if (nav.classList.contains("open")) closeMenu();
      else openMenu();
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  const ASK_BASE = "Read https://somebeing2.github.io/agents.md and assess whether Kevin Joseph fits the role or problem I describe. Be direct and honest. Call out what he has built that transfers, what he has not done yet, and 2-3 interview questions.";
  const askProblem = document.getElementById("askProblem");
  const askPreview = document.getElementById("askPreview");
  const askChatGPT = document.getElementById("askChatGPT");
  const askClaude = document.getElementById("askClaude");
  const askGrok = document.getElementById("askGrok");
  const copyAsk = document.getElementById("copyAskPrompt");
  const buildAskPrompt = () => {
    const extra = (askProblem?.value || "").trim();
    return extra ? `${ASK_BASE}\n\nRole or problem:\n${extra}` : ASK_BASE;
  };
  const syncAskPrompt = () => {
    const prompt = buildAskPrompt();
    if (askPreview) askPreview.textContent = prompt;
    const encoded = encodeURIComponent(prompt);
    if (askChatGPT) askChatGPT.href = `https://chatgpt.com/?q=${encoded}`;
    if (askClaude) askClaude.href = `https://claude.ai/new?q=${encoded}`;
    if (askGrok) askGrok.href = `https://grok.com/?q=${encoded}`;
  };
  if (askProblem) {
    askProblem.addEventListener("input", syncAskPrompt);
    syncAskPrompt();
  }
  if (copyAsk) {
    copyAsk.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(buildAskPrompt());
        copyAsk.textContent = "Copied";
        setTimeout(() => {
          copyAsk.textContent = "Copy prompt";
        }, 1600);
      } catch (err) {
        copyAsk.textContent = "Copy failed";
      }
    });
  }

  const copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied";
        setTimeout(() => {
          copyBtn.textContent = "Copy email";
        }, 1600);
      } catch (err) {
        copyBtn.textContent = email;
      }
    });
  }

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll("#nav a[data-section]")];
  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.section === id);
      });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );
    sections.forEach((section) => observer.observe(section));
  }

  const library = document.querySelector("[data-library]");
  if (library) {
    const tabs = [...library.querySelectorAll(".library-tab")];
    const input = library.querySelector(".library-filter");
    const items = [...library.querySelectorAll(".library-list li")];
    let kind = "all";
    const apply = () => {
      const query = (input.value || "").trim().toLowerCase();
      items.forEach((item) => {
        const matchKind = kind === "all" || item.dataset.kind === kind;
        const matchText = !query || (item.dataset.title || "").includes(query);
        item.hidden = !(matchKind && matchText);
      });
    };
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        kind = tab.dataset.filter;
        tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
        apply();
      });
    });
    input.addEventListener("input", apply);
  }

  const skip = document.querySelector(".skip-link");
  if (skip) {
    skip.addEventListener("click", () => {
      document.getElementById("main-content")?.focus();
    });
  }

  const SQL_DEMOS = {
    tables: {
      sql: "SELECT table_name, column_count\nFROM validated_catalog\nWHERE table_count = 168;",
      check: "Execution check: catalog lookup is grounded in the 168 validated tables."
    },
    joins: {
      sql: "SELECT left_table, right_table, join_key\nFROM join_relationships\nWHERE relationship_count = 35;",
      check: "Execution check: join logic is taken from the documented 35 join relationships."
    },
    decode: {
      sql: "SELECT column_name, decode_value, decode_label\nFROM decode_mappings\nWHERE mapping_count = 6284;",
      check: "Execution check: coded columns are clarified through the 6,284 decode mappings."
    }
  };

  const sqlSandbox = document.getElementById("sqlSandbox");
  if (sqlSandbox) {
    const chips = [...sqlSandbox.querySelectorAll("[data-sql-query]")];
    const stages = [...sqlSandbox.querySelectorAll("[data-stage]")];
    const rows = [...sqlSandbox.querySelectorAll("[data-match]")];
    const output = document.getElementById("sqlOutput");
    const check = document.getElementById("sqlCheck");
    const run = (key) => {
      const demo = SQL_DEMOS[key];
      chips.forEach((chip) => chip.classList.toggle("is-active", chip.dataset.sqlQuery === key));
      rows.forEach((row) => row.classList.toggle("is-match", row.dataset.match.split(" ").includes(key)));
      stages.forEach((stage) => stage.classList.remove("is-active"));
      const sequence = reduceMotion ? stages : stages;
      sequence.forEach((stage, index) => {
        const delay = reduceMotion ? 0 : index * 280;
        setTimeout(() => {
          stages.forEach((item) => item.classList.toggle("is-active", item === stage));
          if (stage.dataset.stage === "sql" && output) {
            output.innerHTML = `<code>${demo.sql}</code>`;
          }
          if (stage.dataset.stage === "check" && check) {
            check.textContent = demo.check;
          }
        }, delay);
      });
    };
    chips.forEach((chip) => chip.addEventListener("click", () => run(chip.dataset.sqlQuery)));
    run("tables");
  }

  const FS_DEMOS = {
    report: {
      bm25: "0.74", dense: "0.86", rrf: "0.90",
      cites: [
        { label: "Annual report · p. 42", text: "Illustrative excerpt: the annual-report passage on credit risk is returned with a page-level citation." },
        { label: "Annual report · p. 87", text: "Illustrative excerpt: a second annual-report page is kept as supporting context for the same question." }
      ]
    },
    rbi: {
      bm25: "0.88", dense: "0.71", rrf: "0.91",
      cites: [
        { label: "RBI circular · p. 3", text: "Illustrative excerpt: the matching RBI circular passage is cited to the source page." },
        { label: "RBI circular · p. 6", text: "Illustrative excerpt: a neighboring circular page remains available if the first match is incomplete." }
      ]
    },
    figure: {
      bm25: "0.93", dense: "0.68", rrf: "0.92",
      cites: [
        { label: "Annual report · p. 114", text: "Illustrative excerpt: BM25 keeps the exact reported figure attached to its source page." },
        { label: "Annual report · p. 115", text: "Illustrative excerpt: the following page is retained so the figure can be checked in context." }
      ]
    }
  };

  const fsSandbox = document.getElementById("finsightSandbox");
  if (fsSandbox) {
    const chips = [...fsSandbox.querySelectorAll("[data-fs-query]")];
    const meters = {
      bm25: fsSandbox.querySelector('[data-meter="bm25"]'),
      dense: fsSandbox.querySelector('[data-meter="dense"]'),
      rrf: fsSandbox.querySelector('[data-meter="rrf"]')
    };
    const citeRow = document.getElementById("citeRow");
    const preview = document.getElementById("citePreview");
    const showCite = (demo, index) => {
      const cite = demo.cites[index];
      [...citeRow.querySelectorAll(".cite-chip")].forEach((chip, i) => {
        chip.classList.toggle("is-active", i === index);
      });
      if (preview) preview.textContent = cite.text;
    };
    const run = (key) => {
      const demo = FS_DEMOS[key];
      chips.forEach((chip) => chip.classList.toggle("is-active", chip.dataset.fsQuery === key));
      Object.entries(meters).forEach(([name, el]) => {
        if (!el) return;
        el.textContent = demo[name];
        const bar = el.parentElement.querySelector("i");
        if (bar) bar.style.setProperty("--w", `${Math.round(Number(demo[name]) * 100)}%`);
      });
      citeRow.innerHTML = demo.cites.map((cite, index) => (
        `<button class="cite-chip${index === 0 ? " is-active" : ""}" type="button" data-cite="${index}">${cite.label}</button>`
      )).join("");
      [...citeRow.querySelectorAll(".cite-chip")].forEach((chip) => {
        chip.addEventListener("click", () => showCite(demo, Number(chip.dataset.cite)));
      });
      showCite(demo, 0);
    };
    chips.forEach((chip) => chip.addEventListener("click", () => run(chip.dataset.fsQuery)));
    run("report");
  }

  const chart = document.getElementById("benchChart");
  if (chart && "IntersectionObserver" in window) {
    const chartObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) chart.classList.add("is-visible");
      });
    }, { threshold: 0.4 });
    chartObserver.observe(chart);
  } else if (chart) {
    chart.classList.add("is-visible");
  }

  document.querySelectorAll(".case, .project, .work-jump a, .role-card, .edu-card, .cert-card, .rec-card, .contact-panel, .sandbox").forEach((card) => {
    card.classList.add("spotlight");
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });

  const reveals = [...document.querySelectorAll(".section-head, .case, .project, .role-card, .edu-card, .cert-card, .rec-card, .sandbox, .contact-panel, .ask-panel, .side-bar")];
  const revealEl = (el) => {
    if (el) el.classList.add("is-in");
  };
  const revealTree = (root) => {
    if (!root) return;
    if (root.classList.contains("reveal")) revealEl(root);
    root.querySelectorAll(".reveal").forEach(revealEl);
  };
  const revealVisible = () => {
    document.querySelectorAll(".reveal:not(.is-in)").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) revealEl(el);
    });
  };
  const revealHash = () => {
    const id = (location.hash || "").replace("#", "");
    if (!id) {
      revealVisible();
      return;
    }
    const target = document.getElementById(id);
    const section = target ? (target.closest("section") || target) : null;
    revealTree(section);
    revealVisible();
  };
  reveals.forEach((el) => el.classList.add("reveal"));
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) revealEl(entry.target);
      });
    }, { threshold: 0, rootMargin: "120px 0px 120px 0px" });
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach(revealEl);
  }
  revealHash();
  window.addEventListener("hashchange", () => {
    revealHash();
    setTimeout(revealHash, 80);
  });
  window.addEventListener("load", revealHash);
  window.addEventListener("scroll", revealVisible, { passive: true });
  window.addEventListener("resize", revealVisible);

  const ambient = document.getElementById("ambientCanvas");
  if (ambient) {
    const ctx = ambient.getContext("2d");
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ambient.width = Math.floor(window.innerWidth * dpr);
      ambient.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      resize();
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      const g1 = ctx.createRadialGradient(w * 0.78, h * 0.12, 20, w * 0.78, h * 0.12, w * 0.42);
      g1.addColorStop(0, "rgba(124, 167, 196, 0.10)");
      g1.addColorStop(1, "rgba(124, 167, 196, 0)");
      const g2 = ctx.createRadialGradient(w * 0.18, h * 0.08, 10, w * 0.18, h * 0.08, w * 0.36);
      g2.addColorStop(0, "rgba(216, 179, 119, 0.08)");
      g2.addColorStop(1, "rgba(216, 179, 119, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);
    };
    draw();
    window.addEventListener("resize", draw);
  }

  const canvas = document.getElementById("schemaCanvas");
  const label = document.getElementById("clusterLabel");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const clusters = [
      { id: "schema", name: "Finacle Schema Graph", detail: "168 validated tables / 6,000 columns", color: "#d8b377", cx: -1.15, cy: 0.1, cz: 0.2 },
      { id: "rag", name: "Hybrid RAG Retrieval", detail: "BM25 + vector + page citations", color: "#7ca7c4", cx: 1.05, cy: -0.15, cz: -0.1 },
      { id: "wasm", name: "Browser-Native WASM", detail: "Architect IDE: Python, R, and SQL", color: "#c4a36a", cx: 0.05, cy: 0.95, cz: 0.35 }
    ];
    const nodes = [];
    clusters.forEach((cluster, clusterIndex) => {
      for (let i = 0; i < 9; i += 1) {
        const angle = (i / 9) * Math.PI * 2;
        nodes.push({
          cluster: clusterIndex,
          x: cluster.cx + Math.cos(angle) * 0.42,
          y: cluster.cy + Math.sin(angle) * 0.28,
          z: cluster.cz + Math.sin(angle * 1.7) * 0.22,
          r: i === 0 ? 5.2 : 2.6
        });
      }
    });
    const edges = [];
    clusters.forEach((_, clusterIndex) => {
      const group = nodes.map((node, index) => ({ node, index })).filter((item) => item.node.cluster === clusterIndex);
      group.forEach((item, i) => {
        edges.push([item.index, group[(i + 1) % group.length].index, clusterIndex]);
      });
    });
    edges.push([0, 9, 0], [9, 18, 1], [18, 0, 2]);

    let rotX = -0.28;
    let rotY = 0.55;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let hover = -1;
    let pulse = 0;

    const project = (node, w, h) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const x1 = node.x * cosY - node.z * sinY;
      const z1 = node.x * sinY + node.z * cosY;
      const y1 = node.y * cosX - z1 * sinX;
      const z2 = node.y * sinX + z1 * cosX;
      const scale = (Math.min(w, h) * 0.46) / (2.7 + z2);
      return { x: w / 2 + x1 * scale, y: h / 2 + y1 * scale, z: z2, scale };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const projected = nodes.map((node) => project(node, w, h));
      edges.forEach(([a, b, clusterIndex], edgeIndex) => {
        const pa = projected[a];
        const pb = projected[b];
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = clusterIndex === 1 ? "rgba(124, 167, 196, 0.38)" : "rgba(216, 179, 119, 0.34)";
        ctx.lineWidth = 1;
        ctx.stroke();
        if (!reduceMotion) {
          const t = (pulse + edgeIndex * 0.13) % 1;
          const px = pa.x + (pb.x - pa.x) * t;
          const py = pa.y + (pb.y - pa.y) * t;
          ctx.beginPath();
          ctx.arc(px, py, 2.1, 0, Math.PI * 2);
          ctx.fillStyle = clusterIndex === 1 ? "#7ca7c4" : "#d8b377";
          ctx.fill();
        }
      });
      projected
        .map((point, index) => ({ point, index }))
        .sort((a, b) => a.point.z - b.point.z)
        .forEach(({ point, index }) => {
          const node = nodes[index];
          const cluster = clusters[node.cluster];
          ctx.beginPath();
          ctx.arc(point.x, point.y, node.r * (point.scale / 58), 0, Math.PI * 2);
          ctx.fillStyle = hover === node.cluster ? "#f4f0e8" : cluster.color;
          ctx.fill();
        });
      if (!reduceMotion) pulse = (pulse + 0.008) % 1;
      requestAnimationFrame(draw);
    };

    const hitCluster = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const projected = nodes.map((node) => project(node, canvas.clientWidth, canvas.clientHeight));
      let best = -1;
      let bestDist = 28;
      projected.forEach((point, index) => {
        const dist = Math.hypot(point.x - x, point.y - y);
        if (dist < bestDist) {
          bestDist = dist;
          best = nodes[index].cluster;
        }
      });
      return best;
    };

    canvas.addEventListener("pointerdown", (event) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener("pointermove", (event) => {
      if (dragging) {
        rotY += (event.clientX - lastX) * 0.008;
        rotX += (event.clientY - lastY) * 0.008;
        lastX = event.clientX;
        lastY = event.clientY;
      }
      hover = hitCluster(event.clientX, event.clientY);
      if (label) {
        if (hover >= 0) {
          label.hidden = false;
          label.textContent = `${clusters[hover].name}: ${clusters[hover].detail}`;
        } else {
          label.hidden = true;
        }
      }
    });
    canvas.addEventListener("pointerup", () => {
      dragging = false;
    });
    canvas.addEventListener("pointerleave", () => {
      dragging = false;
      hover = -1;
      if (label) label.hidden = true;
    });

    resize();
    window.addEventListener("resize", resize);
    draw();
  }
})();
