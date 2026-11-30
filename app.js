(function () {
  const data = window.WARD_DATA;
  if (!data) return;

  let activeCommonCat = "all";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderBadges(badges) {
    if (!badges || !badges.length) return "";
    return `<span class="badge-row">${badges
      .map((b) => `<span class="badge badge-${b.type}">${escapeHtml(b.text)}</span>`)
      .join("")}</span>`;
  }

  // 1. Render Common Orders
  function renderCommonOrders() {
    const tbody = document.getElementById("common-orders-body");
    tbody.innerHTML = data.commonOrders
      .map((item) => {
        const hiddenByCat = activeCommonCat !== "all" && item.cat !== activeCommonCat;
        return `
          <tr class="searchable-row ${item.isDischarge ? "discharge-row" : ""} ${hiddenByCat ? "hidden" : ""}" data-cat="${item.cat}">
            <td class="indication-cell">${escapeHtml(item.indication)}</td>
            <td class="subcat-cell">${escapeHtml(item.subcat)}</td>
            <td>
              <span class="drug-name">${escapeHtml(item.drug)}</span>
              ${renderBadges(item.badges)}
            </td>
            <td>
              <div class="order-code">${escapeHtml(item.order)}</div>
              ${item.special ? `<span class="order-special">${escapeHtml(item.special)}</span>` : ""}
            </td>
          </tr>
        `;
      })
      .join("");
  }

  // 2. Render Breakthrough N/V
  function renderNvOrders() {
    const tbody = document.getElementById("nv-orders-body");
    tbody.innerHTML = data.nvOrders
      .map(
        (item) => `
          <tr class="searchable-row">
            <td class="indication-cell">${escapeHtml(item.form)}</td>
            <td>
              ${
                item.selfpay
                  ? `<span class="badge badge-selfpay">自費$</span>`
                  : `<span class="badge badge-teal">健保</span>`
              }
            </td>
            <td>
              <span class="drug-name">${escapeHtml(item.drug)}</span>
              ${renderBadges(item.badges)}
            </td>
            <td>
              <div class="order-code">${escapeHtml(item.order)}</div>
              ${item.special ? `<span class="order-special">${escapeHtml(item.special)}</span>` : ""}
            </td>
          </tr>
        `
      )
      .join("");
  }

  // 3. Render Admission & TDM
  function renderAdmissionAndTdm() {
    const admList = document.getElementById("admission-list");
    admList.innerHTML = data.admissionOrders
      .map(
        (item) => `
          <div class="adm-item searchable-item">
            <div class="adm-item-top">
              <span class="adm-item-title">${escapeHtml(item.title)}</span>
            </div>
            <div class="adm-item-order">${escapeHtml(item.order)}</div>
            ${item.note ? `<div class="adm-item-note">${escapeHtml(item.note)}</div>` : ""}
          </div>
        `
      )
      .join("");

    const tdmBody = document.getElementById("tdm-body");
    tdmBody.innerHTML = data.tdmOrders
      .map(
        (item) => `
          <tr class="searchable-row">
            <td class="indication-cell">${item.name}</td>
            <td>${item.timing}</td>
            <td>${item.path}</td>
          </tr>
        `
      )
      .join("");
  }

  // 4. Render Lock Recipes
  function renderLockRecipes() {
    const tbody = document.getElementById("lock-body");
    tbody.innerHTML = data.lockRecipes
      .map(
        (item) => `
          <tr class="searchable-row">
            <td class="indication-cell">${item.drug}</td>
            <td><span class="badge badge-info">${escapeHtml(item.conc)}</span></td>
            <td>
              <div class="order-code">${item.orderHtml || escapeHtml(item.order)}</div>
              <span class="order-special">${escapeHtml(item.special)}</span>
            </td>
            <td>${item.prepHtml}</td>
          </tr>
        `
      )
      .join("");
  }

  // 5. Render Reference Tables & ALT References
  function renderReferenceTables() {
    document.getElementById("ref-alt-tw-body").innerHTML = data.refAltTw
      .map(
        (r) => `
          <tr class="searchable-row">
            <td class="subcat-cell">${escapeHtml(r.group)}</td>
            <td class="indication-cell">${escapeHtml(r.drug)}</td>
            <td>${r.diluent === "LR" ? `<span class="lr-alert">LR</span>` : escapeHtml(r.diluent)}</td>
            <td><strong>${escapeHtml(r.conc)}</strong></td>
            <td>${escapeHtml(r.heparin)}</td>
            <td>${escapeHtml(r.dwell)}</td>
            <td class="muted-note">${escapeHtml(r.ref)}</td>
          </tr>
        `
      )
      .join("");

    document.getElementById("ref-icj-body").innerHTML = data.refIcj
      .map(
        (r) => `
          <tr class="searchable-row">
            <td class="indication-cell">${escapeHtml(r.drug)}</td>
            <td><strong>${escapeHtml(r.dose)}</strong></td>
            <td>${escapeHtml(r.heparin)}</td>
            <td>${escapeHtml(r.dwell)}</td>
          </tr>
        `
      )
      .join("");

    document.getElementById("ref-uptodate-body").innerHTML = data.refUptodate
      .map(
        (r) => `
          <tr class="searchable-row">
            <td class="subcat-cell">${escapeHtml(r.spectrum)}</td>
            <td class="indication-cell">${escapeHtml(r.drug)}</td>
            <td><strong>${escapeHtml(r.conc)}</strong></td>
            <td>${escapeHtml(r.heparin)}</td>
            <td>${escapeHtml(r.dwell)}</td>
            <td class="muted-note">${escapeHtml(r.ref)}</td>
          </tr>
        `
      )
      .join("");

    const refsList = document.getElementById("alt-refs-list");
    if (refsList && data.altReferences) {
      refsList.innerHTML = data.altReferences
        .map((ref) => `<li>${escapeHtml(ref)}</li>`)
        .join("");
    }
  }

  // Ribavirin Calculator
  function setupRibavirinCalc() {
    const weightEl = document.getElementById("riba-weight");
    const renalEl = document.getElementById("riba-renal");
    const outEl = document.getElementById("riba-output");

    function update() {
      const w = parseFloat(weightEl.value);
      const renal = renalEl.value;

      if (!w || w < 30) {
        outEl.innerHTML = "請輸入有效成人總體重（≥ 30 kg）。";
        return;
      }

      let dose = "";
      let note = "依據 Total Body Weight (TBW) 計算。";

      if (renal === "crcl_50") {
        if (w < 40) {
          dose = "低於 40 kg：請洽感染科／藥師個別化評估";
        } else if (w < 50) {
          dose = "400 mg PO q12h";
        } else if (w < 60) {
          dose = "400 mg PO qAM PLUS 600 mg PO qPM";
        } else if (w < 70) {
          dose = "600 mg PO q12h";
        } else if (w < 80) {
          dose = "600 mg PO qAM PLUS 800 mg PO qPM";
        } else if (w < 90) {
          dose = "800 mg PO q12h";
        } else {
          dose = "600 mg PO q8h";
        }
      } else if (renal === "crcl_30_49") {
        if (w < 40) {
          dose = "低於 40 kg：請洽感染科／藥師個別化評估";
        } else if (w < 60) {
          dose = "200 mg PO q12h";
        } else {
          dose = "200 mg PO q8h";
        }
      } else if (renal === "crcl_10_29") {
        dose = "200 mg PO daily";
      } else if (renal === "crcl_lt10") {
        dose = "200 mg PO daily";
        note = "CrCl < 10 mL/min：建議照會 ID / ASP pharmacist 確認。";
      } else if (renal === "ihd") {
        dose = "200 mg PO daily";
        note = "透析日請於血液透析後給藥（give dose afterwards）。";
      } else if (renal === "crrt") {
        if (w < 40) {
          dose = "低於 40 kg：請洽感染科／藥師個別化評估";
        } else if (w < 60) {
          dose = "200 mg PO q12h";
        } else {
          dose = "200 mg PO q8h";
        }
        note = "Continuous Hemodialysis (CRRT) 建議劑量。";
      }

      outEl.innerHTML = `
        <div>建議 Ribavirin (RSV) 劑量：<span class="dose-big">${escapeHtml(dose)}</span></div>
        <div class="muted-note" style="margin-top: 2px;">${escapeHtml(note)}</div>
      `;
    }

    weightEl.addEventListener("input", update);
    renalEl.addEventListener("change", update);
    update();
  }

  // Global Search
  function setupSearch() {
    const input = document.getElementById("search-input");
    const clearX = document.getElementById("clear-search-x");
    const summary = document.getElementById("search-summary");
    const termDisplay = document.getElementById("search-term-display");
    const countEl = document.getElementById("search-count");
    const resetBtn = document.getElementById("reset-search-btn");

    function applySearch() {
      const q = input.value.trim().toLowerCase();
      clearX.classList.toggle("hidden", !q);

      const rows = document.querySelectorAll(".searchable-row, .searchable-item");
      if (!q) {
        rows.forEach((el) => el.classList.remove("search-hidden"));
        summary.classList.add("hidden");
        renderCommonOrders();
        if (window._syncSectionVisibility) window._syncSectionVisibility();
        return;
      }

      document.querySelectorAll("#common-orders-body tr").forEach((tr) => tr.classList.remove("hidden"));

      let matches = 0;
      rows.forEach((el) => {
        const hit = el.textContent.toLowerCase().includes(q);
        el.classList.toggle("search-hidden", !hit);
        if (hit) matches++;
      });

      document.querySelectorAll(".content-section").forEach((sec) => {
        const hasHit = sec.querySelector(".searchable-row:not(.search-hidden), .searchable-item:not(.search-hidden)");
        sec.classList.toggle("hidden", !hasHit);
      });
      const allClosedEl = document.getElementById("all-closed-state");
      if (allClosedEl) allClosedEl.classList.add("hidden");

      termDisplay.textContent = input.value.trim();
      countEl.textContent = matches;
      summary.classList.remove("hidden");
    }

    input.addEventListener("input", applySearch);
    clearX.addEventListener("click", () => {
      input.value = "";
      applySearch();
      input.focus();
    });
    resetBtn.addEventListener("click", () => {
      input.value = "";
      applySearch();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== input && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
      } else if (e.key === "Escape" && document.activeElement === input) {
        input.value = "";
        applySearch();
        input.blur();
      }
    });
  }

  // Category filter for Common Orders
  function setupCommonFilter() {
    const bar = document.getElementById("common-filter");
    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      activeCommonCat = btn.dataset.cat;
      bar.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === btn));
      renderCommonOrders();
    });
  }

  // Scoped Tabs for each table-card
  function setupTabs() {
    document.querySelectorAll(".table-card").forEach((card) => {
      const tabBtns = card.querySelectorAll(".tabs-bar .tab-btn");
      const panels = card.querySelectorAll(".tab-panel");
      if (!tabBtns.length) return;
      tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.tab;
          tabBtns.forEach((b) => {
            const isActive = b === btn;
            b.classList.toggle("active", isActive);
            b.setAttribute("aria-selected", String(isActive));
          });
          panels.forEach((p) => p.classList.toggle("active", p.id === target));
        });
      });
    });
  }

  // Multi-select section toggles + "開啟/關閉全部"
  function setupSectionToggles() {
    const masterBtn = document.getElementById("toggle-all-sections");
    const reopenBtn = document.getElementById("reopen-all-btn");
    const allClosedEl = document.getElementById("all-closed-state");
    const pills = Array.from(document.querySelectorAll(".nav-pill[data-target]"));

    const openSet = new Set(pills.map((p) => p.dataset.target));

    function sync() {
      const searchInput = document.getElementById("search-input");
      const searching = searchInput && searchInput.value.trim().length > 0;

      pills.forEach((p) => {
        const isOpen = openSet.has(p.dataset.target);
        p.classList.toggle("active", isOpen);
        p.setAttribute("aria-pressed", String(isOpen));
        if (!searching) {
          const sec = document.getElementById(p.dataset.target);
          if (sec) sec.classList.toggle("hidden", !isOpen);
        }
      });

      const allOpen = openSet.size === pills.length;
      if (masterBtn) {
        masterBtn.classList.toggle("active", allOpen);
        masterBtn.setAttribute("aria-pressed", String(allOpen));
      }
      if (allClosedEl && !searching) {
        allClosedEl.classList.toggle("hidden", openSet.size > 0);
      }
    }

    window._syncSectionVisibility = sync;

    pills.forEach((p) => {
      p.addEventListener("click", () => {
        const id = p.dataset.target;
        if (openSet.has(id)) {
          openSet.delete(id);
        } else {
          openSet.add(id);
        }
        sync();
      });
    });

    function toggleAll() {
      if (openSet.size === pills.length) {
        openSet.clear();
      } else {
        pills.forEach((p) => openSet.add(p.dataset.target));
      }
      sync();
    }

    if (masterBtn) masterBtn.addEventListener("click", toggleAll);
    if (reopenBtn) {
      reopenBtn.addEventListener("click", () => {
        pills.forEach((p) => openSet.add(p.dataset.target));
        sync();
      });
    }

    sync();
  }

  // Theme Toggle
  function setupTheme() {
    const btn = document.getElementById("theme-toggle");
    const saved = localStorage.getItem("hema-ward-theme");
    if (saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.setAttribute("data-theme", "dark");
    }
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("hema-ward-theme", next);
    });
  }

  // Init
  renderCommonOrders();
  renderNvOrders();
  renderAdmissionAndTdm();
  renderLockRecipes();
  renderReferenceTables();
  setupRibavirinCalc();
  setupCommonFilter();
  setupSearch();
  setupTabs();
  setupSectionToggles();
  setupTheme();
})();
