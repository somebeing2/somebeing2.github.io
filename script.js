/* Progressive enhancement for the static portfolio. Content remains readable without JS. */
(() => {
  const nav = document.getElementById("nav");
  const menu = document.getElementById("menuToggle");
  if (nav && menu) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      menu.textContent = open ? "Close" : "Menu";
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        menu.textContent = "Menu";
      });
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

  document.querySelectorAll("[data-diagram]").forEach((diagram) => {
    const note = diagram.parentElement.querySelector("[data-diagram-note]");
    const nodes = [...diagram.querySelectorAll(".node")];
    const activate = (node) => {
      nodes.forEach((item) => item.classList.toggle("is-active", item === node));
      if (note) note.textContent = node.dataset.note || "";
    };
    nodes.forEach((node) => {
      node.setAttribute("tabindex", "0");
      node.setAttribute("role", "button");
      node.addEventListener("click", () => activate(node));
      node.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate(node);
        }
      });
    });
  });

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
})();
