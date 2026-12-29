/* Lo Files Flagship Interactive Studio Deck & Procedural Web Audio Lo-Fi Synth
 * Zero external requests. Zero MP3s. Zero telemetry. 100% client-side vanilla JS.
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
      name: "PacificAir_Flight_Ticket_PA511.pdf",
      tag: "PDF",
      source: "Local Files · 2 pages",
      date: "Mar 18 · 19:40",
      size: "642 KB",
      keywords: "flight ticket itinerary receipt baggage 30kg economy confirmation e-ticket",
      ocr: "ELECTRONIC FLIGHT TICKET RECEIPT · BOOKING REF: R7P2LK · FLIGHT PA 511 · CHECKED BAGGAGE 30 KG · TOTAL PAID USD 640"
    },
    {
      id: "tax-invoice-camera",
      name: "Northstar_Tax_Invoice_2026.pdf",
      tag: "PDF",
      source: "Files · Receipts · 1 page",
      date: "Feb 27 · 14:22",
      size: "418 KB",
      keywords: "tax invoice receipt gst camera lens serial warranty business expense",
      ocr: "TAX INVOICE #IN-904821 · GSTIN 29AABCA1234F1Z5 · NORTHSTAR 35MM LENS · CGST 9% · SGST 9% · SERIAL NS8821KLM · PAID IN FULL"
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
      const glide = Math.max(-24, Math.min(24, window.scrollY * -0.045));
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
          <div class="mini-receipt-line mono">RECEIPT #904821 · NORTHSTAR 35MM LENS</div>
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
          <div class="mini-receipt-line mono">THEME: PEBBLE FOG · DUSK · MINT</div>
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
   * 6. Live Cozy Theme Switcher (Pebble Fog / Dusk / Obsidian Mint)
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
   * 7. LIVING TYPOGRAPHIC LO-FI SYNTHESIZER (100% Web Audio API)
   *    "o" = 33 RPM Vinyl Play/Pause Spindle
   *    "." = Draggable Volume + Warmth Filter Slider across "files"
   *    "i" = Beat-Bobbing VU Cork & Tape Station Shuffler
   *    "files" = Masked Liquid Audio Synesthesia Waveform
   * --------------------------------------------------------- */
  const TRACK_MIN_X = 323;
  const TRACK_MAX_X = 868;
  const TRACK_SPAN = TRACK_MAX_X - TRACK_MIN_X;

  const TAPE_STATIONS = [
    {
      id: "TAPE 01",
      name: "RAINY WINDOW",
      bpm: 70,
      chords: [
        [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
        [164.81, 196.00, 246.94, 293.66, 392.00], // Em7
        [146.83, 220.00, 261.63, 329.63, 349.23], // Dm9
        [130.81, 196.00, 246.94, 293.66, 329.63]  // Cmaj9
      ]
    },
    {
      id: "TAPE 02",
      name: "NIGHT FLIGHT 35K",
      bpm: 66,
      chords: [
        [155.56, 196.00, 233.08, 293.66, 349.23], // Ebmaj9
        [130.81, 196.00, 233.08, 293.66, 349.23], // Cm11
        [207.65, 246.94, 311.13, 392.00, 466.16], // Abmaj9
        [116.54, 174.61, 207.65, 261.63, 329.63]  // Bb13
      ]
    },
    {
      id: "TAPE 03",
      name: "SUNDAY ESPRESSO",
      bpm: 74,
      chords: [
        [116.54, 174.61, 220.00, 261.63, 293.66], // Bbmaj9
        [196.00, 233.08, 293.66, 349.23, 440.00], // Gm9
        [130.81, 196.00, 233.08, 293.66, 311.13], // Cm9
        [174.61, 233.08, 261.63, 311.13, 392.00]  // F13sus4
      ]
    },
    {
      id: "TAPE 04",
      name: "MIDNIGHT ARCHIVE",
      bpm: 68,
      chords: [
        [146.83, 220.00, 277.18, 329.63, 369.99], // Dmaj9
        [123.47, 185.00, 220.00, 277.18, 293.66], // Bm9
        [164.81, 246.94, 293.66, 369.99, 392.00], // Em9
        [110.00, 164.81, 196.00, 246.94, 329.63]  // A13sus4
      ]
    }
  ];

  const wordmarkSvg = document.getElementById("lofiWordmarkSvg");
  const vinylPlayBtn = document.getElementById("vinylPlayBtn");
  const tapeShuffleBtn = document.getElementById("tapeShuffleBtn");
  const iDotBobGroup = document.getElementById("iDotBobGroup");
  const faderPuck = document.getElementById("faderPuck");
  const faderPuckText = document.getElementById("faderPuckText");
  const faderActiveRail = document.getElementById("faderActiveRail");
  const faderHitTrack = document.getElementById("faderHitTrack");
  const liquidReachRect = document.getElementById("liquidReachRect");
  const liquidWaveBack = document.getElementById("liquidWaveBack");
  const liquidWaveFront = document.getElementById("liquidWaveFront");
  const liquidWaveCrest = document.getElementById("liquidWaveCrest");
  const synthStatusText = document.getElementById("synthStatusText");
  const synthHintRight = document.getElementById("synthHintRight");
  const captionPlayBtn = document.getElementById("captionPlayBtn");
  const captionShuffleBtn = document.getElementById("captionShuffleBtn");
  const chillToggleBtn = document.getElementById("chillToggleBtn");
  const chillToggleLabel = document.getElementById("chillToggleLabel");
  const dustCanvas = document.getElementById("lofiDustCanvas");

  let stationIdx = Math.floor(Math.random() * TAPE_STATIONS.length);
  let volume = 0.18; // Cozy whisper-low 18% default
  let isPlaying = false;
  let isDragging = false;
  let audioCtx = null;
  let masterGain = null;
  let warmthFilter = null;
  let synthBus = null;
  let drumBus = null;
  let analyser = null;
  let analyserData = null;
  let wowLfo = null;
  let wowGain = null;
  let rainSource = null;
  let rainGain = null;
  let stepTimer = null;
  let stepCounter = 0;
  let wavePhase = 0;
  let beatPulse = 0;

  let chillEnabled = !reducedMotion;

  function getSavedMute() {
    try {
      return window.localStorage.getItem("lofiles_audio_muted") === "1";
    } catch {
      return false;
    }
  }

  function setSavedMute(muted) {
    try {
      if (muted) window.localStorage.setItem("lofiles_audio_muted", "1");
      else window.localStorage.removeItem("lofiles_audio_muted");
    } catch {
      // Ignore storage blocks in private browsing
    }
  }

  function getStation() {
    return TAPE_STATIONS[stationIdx];
  }

  function syncAudioUI() {
    const pct = Math.round(volume * 100);
    const puckX = TRACK_MIN_X + volume * TRACK_SPAN;
    const station = getStation();

    if (faderPuck) {
      faderPuck.setAttribute("transform", `translate(${puckX.toFixed(1)}, 170)`);
      faderPuck.setAttribute("aria-valuenow", String(pct));
      faderPuck.setAttribute("aria-valuetext", pct === 0 ? "Muted" : `${pct} percent volume`);
    }
    if (faderPuckText) {
      faderPuckText.textContent = pct === 0 ? "00" : String(pct);
    }
    if (faderActiveRail) {
      faderActiveRail.setAttribute("x2", puckX.toFixed(1));
    }
    if (liquidReachRect) {
      // Align liquid reach right at the center of the orange puck (plus translate(10) offset) so the puck acts as the glowing meniscus!
      const reachW = Math.max(0, (puckX - TRACK_MIN_X) + 10);
      liquidReachRect.setAttribute("width", reachW.toFixed(1));
    }

    document.body.classList.toggle("audio-playing", isPlaying && pct > 0);
    document.body.classList.toggle("audio-muted", pct === 0);

    if (vinylPlayBtn) {
      vinylPlayBtn.setAttribute("aria-pressed", String(isPlaying && pct > 0));
    }

    if (synthStatusText) {
      if (isPlaying && pct > 0) {
        synthStatusText.textContent = `PLAYING · ${station.id} · ${station.name} ${station.bpm} BPM`;
      } else if (pct === 0) {
        synthStatusText.textContent = `MUTED · DRAG [●] RIGHT OR TAP [o]`;
      } else {
        synthStatusText.textContent = `TAP [o] TO PLAY · ${station.id} · ${station.name} ${station.bpm} BPM`;
      }
    }

    if (synthHintRight) {
      const cutoffHz = Math.round(650 + volume * 1750);
      synthHintRight.textContent = `DRAG [●] ACROSS FILES · VOL ${pct}% · ${cutoffHz}HZ · 0.00 KB STREAMED`;
    }

    if (chillToggleBtn && chillToggleLabel) {
      chillToggleBtn.setAttribute("aria-pressed", String(isPlaying || chillEnabled));
      chillToggleLabel.textContent = isPlaying ? `LO-FI: ${pct}%` : (chillEnabled ? "LO-FI: READY" : "LO-FI: OFF");
    }
  }

  function applyAudioParams(rampSec) {
    if (!audioCtx || !masterGain || !warmthFilter) return;
    const now = audioCtx.currentTime;
    const targetGain = isPlaying ? Math.max(0.0001, volume * 0.42) : 0.0001;
    const targetCutoff = 650 + volume * 1750; // Muffled rainy-wall 650Hz to warm Rhodes 2400Hz

    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    if (isPlaying && volume > 0) {
      masterGain.gain.exponentialRampToValueAtTime(targetGain, now + rampSec);
    } else {
      masterGain.gain.linearRampToValueAtTime(0.0001, now + Math.min(0.25, rampSec));
    }

    warmthFilter.frequency.cancelScheduledValues(now);
    warmthFilter.frequency.setTargetAtTime(targetCutoff, now, 0.08);
  }

  function initAudioEngine() {
    if (audioCtx) return audioCtx;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;

    audioCtx = new AudioCtor();

    // Master bus + gentle glue compressor + analyser
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0001;

    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.82;
    analyserData = new Uint8Array(analyser.frequencyBinCount);

    const comp = audioCtx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 3;
    comp.attack.value = 0.015;
    comp.release.value = 0.22;

    // Warm 12dB analog low-pass filter controlled by the "." slider
    warmthFilter = audioCtx.createBiquadFilter();
    warmthFilter.type = "lowpass";
    warmthFilter.frequency.value = 650 + volume * 1750;
    warmthFilter.Q.value = 1.05;

    // Dreamy warm analog tape delay loop
    const delayNode = audioCtx.createDelay(1.0);
    delayNode.delayTime.value = 0.34;
    const delayFb = audioCtx.createGain();
    delayFb.gain.value = 0.24;
    const delayTone = audioCtx.createBiquadFilter();
    delayTone.type = "lowpass";
    delayTone.frequency.value = 1350;
    const delayWet = audioCtx.createGain();
    delayWet.gain.value = 0.26;

    delayNode.connect(delayTone);
    delayTone.connect(delayFb);
    delayFb.connect(delayNode);
    delayTone.connect(delayWet);

    synthBus = audioCtx.createGain();
    synthBus.gain.value = 0.78;
    drumBus = audioCtx.createGain();
    drumBus.gain.value = 0.62;

    synthBus.connect(warmthFilter);
    synthBus.connect(delayNode);
    delayWet.connect(warmthFilter);
    drumBus.connect(warmthFilter);

    warmthFilter.connect(comp);
    comp.connect(analyser);
    analyser.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    // Slow 0.42 Hz analog tape wow-and-flutter pitch LFO
    wowLfo = audioCtx.createOscillator();
    wowLfo.type = "sine";
    wowLfo.frequency.value = 0.42;
    wowGain = audioCtx.createGain();
    wowGain.gain.value = 8.5; // +/- 8.5 cents warm cassette drift
    wowLfo.connect(wowGain);
    wowLfo.start();

    // Gentle rainy-window pink/brownian noise + sparse vinyl crackle buffer
    const sr = audioCtx.sampleRate;
    const len = sr * 4;
    const noiseBuf = audioCtx.createBuffer(1, len, sr);
    const ch = noiseBuf.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      let sample = (b0 + b1 + b2) * 0.24;
      // Sparse soft vinyl dust impulse
      if (Math.random() < 0.00022) {
        sample += (Math.random() * 2 - 1) * 0.26;
      }
      ch[i] = sample;
    }

    rainSource = audioCtx.createBufferSource();
    rainSource.buffer = noiseBuf;
    rainSource.loop = true;

    const rainFilter = audioCtx.createBiquadFilter();
    rainFilter.type = "bandpass";
    rainFilter.frequency.value = 880;
    rainFilter.Q.value = 0.55;

    rainGain = audioCtx.createGain();
    rainGain.gain.value = 0.14;

    rainSource.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(comp);
    rainSource.start();

    return audioCtx;
  }

  function triggerNeedleThump() {
    if (!audioCtx || !drumBus) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.08);
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    osc.connect(g);
    g.connect(drumBus);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  function triggerTapeClick() {
    if (!audioCtx || !drumBus) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.035);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
    osc.connect(g);
    g.connect(drumBus);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  function playRhodesChord(freqs, startTime, durationSec) {
    if (!audioCtx || !synthBus) return;
    freqs.forEach((freq, idx) => {
      const t = startTime + idx * 0.022; // Soft human pianist roll
      const voiceGain = audioCtx.createGain();
      const bodyOsc = audioCtx.createOscillator();
      const subOsc = audioCtx.createOscillator();
      const tineOsc = audioCtx.createOscillator();
      const tineGain = audioCtx.createGain();

      bodyOsc.type = "triangle";
      bodyOsc.frequency.setValueAtTime(freq, t);
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(freq, t);

      // Subtle Rhodes bell tine attack
      tineOsc.type = "sine";
      tineOsc.frequency.setValueAtTime(freq * 2.0, t);
      tineGain.gain.setValueAtTime(0.07, t);
      tineGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);

      if (wowGain) {
        wowGain.connect(bodyOsc.detune);
        wowGain.connect(subOsc.detune);
      }

      const amp = idx === 0 ? 0.15 : 0.095;
      voiceGain.gain.setValueAtTime(0.0001, t);
      voiceGain.gain.linearRampToValueAtTime(amp, t + 0.04);
      voiceGain.gain.exponentialRampToValueAtTime(amp * 0.52, t + Math.max(0.3, durationSec * 0.58));
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, t + durationSec + 0.35);

      bodyOsc.connect(voiceGain);
      subOsc.connect(voiceGain);
      tineOsc.connect(tineGain);
      tineGain.connect(voiceGain);
      voiceGain.connect(synthBus);

      bodyOsc.start(t);
      subOsc.start(t);
      tineOsc.start(t);
      const stopAt = t + durationSec + 0.42;
      bodyOsc.stop(stopAt);
      subOsc.stop(stopAt);
      tineOsc.stop(t + 0.26);
    });
  }

  function playSoftKick(t) {
    if (!audioCtx || !drumBus) return;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(102, t);
    osc.frequency.exponentialRampToValueAtTime(46, t + 0.12);
    g.gain.setValueAtTime(0.46, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    osc.connect(g);
    g.connect(drumBus);
    osc.start(t);
    osc.stop(t + 0.26);
    beatPulse = 1.0;
  }

  function playDustyRim(t) {
    if (!audioCtx || !drumBus) return;
    const sr = audioCtx.sampleRate;
    const buf = audioCtx.createBuffer(1, Math.floor(sr * 0.085), sr);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sr * 0.022));
    }
    const src = audioCtx.createBufferSource();
    src.buffer = buf;

    const bp = audioCtx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1150;
    bp.Q.value = 1.4;

    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.22, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);

    src.connect(bp);
    bp.connect(g);
    g.connect(drumBus);
    src.start(t);
  }

  function playVelvetHat(t, accent) {
    if (!audioCtx || !drumBus) return;
    const sr = audioCtx.sampleRate;
    const buf = audioCtx.createBuffer(1, Math.floor(sr * 0.035), sr);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sr * 0.009));
    }
    const src = audioCtx.createBufferSource();
    src.buffer = buf;

    const hp = audioCtx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 5400;

    const g = audioCtx.createGain();
    g.gain.setValueAtTime(accent ? 0.065 : 0.038, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.038);

    src.connect(hp);
    hp.connect(g);
    g.connect(drumBus);
    src.start(t);
  }

  function scheduleNextStep() {
    if (!isPlaying || !audioCtx) return;
    const station = getStation();
    const eighthSec = 60 / station.bpm / 2;
    const now = audioCtx.currentTime + 0.02;
    const stepInBar = stepCounter % 8;
    const barIdx = Math.floor(stepCounter / 8) % station.chords.length;

    // Subtle J-Dilla micro-swing delay on odd 8th notes
    const swingOffset = stepInBar % 2 === 1 ? eighthSec * 0.14 : 0;
    const t = now + swingOffset;

    // Lush Rhodes chord on bar downbeat (and gentle ghost chord on beat 3.5 occasionally)
    if (stepInBar === 0) {
      playRhodesChord(station.chords[barIdx], t, eighthSec * 7.2);
    }

    // Cozy Lo-Fi Boom-Bap pocket (kick on 1 & 5.5, dusty rim on 3 & 7, velvet hat)
    if (stepInBar === 0 || stepInBar === 5) {
      playSoftKick(t);
    }
    if (stepInBar === 2 || stepInBar === 6) {
      playDustyRim(t);
    }
    if (stepInBar % 2 === 0 || stepInBar === 3 || stepInBar === 7) {
      playVelvetHat(t, stepInBar === 2 || stepInBar === 6);
    }

    stepCounter += 1;
    stepTimer = window.setTimeout(scheduleNextStep, eighthSec * 1000);
  }

  async function startPlayback(withNeedleSound) {
    const ctx = initAudioEngine();
    if (!ctx) return false;
    if (volume === 0) {
      volume = 0.18;
      setSavedMute(false);
    }
    try {
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
    } catch {
      return false;
    }
    if (ctx.state !== "running") return false;

    if (!isPlaying) {
      isPlaying = true;
      chillEnabled = true;
      document.body.classList.remove("chill-off");
      if (withNeedleSound) triggerNeedleThump();
      applyAudioParams(1.5);
      if (stepTimer) window.clearTimeout(stepTimer);
      scheduleNextStep();
      syncAudioUI();
    }
    return true;
  }

  function stopPlayback() {
    isPlaying = false;
    if (stepTimer) {
      window.clearTimeout(stepTimer);
      stepTimer = null;
    }
    applyAudioParams(0.24);
    syncAudioUI();
  }

  function togglePlayback() {
    if (isPlaying) {
      stopPlayback();
    } else {
      startPlayback(true);
    }
  }

  function shuffleStation() {
    stationIdx = (stationIdx + 1) % TAPE_STATIONS.length;
    stepCounter = 0;
    if (isPlaying && audioCtx) {
      triggerTapeClick();
      if (stepTimer) window.clearTimeout(stepTimer);
      scheduleNextStep();
    } else {
      startPlayback(true);
    }
    syncAudioUI();
  }

  function setVolumeNormalized(nextVol, autoStartOnSlide) {
    const clamped = Math.max(0, Math.min(1, nextVol));
    volume = clamped;
    if (clamped === 0) {
      setSavedMute(true);
      if (isPlaying) stopPlayback();
    } else {
      setSavedMute(false);
      if (autoStartOnSlide && !isPlaying) {
        startPlayback(false);
      } else {
        applyAudioParams(0.08);
      }
    }
    syncAudioUI();
  }

  // Convert clientX into SVG viewBox x coordinate inside the fader rail
  function clientXToVolume(clientX) {
    if (!wordmarkSvg) return volume;
    const pt = wordmarkSvg.createSVGPoint();
    pt.x = clientX;
    pt.y = 170;
    const ctm = wordmarkSvg.getScreenCTM();
    if (!ctm) return volume;
    const localPt = pt.matrixTransform(ctm.inverse());
    // Account for translate(10, 12) on group
    const xInGroup = localPt.x - 10;
    return Math.max(0, Math.min(1, (xInGroup - TRACK_MIN_X) / TRACK_SPAN));
  }

  // Wire Vinyl Play/Pause Spindle ("o")
  if (vinylPlayBtn) {
    vinylPlayBtn.addEventListener("click", togglePlayback);
    vinylPlayBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        togglePlayback();
      }
    });
  }

  if (captionPlayBtn) {
    captionPlayBtn.addEventListener("click", togglePlayback);
  }

  // Wire Floating "i" Dot Tape Shuffler
  if (tapeShuffleBtn) {
    tapeShuffleBtn.addEventListener("click", shuffleStation);
    tapeShuffleBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        shuffleStation();
      }
    });
  }

  if (captionShuffleBtn) {
    captionShuffleBtn.addEventListener("click", shuffleStation);
  }

  // Wire Draggable Orange "." Period Fader Puck & Track (Mouse + Touch + Keyboard)
  function beginFaderDrag(e) {
    e.preventDefault();
    isDragging = true;
    document.body.classList.add("fader-dragging");
    if (faderPuck && faderPuck.setPointerCapture && e.pointerId !== undefined) {
      try { faderPuck.setPointerCapture(e.pointerId); } catch {}
    }
    setVolumeNormalized(clientXToVolume(e.clientX), true);
  }

  function moveFaderDrag(e) {
    if (!isDragging) return;
    setVolumeNormalized(clientXToVolume(e.clientX), true);
  }

  function endFaderDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    document.body.classList.remove("fader-dragging");
    if (faderPuck && faderPuck.releasePointerCapture && e.pointerId !== undefined) {
      try { faderPuck.releasePointerCapture(e.pointerId); } catch {}
    }
  }

  if (faderPuck) {
    faderPuck.addEventListener("pointerdown", beginFaderDrag);
    faderPuck.addEventListener("pointermove", moveFaderDrag);
    faderPuck.addEventListener("pointerup", endFaderDrag);
    faderPuck.addEventListener("pointercancel", endFaderDrag);
    faderPuck.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        setVolumeNormalized(volume + 0.05, true);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        setVolumeNormalized(volume - 0.05, false);
      } else if (e.key === "Home") {
        e.preventDefault();
        setVolumeNormalized(0, false);
      } else if (e.key === "End") {
        e.preventDefault();
        setVolumeNormalized(1, true);
      } else if (e.key === " ") {
        e.preventDefault();
        togglePlayback();
      }
    });
  }

  if (faderHitTrack) {
    faderHitTrack.addEventListener("pointerdown", beginFaderDrag);
  }

  window.addEventListener("pointermove", moveFaderDrag);
  window.addEventListener("pointerup", endFaderDrag);

  // Wire Header LO-FI Pill Toggle
  if (!chillEnabled) {
    document.body.classList.add("chill-off");
  }

  if (chillToggleBtn) {
    chillToggleBtn.addEventListener("click", () => {
      if (isPlaying) {
        stopPlayback();
      } else {
        chillEnabled = true;
        document.body.classList.remove("chill-off");
        startPlayback(true);
      }
      syncAudioUI();
    });
  }

  // Pause cleanly when tab goes hidden to avoid surprise background sound
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && isPlaying) {
      stopPlayback();
    }
  });

  // Gentle Non-Blocking Low-Volume Autoplay Attempt on Load
  // Only plays if browser immediately permits AudioContext running state (never hijacks nav clicks!)
  if (getSavedMute()) {
    volume = 0;
  } else if (!reducedMotion) {
    window.setTimeout(() => {
      try {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        const ctx = initAudioEngine();
        if (ctx && ctx.state === "running") {
          startPlayback(false);
        }
      } catch {
        // Stay gracefully armed at 18% until user taps "o" or drags "."
      }
    }, 350);
  }

  syncAudioUI();

  // Expose lightweight local state handle for automated QA verification (zero telemetry)
  window.__loFilesAudio = {
    play: () => startPlayback(false),
    pause: () => stopPlayback(),
    setVolume: (v) => setVolumeNormalized(v, true),
    nextTape: () => shuffleStation(),
    getState: () => ({
      isPlaying,
      volume: Math.round(volume * 100),
      station: getStation().id
    })
  };

  /* ---------------------------------------------------------
   * 8. 60FPS Synesthetic Liquid Audio Wave & Dust Motes Loop
   * --------------------------------------------------------- */
  let dustCtx = null;
  let dustW = 0;
  let dustH = 0;
  const motes = [];

  if (dustCanvas && !reducedMotion) {
    dustCtx = dustCanvas.getContext("2d");
    const resizeCanvas = () => {
      dustW = dustCanvas.width = window.innerWidth;
      dustH = dustCanvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    for (let i = 0; i < 24; i += 1) {
      motes.push({
        x: Math.random() * dustW,
        y: Math.random() * dustH,
        r: 0.9 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.11 - Math.random() * 0.22,
        alpha: 0.14 + Math.random() * 0.26
      });
    }
  }

  function buildLiquidPath(baseY, amp, phase, freq) {
    let d = `M 316 ${baseY.toFixed(1)}`;
    for (let x = 356; x <= 916; x += 40) {
      const y = baseY + Math.sin(phase + (x - 316) * freq) * amp + Math.cos(phase * 0.7 + x * 0.011) * (amp * 0.45);
      d += ` L ${x} ${y.toFixed(1)}`;
    }
    return d;
  }

  function animationTick() {
    let audioEnergy = 0;
    if (isPlaying && analyser && analyserData) {
      analyser.getByteFrequencyData(analyserData);
      let sum = 0;
      for (let i = 0; i < 20; i += 1) sum += analyserData[i];
      audioEnergy = sum / (20 * 255);
    }

    beatPulse *= 0.88;
    const motionEnergy = isPlaying ? Math.max(0.18, audioEnergy * 2.2 + beatPulse * 0.45) : 0.08;
    wavePhase += isPlaying ? (0.065 + motionEnergy * 0.06) : 0.022;

    // Update Liquid Audio Waves Masked Inside "f i l e s"
    if (liquidWaveBack && liquidWaveFront && liquidWaveCrest) {
      // Tide height rises smoothly with volume slider + bounces with beat energy!
      const tideY = 190 - (volume * 114) - (isPlaying ? motionEnergy * 18 : 0);
      const ampBack = isPlaying ? (8 + motionEnergy * 16) : 4.5;
      const ampFront = isPlaying ? (6 + motionEnergy * 13) : 3.5;

      const backCurve = buildLiquidPath(tideY - 6, ampBack, wavePhase, 0.018);
      const frontCurve = buildLiquidPath(tideY + 5, ampFront, wavePhase * 1.28 + 1.4, 0.022);

      liquidWaveBack.setAttribute("d", `${backCurve} L 916 248 L 316 248 Z`);
      liquidWaveFront.setAttribute("d", `${frontCurve} L 916 248 L 316 248 Z`);
      liquidWaveCrest.setAttribute("d", frontCurve);
    }

    // Bob the floating "i" dot on every swung kick drum beat
    if (iDotBobGroup && !reducedMotion) {
      const bobY = isPlaying ? -(beatPulse * 10 + audioEnergy * 6) : 0;
      const bobScale = isPlaying ? 1 + beatPulse * 0.09 : 1;
      iDotBobGroup.style.transform = `translateY(${bobY.toFixed(1)}px) scale(${bobScale.toFixed(3)})`;
    }

    // Cozy Lo-Fi floating dust motes
    if (dustCtx && chillEnabled) {
      dustCtx.clearRect(0, 0, dustW, dustH);
      const theme = document.documentElement.getAttribute("data-theme") || "pebble";
      const color = theme === "pebble" ? "58, 55, 48" : "242, 224, 198";
      for (let i = 0; i < motes.length; i += 1) {
        const m = motes[i];
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -6) { m.y = dustH + 6; m.x = Math.random() * dustW; }
        if (m.x < -6) m.x = dustW + 6;
        if (m.x > dustW + 6) m.x = -6;
        dustCtx.beginPath();
        dustCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        dustCtx.fillStyle = `rgba(${color}, ${m.alpha})`;
        dustCtx.fill();
      }
    }

    window.requestAnimationFrame(animationTick);
  }

  if (!reducedMotion) {
    window.requestAnimationFrame(animationTick);
  }

  /* ---------------------------------------------------------
   * 9. Mobile Nav Drawer & Launch Sheet Modal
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
        copyEmailBtn.textContent = "Copied: support@lofiles.app";
      } catch {
        copyEmailBtn.textContent = "Email: support@lofiles.app";
      }
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy support@lofiles.app";
      }, 2400);
    });
  }
})();
