(() => {
  "use strict";

  const root = document.documentElement;
  const mainPane = document.getElementById("mainPane");
  const sidebar = document.getElementById("sidebar");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  /* ------------------------------------------------------------------------
     Theme Toggle (Dark default matched to green logo; Light matched to wordmark)
     ------------------------------------------------------------------------ */
  const heroWordmarkImg = document.getElementById("heroWordmarkImg");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("ship-theme", theme);
    } catch (_) {}
    if (heroWordmarkImg) {
      heroWordmarkImg.src =
        theme === "light"
          ? "./assets/ship-wordmark-dark.png"
          : "./assets/ship-wordmark-green.png";
    }
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem("ship-theme");
    } catch (_) {
      return null;
    }
  })();
  applyTheme(savedTheme === "light" ? "light" : "dark");

  function toggleTheme() {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(`Switched to ${next} theme`);
  }

  document.getElementById("themeToggleDesktop")?.addEventListener("click", toggleTheme);
  document.getElementById("themeToggleMobile")?.addEventListener("click", toggleTheme);

  /* ------------------------------------------------------------------------
     Sidebar Collapse
     ------------------------------------------------------------------------ */
  document.getElementById("collapseSidebarBtn")?.addEventListener("click", () => {
    sidebar?.classList.toggle("is-collapsed");
  });

  /* ------------------------------------------------------------------------
     Scroll Spy for Sidebar Nav
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll(".sidebar-nav .nav-item[data-nav]"));
  const sectionIds = navLinks.map((el) => el.getAttribute("data-nav"));

  function updateActiveNav() {
    if (!mainPane) return;
    if (mainPane.scrollTop < 80) {
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("data-nav") === "overview");
      });
      return;
    }

    const paneTop = mainPane.getBoundingClientRect().top;
    let activeId = sectionIds[0];

    for (const id of sectionIds) {
      const sec = document.getElementById(id);
      if (sec && sec.getBoundingClientRect().top - paneTop <= 150) {
        activeId = id;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("data-nav") === activeId);
    });
  }

  mainPane?.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* ------------------------------------------------------------------------
     Copy-to-Clipboard Actions
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch (_) {
        showToast(`Command: ${text}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Interactive Sample Report Preview Switcher (Synthetic Preview)
     ------------------------------------------------------------------------ */
  const SAMPLES = {
    ready: {
      name: "Vibe Sail Protocol",
      ticker: "$VSAIL",
      lore: "Synthesized from a corroborated GitHub autonomous agent repository spike and Reddit developer thread discussing zero-ops overnight code shipping. Checked against SHIP's Confirmed Memory database for uniqueness.",
      evidence: [
        "github.com/trending/agents",
        "reddit.com/r/LocalLLaMA",
        "culture-feed/dev-logs",
      ],
      suggestions: "NightHarbor ($NHBR) · DockAgent ($DOCK)",
      statusText: "Ready to launch.",
      statusReady: true,
      timestamp: "2026-12-03 20:18 UTC",
    },
    collision: {
      name: "Green Anchor Bot",
      ticker: "$ANCHOR",
      lore: "Corroborated from an open-source Solana validator tooling meme thread and a Reddit community culture post. On-chain collision check flagged an existing Pump.fun / DexScreener deployment.",
      evidence: [
        "github.com/solana-labs/examples",
        "reddit.com/r/solana",
        "pump.fun/v3-lookup",
      ],
      suggestions: "KeelSignal ($KEEL) · BuoyIntel ($BUOY)",
      statusText: "Someone already used it. Pick a different name.",
      statusReady: false,
      timestamp: "2026-12-03 20:21 UTC",
    },
  };

  const sampleName = document.getElementById("sampleName");
  const sampleTicker = document.getElementById("sampleTicker");
  const sampleLore = document.getElementById("sampleLore");
  const sampleEvidence = document.getElementById("sampleEvidence");
  const sampleSuggestions = document.getElementById("sampleSuggestions");
  const sampleStatus = document.getElementById("sampleStatus");
  const sampleTimestamp = document.getElementById("sampleTimestamp");

  document.querySelectorAll(".report-tab[data-sample]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-sample");
      const data = SAMPLES[key];
      if (!data) return;

      document.querySelectorAll(".report-tab[data-sample]").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (sampleName) sampleName.textContent = data.name;
      if (sampleTicker) sampleTicker.textContent = data.ticker;
      if (sampleLore) sampleLore.textContent = data.lore;
      if (sampleSuggestions) sampleSuggestions.textContent = data.suggestions;
      if (sampleTimestamp) sampleTimestamp.textContent = data.timestamp;
      if (sampleStatus) {
        sampleStatus.textContent = data.statusText;
        sampleStatus.classList.toggle("is-ready", data.statusReady);
        sampleStatus.classList.toggle("is-taken", !data.statusReady);
      }
      if (sampleEvidence) {
        sampleEvidence.innerHTML = data.evidence
          .map((item) => `<span class="evidence-chip">${item}</span>`)
          .join("");
      }
    });
  });

  /* ------------------------------------------------------------------------
     Hamburger Menu Drawer
     ------------------------------------------------------------------------ */
  const hamburgerDialog = document.getElementById("hamburgerDialog");

  function openHamburger() {
    if (!hamburgerDialog) return;
    if (!hamburgerDialog.open) hamburgerDialog.showModal();
  }

  function closeHamburger() {
    if (hamburgerDialog?.open) hamburgerDialog.close();
  }

  document.getElementById("openHamburgerBtn")?.addEventListener("click", openHamburger);
  document.getElementById("openHamburgerBottomBtn")?.addEventListener("click", openHamburger);
  document.getElementById("openMenuDesktop")?.addEventListener("click", openHamburger);
  document.getElementById("closeHamburgerBtn")?.addEventListener("click", closeHamburger);

  hamburgerDialog?.addEventListener("click", (e) => {
    if (e.target === hamburgerDialog) closeHamburger();
  });

  hamburgerDialog?.querySelectorAll(".drawer-nav-link").forEach((link) => {
    link.addEventListener("click", () => closeHamburger());
  });

  /* ------------------------------------------------------------------------
     Claim Modal
     ------------------------------------------------------------------------ */
  const claimDialog = document.getElementById("claimDialog");

  document.querySelectorAll(".open-claim-modal").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      closeHamburger();
      if (claimDialog && !claimDialog.open) {
        claimDialog.showModal();
      }
    });
  });

  document.getElementById("closeClaimBtn")?.addEventListener("click", () => claimDialog?.close());

  claimDialog?.addEventListener("click", (e) => {
    if (e.target === claimDialog) claimDialog.close();
  });

  /* ------------------------------------------------------------------------
     Terms & Conditions Accordion
     ------------------------------------------------------------------------ */
  const termItems = Array.from(document.querySelectorAll("#termsAccordion .term-item"));

  termItems.forEach((item) => {
    const btn = item.querySelector(".term-trigger");
    btn?.addEventListener("click", () => {
      const open = item.getAttribute("data-open") === "true";
      item.setAttribute("data-open", open ? "false" : "true");
      btn.setAttribute("aria-expanded", open ? "false" : "true");
    });
  });

  document.getElementById("expandAllTermsBtn")?.addEventListener("click", () => {
    termItems.forEach((item) => {
      item.setAttribute("data-open", "true");
      item.querySelector(".term-trigger")?.setAttribute("aria-expanded", "true");
    });
  });

  document.getElementById("collapseAllTermsBtn")?.addEventListener("click", () => {
    termItems.forEach((item) => {
      item.setAttribute("data-open", "false");
      item.querySelector(".term-trigger")?.setAttribute("aria-expanded", "false");
    });
  });

  /* ------------------------------------------------------------------------
     Ctrl+K Command & Content Search Modal
     ------------------------------------------------------------------------ */
  const searchDialog = document.getElementById("searchDialog");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  const SEARCH_INDEX = [
    { title: "/start", meta: "Bot Command · Launch onboarding or dashboard", href: "#commands", copy: "/start" },
    { title: "/wallet", meta: "Bot Command · View Solana address & SOL balance", href: "#commands", copy: "/wallet" },
    { title: "/settings", meta: "Bot Command · Export key, refresh, delete/reset", href: "#commands", copy: "/settings" },
    { title: "/buy", meta: "Bot Command · Check funding status & instructions", href: "#commands", copy: "/buy" },
    { title: "/importwallet", meta: "Bot Command · Import Solana private key", href: "#commands", copy: "/importwallet" },
    { title: "SHIP Claim Portal", meta: "Claim · Rewards Claim Coming Soon", action: "claim" },
    { title: "24/7 Trend & Signal Discovery", meta: "Uses · GitHub, Reddit, culture blogs", href: "#uses" },
    { title: "Memetic Identity & Lore Synthesis", meta: "Uses · Name, 1–9 char $TICKER, Confirmed Memory", href: "#uses" },
    { title: "On-Chain Collision Verification", meta: "Uses · DexScreener, Jupiter, Pump.fun v3, Raydium v3", href: "#uses" },
    { title: "SHIP's Report & DEPLOY TO PUMPFUN", meta: "Output · Prefilled Name, Ticker, Lore & source URL", href: "#report-preview" },
    { title: "How to Use (6 Steps)", meta: "Guide · Private DM, SOL wallet, 0.015 SOL report", href: "#how-to-use" },
    { title: "Terms and Conditions (7 Clauses)", meta: "Legal · Non-financial advice, SOL fees, key safety", href: "#terms" },
    { title: "Open @shiplaunchpadbot", meta: "Telegram · t.me/shiplaunchpadbot?start=start", external: "https://t.me/shiplaunchpadbot?start=start" },
  ];

  let selectedIdx = 0;

  function renderSearch(query) {
    if (!searchResults) return;
    const q = (query || "").trim().toLowerCase();
    const matches = SEARCH_INDEX.filter(
      (item) =>
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      searchResults.innerHTML =
        '<div style="padding:20px;text-align:center;color:var(--ink-3);font-size:13px;">No matching SHIP command or section.</div>';
      return;
    }

    if (selectedIdx >= matches.length) selectedIdx = 0;

    searchResults.innerHTML = matches
      .map(
        (item, idx) => `
        <button type="button" class="search-item ${idx === selectedIdx ? "is-selected" : ""}" data-idx="${idx}">
          <span style="font-weight:800;">${item.title}</span>
          <span class="search-item-meta">${item.meta}</span>
        </button>`
      )
      .join("");

    searchResults.querySelectorAll(".search-item").forEach((btn, idx) => {
      btn.addEventListener("mouseenter", () => {
        selectedIdx = idx;
        searchResults.querySelectorAll(".search-item").forEach((el, j) => {
          el.classList.toggle("is-selected", j === selectedIdx);
        });
      });
      btn.addEventListener("click", () => runSearchItem(matches[idx]));
    });
  }

  function runSearchItem(item) {
    if (!item) return;
    searchDialog?.close();
    if (item.external) {
      window.open(item.external, "_blank", "noopener,noreferrer");
      return;
    }
    if (item.action === "claim") {
      claimDialog?.showModal();
      return;
    }
    if (item.href) {
      const target = document.querySelector(item.href);
      target?.scrollIntoView({ behavior: "smooth" });
    }
    if (item.copy) {
      navigator.clipboard?.writeText(item.copy).catch(() => {});
      showToast(`Jumped & copied ${item.copy}`);
    }
  }

  function openSearch() {
    if (!searchDialog) return;
    selectedIdx = 0;
    if (searchInput) searchInput.value = "";
    renderSearch("");
    if (!searchDialog.open) searchDialog.showModal();
    setTimeout(() => searchInput?.focus(), 20);
  }

  document.getElementById("openSearchSidebar")?.addEventListener("click", openSearch);
  document.getElementById("openSearchMobile")?.addEventListener("click", openSearch);

  searchInput?.addEventListener("input", () => {
    selectedIdx = 0;
    renderSearch(searchInput.value);
  });

  searchInput?.addEventListener("keydown", (e) => {
    const q = searchInput.value.trim().toLowerCase();
    const matches = SEARCH_INDEX.filter(
      (item) =>
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q)
    );
    if (!matches.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % matches.length;
      renderSearch(searchInput.value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + matches.length) % matches.length;
      renderSearch(searchInput.value);
    } else if (e.key === "Enter") {
      e.preventDefault();
      runSearchItem(matches[selectedIdx]);
    }
  });

  searchDialog?.addEventListener("click", (e) => {
    if (e.target === searchDialog) searchDialog.close();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchDialog?.open) {
        searchDialog.close();
      } else {
        openSearch();
      }
    }
  });
})();
