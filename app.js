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

  // PDF Slide Viewer (PDF.js)
  function setupPdfViewer() {
    const canvas = document.getElementById("pdf-canvas");
    const stage = document.getElementById("pdf-stage");
    const loadingEl = document.getElementById("pdf-loading");
    const prevBtn = document.getElementById("pdf-prev");
    const nextBtn = document.getElementById("pdf-next");
    const pageInput = document.getElementById("pdf-page-input");
    const pageCountEl = document.getElementById("pdf-page-count");
    const zoomInBtn = document.getElementById("pdf-zoom-in");
    const zoomOutBtn = document.getElementById("pdf-zoom-out");
    const zoomFitBtn = document.getElementById("pdf-zoom-fit");
    const rawLink = document.getElementById("pdf-open-raw");
    const bookmarksEl = document.getElementById("pdf-bookmarks");
    const switcher = document.getElementById("pdf-doc-switcher");
    if (!canvas || !stage) return;

    const PDF_DOCS = {
      id: {
        url: "pdfs/id-hematologic-malignancy.pdf",
        bookmarks: [
          { label: "感染四面向", page: 3 },
          { label: "免疫機轉總覽", page: 4 },
          { label: "HSCT 時序", page: 9 },
          { label: "疑似感染處置", page: 12 },
          { label: "Multiplex PCR", page: 16 },
          { label: "mNGS", page: 20 },
          { label: "Galactomannan", page: 21 },
          { label: "藥敏加開醫令", page: 24 },
          { label: "ESBL vs AmpC", page: 29 },
          { label: "CRE 藥物圖譜", page: 36 },
          { label: "NFGNB 治療", page: 38 },
          { label: "GPC & VRE", page: 43 },
          { label: "Candida", page: 50 },
          { label: "Invasive Mold", page: 55 },
          { label: "抗黴菌藥比較", page: 66 },
          { label: "Posaconazole 給付", page: 67 },
          { label: "照會 ID & 總結", page: 71 }
        ]
      },
      tpn: {
        url: "pdfs/tpn-and-tdm.pdf",
        bookmarks: [
          { label: "NRS 2002", page: 4 },
          { label: "PPN vs TPN", page: 6 },
          { label: "熱量估算", page: 9 },
          { label: "Refeeding", page: 11 },
          { label: "Protein", page: 13 },
          { label: "Lipid", page: 16 },
          { label: "Carbohydrate / GIR", page: 17 },
          { label: "商業配方比較", page: 20 },
          { label: "TPN 開方介面", page: 22 },
          { label: "原料與電解質", page: 31 },
          { label: "Cyclic vs Continuous", page: 37 },
          { label: "計算步驟", page: 38 },
          { label: "膽汁鬱積", page: 42 },
          { label: "TDM 總論", page: 44 },
          { label: "Vancomycin", page: 49 },
          { label: "Aminoglycoside", page: 51 },
          { label: "Triazoles", page: 54 },
          { label: "HD-MTX", page: 57 },
          { label: "院內抽血總表", page: 58 },
          { label: "特殊 TDM 醫令", page: 59 }
        ]
      }
    };

    const docCache = {};
    let currentKey = "id";
    let pdfDoc = null;
    let currentPage = 1;
    let scaleMode = "fit"; // "fit" or number
    let currentScale = 1.0;
    let renderTask = null;

    if (window.pdfjsLib) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    }

    function renderBookmarks() {
      const bms = PDF_DOCS[currentKey].bookmarks;
      bookmarksEl.innerHTML = bms
        .map(
          (b) =>
            `<button class="pdf-bm-btn" type="button" data-page="${b.page}">${escapeHtml(b.label)} <span style="opacity:0.75">P.${b.page}</span></button>`
        )
        .join("");
      highlightBookmark();
    }

    function highlightBookmark() {
      const bms = PDF_DOCS[currentKey].bookmarks;
      let activePage = null;
      for (const b of bms) {
        if (currentPage >= b.page) activePage = b.page;
      }
      bookmarksEl.querySelectorAll(".pdf-bm-btn").forEach((btn) => {
        btn.classList.toggle("active", Number(btn.dataset.page) === activePage);
      });
    }

    async function renderPage(num) {
      if (!pdfDoc) return;
      currentPage = Math.max(1, Math.min(num, pdfDoc.numPages));
      pageInput.value = currentPage;
      pageInput.max = pdfDoc.numPages;
      prevBtn.disabled = currentPage <= 1;
      nextBtn.disabled = currentPage >= pdfDoc.numPages;
      highlightBookmark();

      loadingEl.textContent = `載入第 ${currentPage} 頁...`;
      loadingEl.classList.remove("hidden");

      try {
        if (renderTask) {
          try { renderTask.cancel(); } catch {}
        }
        const page = await pdfDoc.getPage(currentPage);
        const baseViewport = page.getViewport({ scale: 1 });
        const availWidth = Math.max(300, stage.clientWidth - 36);
        if (scaleMode === "fit") {
          currentScale = availWidth / baseViewport.width;
        }
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: currentScale * dpr });
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
        canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

        const ctx = canvas.getContext("2d");
        renderTask = page.render({ canvasContext: ctx, viewport });
        await renderTask.promise;
        loadingEl.classList.add("hidden");
      } catch (err) {
        if (err && err.name === "RenderingCancelledException") return;
        loadingEl.textContent = "簡報載入失敗，請點右上角「另開 PDF」檢視。";
      }
    }

    async function loadDoc(key, targetPage = 1) {
      currentKey = key;
      const meta = PDF_DOCS[key];
      rawLink.href = meta.url;
      switcher.querySelectorAll(".pdf-doc-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.doc === key);
      });
      renderBookmarks();

      if (!window.pdfjsLib) {
        loadingEl.textContent = "PDF 引擎未載入，請點「另開 PDF」檢視。";
        loadingEl.classList.remove("hidden");
        return;
      }

      if (docCache[key]) {
        pdfDoc = docCache[key];
        pageCountEl.textContent = pdfDoc.numPages;
        renderPage(targetPage);
        return;
      }

      loadingEl.textContent = "載入簡報檔案中...";
      loadingEl.classList.remove("hidden");
      try {
        const doc = await window.pdfjsLib.getDocument(meta.url).promise;
        docCache[key] = doc;
        if (currentKey !== key) return;
        pdfDoc = doc;
        pageCountEl.textContent = pdfDoc.numPages;
        renderPage(targetPage);
      } catch {
        loadingEl.textContent = "無法載入簡報（本機預覽請用伺服器開啟，或點右上角「另開 PDF」）。";
      }
    }

    switcher.addEventListener("click", (e) => {
      const btn = e.target.closest(".pdf-doc-btn");
      if (!btn) return;
      scaleMode = "fit";
      loadDoc(btn.dataset.doc, 1);
    });

    bookmarksEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".pdf-bm-btn");
      if (!btn) return;
      renderPage(Number(btn.dataset.page));
    });

    prevBtn.addEventListener("click", () => renderPage(currentPage - 1));
    nextBtn.addEventListener("click", () => renderPage(currentPage + 1));
    pageInput.addEventListener("change", () => {
      const n = parseInt(pageInput.value, 10);
      if (!isNaN(n)) renderPage(n);
    });

    zoomInBtn.addEventListener("click", () => {
      scaleMode = "manual";
      currentScale = Math.min(currentScale * 1.2, 3.0);
      renderPage(currentPage);
    });
    zoomOutBtn.addEventListener("click", () => {
      scaleMode = "manual";
      currentScale = Math.max(currentScale / 1.2, 0.4);
      renderPage(currentPage);
    });
    zoomFitBtn.addEventListener("click", () => {
      scaleMode = "fit";
      renderPage(currentPage);
    });

    stage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        renderPage(currentPage - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        renderPage(currentPage + 1);
      }
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      if (scaleMode !== "fit" || !pdfDoc) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => renderPage(currentPage), 200);
    });

    loadDoc("id", 1);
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
  setupPdfViewer();
  setupTheme();
})();
