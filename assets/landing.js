/* Lo Files Flagship Interactive Studio Deck & Lo-Fi Motion
 * Zero external requests. Zero telemetry. 100% client-side vanilla JS.
 */
(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
   * 1. Synthetic Local iPhone Library (12,647 items indexed)
   * --------------------------------------------------------- */
  const LOCAL_LIBRARY = [
    {
      id: "flight-del-sfo",
      name: "IMG_4812_BoardingPass.PNG",
      tag: "IMG",
      source: "Photos · Screenshot",
      date: "Today · 08:14",
      size: "1.4 MB",
      keywords: "flight ticket boarding pass gate 24b pnr del sfo seat 14a air india terminal 3",
      ocr: "BOARDING PASS · FLIGHT AI 173 · FLIGHT TICKET CONFIRMED · PNR: K9M4QX · SEAT 14A · GATE 24B · BOARDING 01:45 · TERMINAL 3"
    },
    {
      id: "flight-receipt-pdf",
      name: "Emirates_Flight_Ticket_EK511.pdf",
      tag: "PDF",
      source: "Local Files · 2 pages",
      date: "Mar 18 · 19:40",
      size: "642 KB",
      keywords: "flight ticket itinerary receipt baggage 30kg dubai economy confirmation e-ticket",
      ocr: "ELECTRONIC FLIGHT TICKET RECEIPT · BOOKING REF: R7P2LK · FLIGHT EK 511 · CHECKED BAGGAGE 30 KG · TOTAL PAID INR 48,920"
    },
    {
      id: "tax-invoice-mac",
      name: "Apple_Tax_Invoice_2026.pdf",
      tag: "PDF",
      source: "Files · Receipts · 1 page",
      date: "Feb 27 · 14:22",
      size: "418 KB",
      keywords: "tax invoice receipt gst macbook pro serial warranty business expense",
      ocr: "TAX INVOICE #IN-904821 · GSTIN 29AABCA1234F1Z5 · MACBOOK PRO 14-INCH · CGST 9% · SGST 9% · SERIAL C02Z91KLM · PAID IN FULL"
    },
    {
      id: "tax-invoice-design",
      name: "IMG_3904_Studio_Invoice.PNG",
      tag: "IMG",
      source: "Photos · Screenshot",
      date: "Feb 11 · 11:05",
      size: "980 KB",
      keywords: "tax invoice receipt consulting freelance payment due net 15 billing statement",
      ocr: "TAX INVOICE #2026-044 · DESIGN SPRINT MILESTONE · SUBTOTAL $2,400.00 · TAX $0.00 · WIRE SETTLED · REFERENCE INV-044"
    },
    {
      id: "passport-scan",
      name: "Passport_Front_Back_Scan.pdf",
      tag: "PDF",
      source: "Hidden Folder · Face ID",
      date: "Jan 14 · 16:08",
      size: "2.1 MB",
      keywords: "passport identity visa travel document expiry date republic of india mrz",
      ocr: "PASSPORT NO: Z4829104 · DATE OF ISSUE 12/06/2022 · DATE OF EXPIRY 11/06/2032 · PLACE OF ISSUE BENGALURU · VISA READY"
    },
    {
      id: "passport-photo-shot",
      name: "IMG_2199_Passport_Renewal.HEIC",
      tag: "HEIC",
      source: "Photos · Camera",
      date: "Jan 04 · 09:33",
      size: "3.2 MB",
      keywords: "passport appointment receipt psk token number verification",
      ocr: "PASSPORT SEVA KENDRA · APPOINTMENT CONFIRMED · ARN 26-001482910 · COUNTER B4 · BRING ORIGINAL ADDRESS PROOF"
    },
    {
      id: "rent-agreement-pdf",
      name: "Koramangala_Rent_Agreement_2026.pdf",
      tag: "PDF",
      source: "Local Files · 8 pages",
      date: "Jan 02 · 18:10",
      size: "4.6 MB",
      keywords: "rent agreement pdf lease security deposit landlord notice period monthly flat apartment",
      ocr: "RESIDENTIAL RENT AGREEMENT · MONTHLY RENT INR 38,000 · SECURITY DEPOSIT INR 1,50,000 · NOTICE PERIOD 60 DAYS · 11 MONTH TERM"
    },
    {
      id: "rent-deposit-shot",
      name: "IMG_1988_Deposit_Ack.PNG",
      tag: "IMG",
      source: "Photos · Screenshot",
      date: "Jan 02 · 18:15",
      size: "820 KB",
      keywords: "rent agreement security deposit transfer landlord receipt bank",
      ocr: "RENT AGREEMENT SECURITY DEPOSIT RECEIVED · INR 1,50,000 VIA IMPS · REF 60021849201 · FLAT 402 OAKWOOD RESIDENCY"
    },
    {
      id: "upi-receipt-coffee",
      name: "IMG_5102_UPI_Receipt.PNG",
      tag: "IMG",
      source: "Photos · Screenshot",
      date: "Yesterday · 17:42",
      size: "612 KB",
      keywords: "upi receipt screenshot paid gpay phonepe utr transaction electricity bill transfer",
      ocr: "UPI RECEIPT · PAID INR 2,480 TO BESCOM POWER · UPI TRANSACTION ID 418920441209 · STATUS: COMPLETED · DEBITED FROM HDFC"
    },
    {
      id: "upi-receipt-cab",
      name: "IMG_4980_Airport_UPI.PNG",
      tag: "IMG",
      source: "Photos · Screenshot",
      date: "Mar 21 · 05:18",
      size: "540 KB",
      keywords: "upi receipt screenshot airport cab taxi fare expense reimbursement utr",
      ocr: "UPI RECEIPT · INR 1,190 PAID TO BLUSMART AIRPORT RIDE · UTR 418200918472 · PICKUP INDIRANAGAR TO KIA TERMINAL 2"
    },
    {
      id: "wifi-router-photo",
      name: "IMG_1405_Router_Sticker.HEIC",
      tag: "HEIC",
      source: "Photos · Camera",
      date: "Dec 19 · 21:04",
      size: "2.8 MB",
      keywords: "wifi password router network ssid 5g admin pin home fiber",
      ocr: "HOME FIBER 5G · SSID: STUDIO_LO_5G · WIFI PASSWORD: mint-7492-local · ADMIN IP 192.168.1.1 · WPS PIN 84920144"
    },
    {
      id: "insurance-policy",
      name: "Health_Insurance_Policy_2026.pdf",
      tag: "PDF",
      source: "Local Files · 12 pages",
      date: "Dec 01 · 10:12",
      size: "3.1 MB",
      keywords: "insurance health policy cashless hospital claim card member id",
      ocr: "HEALTH INSURANCE POLICY #HL-8821049 · SUM INSURED INR 15,00,000 · CASHLESS NETWORK CARD · EMERGENCY HELPLINE ACTIVE"
    }
  ];

  /* ---------------------------------------------------------
   * 2. Scroll Progress Hairline & Display Wordmark Glide
   * --------------------------------------------------------- */
  const progressBar = document.getElementById("scrollProgressBar");
  const wordmarkWrap = document.getElementById("heroWordmarkWrap");
  let scrollTicking = false;

  function onScrollFrame() {
    scrollTicking = false;
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (!reducedMotion && wordmarkWrap && window.scrollY < window.innerHeight * 0.9) {
      const glide = Math.max(-28, Math.min(28, window.scrollY * -0.055));
      wordmarkWrap.style.setProperty("--glide", `${glide.toFixed(1)}px`);
    }
  }

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });

  /* ---------------------------------------------------------
   * 3. Live Interactive Airplane-Mode OCR File Deck
   * --------------------------------------------------------- */
  const searchInput = document.getElementById("ocrSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const resultsList = document.getElementById("ocrResultsList");
  const resultCount = document.getElementById("ocrResultCount");
  const tapeChips = Array.from(document.querySelectorAll(".tape-chip"));
  const ocrDrawer = document.getElementById("ocrDrawer");
  const ocrDrawerTitle = document.getElementById("ocrDrawerTitle");
  const ocrDrawerMeta = document.getElementById("ocrDrawerMeta");
  const ocrDrawerText = document.getElementById("ocrDrawerText");
  const ocrDrawerClose = document.getElementById("ocrDrawerClose");
  const focusDeckBtn = document.getElementById("focusDeckBtn");

  let selectedId = null;

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightTerms(text, query) {
    const safe = escapeHtml(text);
    const terms = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length > 1)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!terms.length) return safe;
    const regex = new RegExp(`(${terms.join("|")})`, "gi");
    return safe.replace(regex, "<mark>$1</mark>");
  }

  function openDrawer(item) {
    if (!ocrDrawer || !item) return;
    selectedId = item.id;
    ocrDrawerTitle.textContent = item.name;
    ocrDrawerMeta.textContent = `${item.source} · ${item.date} · ${item.size}`;
    ocrDrawerText.textContent = item.ocr;
    ocrDrawer.hidden = false;
    Array.from(resultsList.querySelectorAll(".result-row")).forEach((row) => {
      row.classList.toggle("selected", row.dataset.id === item.id);
    });
  }

  function renderResults(rawQuery) {
    if (!resultsList || !resultCount) return;
    const query = rawQuery.trim().toLowerCase();
    const tokens = query.split(/\s+/).filter(Boolean);

    const matches = tokens.length === 0
      ? LOCAL_LIBRARY.slice(0, 4)
      : LOCAL_LIBRARY.filter((item) => {
          const hay = `${item.name} ${item.source} ${item.keywords} ${item.ocr}`.toLowerCase();
          return tokens.every((tok) => hay.includes(tok));
        });

    const elapsed = tokens.length === 0 ? "0.08s" : `0.${10 + (query.length % 4)}s`;
    resultCount.textContent = tokens.length === 0
      ? `Showing recent 4 of 12,647 local items (${elapsed})`
      : `${matches.length} ${matches.length === 1 ? "match" : "matches"} in ${elapsed}`;

    tapeChips.forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.query === query);
    });

    if (!matches.length) {
      resultsList.innerHTML = `<div class="result-empty">No matching words in this sample shelf. Try <strong>flight ticket</strong>, <strong>tax invoice</strong>, <strong>passport</strong>, or <strong>wifi</strong>.</div>`;
      if (ocrDrawer) ocrDrawer.hidden = true;
      return;
    }

    resultsList.innerHTML = matches.map((item) => {
      const snippet = highlightTerms(item.ocr, query);
      const isSelected = item.id === selectedId ? " selected" : "";
      return `
        <button class="result-row${isSelected}" type="button" role="listitem" data-id="${item.id}">
          <div class="result-top">
            <span class="result-name">${escapeHtml(item.name)}</span>
            <span class="result-tag">${item.tag}</span>
          </div>
          <p class="result-snippet">${snippet}</p>
          <div class="result-sub">
            <span>${escapeHtml(item.source)}</span>
            <span>${escapeHtml(item.date)} · ${escapeHtml(item.size)}</span>
          </div>
        </button>
      `;
    }).join("");

    Array.from(resultsList.querySelectorAll(".result-row")).forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = LOCAL_LIBRARY.find((it) => it.id === btn.dataset.id);
        openDrawer(found);
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      selectedId = null;
      if (ocrDrawer) ocrDrawer.hidden = true;
      renderResults(searchInput.value);
    });

    tapeChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        searchInput.value = chip.dataset.query || "";
        selectedId = null;
        if (ocrDrawer) ocrDrawer.hidden = true;
        renderResults(searchInput.value);
      });
    });

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        selectedId = null;
        if (ocrDrawer) ocrDrawer.hidden = true;
        renderResults("");
        searchInput.focus();
      });
    }

    if (ocrDrawerClose) {
      ocrDrawerClose.addEventListener("click", () => {
        ocrDrawer.hidden = true;
        selectedId = null;
        Array.from(resultsList.querySelectorAll(".result-row")).forEach((r) => r.classList.remove("selected"));
      });
    }

    if (focusDeckBtn) {
      focusDeckBtn.addEventListener("click", () => {
        searchInput.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
        setTimeout(() => {
          searchInput.focus();
          searchInput.select();
        }, 280);
      });
    }

    renderResults(searchInput.value);
  }

  /* ---------------------------------------------------------
   * 4. Right Viewfinder 3D Tilt & [ PREV / NEXT ] Spec Switcher
   * --------------------------------------------------------- */
  const viewfinderStage = document.getElementById("viewfinderStage");
  const emblemTilt = document.getElementById("emblemTilt");

  if (viewfinderStage && emblemTilt && !reducedMotion) {
    viewfinderStage.addEventListener("pointermove", (e) => {
      const rect = viewfinderStage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 16;
      const ry = (px - 0.5) * 18;
      emblemTilt.style.transform = `perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) scale(1.03)`;
      emblemTilt.style.setProperty("--mx", `${(px * 100).toFixed(0)}%`);
      emblemTilt.style.setProperty("--my", `${(py * 100).toFixed(0)}%`);
    });

    viewfinderStage.addEventListener("pointerleave", () => {
      emblemTilt.style.transform = "perspective(700px) rotateX(0deg) rotateY(0deg) scale(1)";
    });
  }

  const LOCAL_SPECS = [
    {
      num: "01 / 04",
      badge: "ARCHITECTURE",
      metric: "0.00 KB Cloud",
      desc: "Zero remote servers, zero accounts, and zero background uploads. Everything lives softly inside your iPhone sandbox."
    },
    {
      num: "02 / 04",
      badge: "PERFORMANCE",
      metric: "43 Items/sec",
      desc: "Native Swift and Apple Vision Neural Engine OCR indexes thousands of screenshots rapidly with live delta updates."
    },
    {
      num: "03 / 04",
      badge: "PRIVACY LABEL",
      metric: "Data Not Collected",
      desc: "Zero third-party analytics SDKs, zero ad identifiers, and zero cookies. Built for Apple's cleanest privacy badge."
    },
    {
      num: "04 / 04",
      badge: "BIOMETRICS",
      metric: "Face ID Vault",
      desc: "Lock sensitive passports, tax PDFs, and private captures behind iOS Secure Enclave Face ID that relocks on exit."
    }
  ];

  let specIndex = 0;
  const specCounter = document.getElementById("specCounter");
  const specBadge = document.getElementById("specBadge");
  const specMetric = document.getElementById("specMetric");
  const specDesc = document.getElementById("specDesc");
  const specPrevBtn = document.getElementById("specPrevBtn");
  const specNextBtn = document.getElementById("specNextBtn");

  function renderSpec(idx) {
    const item = LOCAL_SPECS[idx];
    if (!item || !specCounter) return;
    specCounter.textContent = item.num;
    specBadge.textContent = item.badge;
    specMetric.textContent = item.metric;
    specDesc.textContent = item.desc;
  }

  if (specPrevBtn && specNextBtn) {
    specPrevBtn.addEventListener("click", () => {
      specIndex = (specIndex - 1 + LOCAL_SPECS.length) % LOCAL_SPECS.length;
      renderSpec(specIndex);
    });
    specNextBtn.addEventListener("click", () => {
      specIndex = (specIndex + 1) % LOCAL_SPECS.length;
      renderSpec(specIndex);
    });
  }

  /* ---------------------------------------------------------
   * 5. Interactive [ A ] [ B ] [ C ] [ D ] Pastel Index Card
   * --------------------------------------------------------- */
  const FEATURE_CARDS = {
    A: {
      tag: "[ A ] · APPLE VISION OCR",
      blush: "→ INDEXES SCREENSHOTS, CAMERA ROLL, AND MULTI-PAGE PDFS",
      graphic: `
        <div class="mini-receipt">
          <div class="mini-receipt-line mono">RECEIPT #904821 · MACBOOK PRO</div>
          <div class="mini-receipt-line mono">GSTIN: <mark>29AABCA1234F1Z5</mark></div>
          <div class="mini-receipt-line mono">STATUS: PAID IN FULL · 0.11S</div>
        </div>
      `,
      copy: "Stop scrolling back through three years of camera roll thumbnails at the airport gate. Lo Files uses Apple's on-device Vision framework (<code>VNRecognizeTextRequest</code>) to read text inside screenshots, receipts, and scanned PDFs at 43 items per second so every word is instantly findable."
    },
    B: {
      tag: "[ B ] · ZERO CLOUD ARCHITECTURE",
      blush: "→ WORKS AT 35,000 FEET WITH AIRPLANE MODE SWITCHED ON",
      graphic: `
        <div class="mini-receipt">
          <div class="mini-receipt-line mono">AIRPLANE MODE: <mark>ACTIVE</mark></div>
          <div class="mini-receipt-line mono">OUTBOUND REQUESTS: 0 PACKETS</div>
          <div class="mini-receipt-line mono">REMOTE ACCOUNT: NONE REQUIRED</div>
        </div>
      `,
      copy: "No login wall, no cloud sync queue, and no mystery AI servers reading your private screenshots. Your local search index lives inside your iPhone's app sandbox so searches stay instant even in subways, basements, and international flights."
    },
    C: {
      tag: "[ C ] · SECURE ENCLAVE HIDDEN FOLDER",
      blush: "→ AUTO-RELOCKS THE INSTANT YOU LEAVE THE APP OR LOCK IPHONE",
      graphic: `
        <div class="mini-receipt">
          <div class="mini-receipt-line mono">VAULT: <mark>FACE ID LOCKED</mark></div>
          <div class="mini-receipt-line mono">PROTECTED: PASSPORT · TAX PDFS</div>
          <div class="mini-receipt-line mono">FRAMEWORK: LOCALAUTHENTICATION</div>
        </div>
      `,
      copy: "Hand your phone to a friend without worrying about personal scans. Move passports, IDs, and private contracts into the Face ID Hidden Folder powered directly by Apple's <code>LocalAuthentication</code> and Secure Enclave hardware."
    },
    D: {
      tag: "[ D ] · SMART CLEAN UP + LO-FI THEMES",
      blush: "→ RECLAIM GIGABYTES SAFELY IN A CALM, TACTILE INTERFACE",
      graphic: `
        <div class="mini-receipt">
          <div class="mini-receipt-line mono">CLEAN UP SCAN: <mark>3.8 GB RECOVERABLE</mark></div>
          <div class="mini-receipt-line mono">DUPLICATE DOWNLOADS: 41 ITEMS</div>
          <div class="mini-receipt-line mono">THEME: WARM IVORY · DUSK · MINT</div>
        </div>
      `,
      copy: "Spot duplicate downloads, forgotten screen recordings, and bloated PDFs completely offline, then dress your daily workspace in calm vinyl-sleeve palettes with matching custom Home Screen icons."
    }
  };

  const indexBtns = Array.from(document.querySelectorAll(".index-item"));
  const indexStageTag = document.getElementById("indexStageTag");
  const indexStageGraphic = document.getElementById("indexStageGraphic");
  const indexBlushLabel = document.getElementById("indexBlushLabel");
  const indexDetailCopy = document.getElementById("indexDetailCopy");

  indexBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.feature;
      const data = FEATURE_CARDS[key];
      if (!data) return;

      indexBtns.forEach((b) => {
        const isMe = b === btn;
        b.classList.toggle("active", isMe);
        b.setAttribute("aria-selected", String(isMe));
      });

      if (indexStageTag) indexStageTag.textContent = data.tag;
      if (indexStageGraphic) indexStageGraphic.innerHTML = data.graphic;
      if (indexBlushLabel) indexBlushLabel.textContent = data.blush;
      if (indexDetailCopy) indexDetailCopy.innerHTML = `<p>${data.copy}</p>`;
    });
  });

  /* ---------------------------------------------------------
   * 6. Live Cozy Theme Switcher (Warm Ivory / Dusk / Obsidian Mint)
   * --------------------------------------------------------- */
  const themeOptions = Array.from(document.querySelectorAll("[data-theme-pick]"));
  const themeActiveBadge = document.getElementById("themeActiveBadge");
  const themeMetaTag = document.querySelector('meta[name="theme-color"]');

  const THEME_META = {
    pebble: { label: "PEBBLE FOG · 12,647 FILES", color: "#BDBBB4" },
    dusk: { label: "LO-FI DUSK · 12,647 FILES", color: "#1D1A21" },
    obsidian: { label: "OBSIDIAN MINT · 12,647 FILES", color: "#0C100E" }
  };

  themeOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const theme = btn.dataset.themePick;
      if (!THEME_META[theme]) return;
      document.documentElement.setAttribute("data-theme", theme);
      if (themeMetaTag) themeMetaTag.setAttribute("content", THEME_META[theme].color);
      if (themeActiveBadge) themeActiveBadge.textContent = THEME_META[theme].label;

      themeOptions.forEach((opt) => {
        const active = opt === btn;
        opt.classList.toggle("active", active);
        opt.setAttribute("aria-checked", String(active));
      });
    });
  });

  /* ---------------------------------------------------------
   * 7. Cozy Lo-Fi Ambient Dust Motes Canvas & Chill Mode Toggle
   * --------------------------------------------------------- */
  const chillToggleBtn = document.getElementById("chillToggleBtn");
  const chillToggleLabel = document.getElementById("chillToggleLabel");
  const dustCanvas = document.getElementById("lofiDustCanvas");

  let chillEnabled = !reducedMotion;
  if (!chillEnabled) {
    document.body.classList.add("chill-off");
    if (chillToggleBtn) chillToggleBtn.setAttribute("aria-pressed", "false");
    if (chillToggleLabel) chillToggleLabel.textContent = "LO-FI: OFF";
  }

  if (chillToggleBtn) {
    chillToggleBtn.addEventListener("click", () => {
      chillEnabled = !chillEnabled;
      document.body.classList.toggle("chill-off", !chillEnabled);
      chillToggleBtn.setAttribute("aria-pressed", String(chillEnabled));
      if (chillToggleLabel) chillToggleLabel.textContent = chillEnabled ? "LO-FI: ON" : "LO-FI: OFF";
    });
  }

  if (dustCanvas && !reducedMotion) {
    const ctx = dustCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    const motes = [];
    const MOTE_COUNT = 26;

    function resizeCanvas() {
      width = dustCanvas.width = window.innerWidth;
      height = dustCanvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    for (let i = 0; i < MOTE_COUNT; i += 1) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.12 - Math.random() * 0.24,
        alpha: 0.14 + Math.random() * 0.28
      });
    }

    function drawMotes() {
      if (chillEnabled && ctx) {
        ctx.clearRect(0, 0, width, height);
        const theme = document.documentElement.getAttribute("data-theme") || "pebble";
        const color = theme === "pebble" ? "58, 55, 48" : "242, 224, 198";

        for (let i = 0; i < motes.length; i += 1) {
          const m = motes[i];
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -6) { m.y = height + 6; m.x = Math.random() * width; }
          if (m.x < -6) m.x = width + 6;
          if (m.x > width + 6) m.x = -6;

          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${color}, ${m.alpha})`;
          ctx.fill();
        }
      }
      window.requestAnimationFrame(drawMotes);
    }

    window.requestAnimationFrame(drawMotes);
  }

  /* ---------------------------------------------------------
   * 8. Mobile Nav Drawer & Launch Sheet Modal
   * --------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");

  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = !mobileNavDrawer.hidden;
      mobileNavDrawer.hidden = open;
      mobileMenuBtn.setAttribute("aria-expanded", String(!open));
      mobileMenuBtn.textContent = open ? "MENU" : "CLOSE";
    });

    mobileNavDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNavDrawer.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.textContent = "MENU";
      });
    });
  }

  const launchModal = document.getElementById("launchModal");
  const launchModalClose = document.getElementById("launchModalClose");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const appStoreTriggers = Array.from(document.querySelectorAll("[data-appstore-url]"));

  function openLaunchModal(e) {
    const url = e.currentTarget.getAttribute("data-appstore-url");
    if (url && url !== "soon" && url.startsWith("https://")) {
      return;
    }
    e.preventDefault();
    if (launchModal) {
      launchModal.hidden = false;
      if (launchModalClose) launchModalClose.focus();
    }
  }

  function closeLaunchModal() {
    if (launchModal) launchModal.hidden = true;
  }

  appStoreTriggers.forEach((el) => el.addEventListener("click", openLaunchModal));

  if (launchModalClose) {
    launchModalClose.addEventListener("click", closeLaunchModal);
  }

  if (launchModal) {
    launchModal.addEventListener("click", (e) => {
      if (e.target === launchModal) closeLaunchModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLaunchModal();
  });

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("support@lofiles.app");
        copyEmailBtn.textContent = "COPIED: SUPPORT@LOFILES.APP";
      } catch {
        copyEmailBtn.textContent = "EMAIL: SUPPORT@LOFILES.APP";
      }
      setTimeout(() => {
        copyEmailBtn.textContent = "COPY SUPPORT@LOFILES.APP";
      }, 2400);
    });
  }
})();
