/* Lo Files Flagship Interactive Motion & Airplane-Mode OCR Demo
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
      keywords: "tax invoice gst macbook pro serial warranty business expense receipt",
      ocr: "TAX INVOICE #IN-904821 · GSTIN 29AABCA1234F1Z5 · MACBOOK PRO 14-INCH · CGST 9% · SGST 9% · SERIAL C02Z91KLM · PAID IN FULL"
    },
    {
      id: "tax-invoice-design",
      name: "IMG_3904_Studio_Invoice.PNG",
      tag: "IMG",
      source: "Photos · Screenshot",
      date: "Feb 11 · 11:05",
      size: "980 KB",
      keywords: "tax invoice consulting freelance payment due net 15 billing statement",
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
      keywords: "rent agreement lease security deposit landlord notice period monthly flat apartment",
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
      keywords: "upi receipt paid gpay phonepe utr transaction electricity bill transfer",
      ocr: "UPI RECEIPT · PAID INR 2,480 TO BESCOM POWER · UPI TRANSACTION ID 418920441209 · STATUS: COMPLETED · DEBITED FROM HDFC"
    },
    {
      id: "upi-receipt-cab",
      name: "IMG_4980_Airport_UPI.PNG",
      tag: "IMG",
      source: "Photos · Screenshot",
      date: "Mar 21 · 05:18",
      size: "540 KB",
      keywords: "upi receipt airport cab taxi fare expense reimbursement utr",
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
   * 2. Scroll Progress Hairline & Subtle Hero Kinetic Drift
   * --------------------------------------------------------- */
  const progressBar = document.getElementById("scrollProgressBar");
  const driftLines = Array.from(document.querySelectorAll("[data-drift]"));
  let scrollTicking = false;

  function onScrollFrame() {
    scrollTicking = false;
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (!reducedMotion && driftLines.length && window.scrollY < window.innerHeight * 1.15) {
      const y = window.scrollY;
      driftLines.forEach((line) => {
        const factor = parseFloat(line.getAttribute("data-drift") || "0");
        const offset = Math.max(-36, Math.min(36, y * factor));
        line.style.setProperty("--drift", `${offset.toFixed(1)}px`);
      });
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );
  onScrollFrame();

  /* ---------------------------------------------------------
   * 3. Scroll Reveal Observer
   * --------------------------------------------------------- */
  const revealNodes = document.querySelectorAll(".reveal");
  if (!reducedMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealNodes.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min(idx % 3, 2) * 70}ms`;
      io.observe(el);
    });
  } else {
    revealNodes.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------------------------------------------------------
   * 4. Bento Spotlight Sheen & Subtle Magnetic Pill Buttons
   * --------------------------------------------------------- */
  if (!reducedMotion) {
    document.querySelectorAll(".bento-card").forEach((card) => {
      let raf = 0;
      card.addEventListener("pointermove", (e) => {
        if (raf) return;
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
          card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        });
      });
    });

    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ---------------------------------------------------------
   * 5. Interactive Live Airplane-Mode OCR Playground
   * --------------------------------------------------------- */
  const searchInput = document.getElementById("demoSearchInput");
  const clearBtn = document.getElementById("demoClearBtn");
  const resultsEl = document.getElementById("demoResults");
  const matchCountEl = document.getElementById("demoMatchCount");
  const latencyChip = document.getElementById("demoLatencyChip");
  const telemetryLatency = document.getElementById("telemetryLatency");
  const demoChips = Array.from(document.querySelectorAll(".demo-chip"));
  const airplaneToggle = document.getElementById("airplaneToggle");
  const airplaneSub = document.getElementById("airplaneSub");
  const airplaneNote = document.getElementById("airplaneNote");
  const iosAirplaneBadge = document.getElementById("iosAirplaneBadge");
  const inspectorFile = document.getElementById("inspectorFile");
  const inspectorMeta = document.getElementById("inspectorMeta");
  const inspectorText = document.getElementById("inspectorText");
  const inspectorCopy = document.getElementById("inspectorCopy");

  let selectedId = LOCAL_LIBRARY[0].id;

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightText(text, query) {
    const safe = escapeHtml(text);
    const tokens = query
      .trim()
      .split(/\s+/)
      .filter((t) => t.length >= 2)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!tokens.length) return safe;
    const re = new RegExp(`(${tokens.join("|")})`, "gi");
    return safe.replace(re, "<mark>$1</mark>");
  }

  function selectInspector(item) {
    if (!item || !inspectorFile || !inspectorText || !inspectorMeta) return;
    selectedId = item.id;
    inspectorFile.textContent = item.name;
    inspectorMeta.textContent = `${item.source} · ${item.size}`;
    inspectorText.textContent = item.ocr;
    if (inspectorCopy) {
      inspectorCopy.textContent = "Copy OCR Text";
    }
    resultsEl?.querySelectorAll(".result-card").forEach((card) => {
      card.classList.toggle("is-selected", card.getAttribute("data-id") === item.id);
    });
  }

  function runLocalSearch(rawQuery, flashLatency) {
    const query = rawQuery.trim().toLowerCase();
    const tokens = query.split(/\s+/).filter(Boolean);

    const matches = !tokens.length
      ? LOCAL_LIBRARY.slice(0, 5)
      : LOCAL_LIBRARY.filter((item) => {
          const haystack = `${item.name} ${item.source} ${item.keywords} ${item.ocr}`.toLowerCase();
          return tokens.every((tok) => haystack.includes(tok));
        });

    // Deterministic snappy latency between 0.06s and 0.11s based on query hash
    let hash = 7;
    for (let i = 0; i < query.length; i += 1) {
      hash = (hash * 31 + query.charCodeAt(i)) % 55;
    }
    const ms = query ? 62 + hash : 78;
    const secLabel = `${(ms / 1000).toFixed(2)}s`;

    if (latencyChip) {
      latencyChip.textContent = `${secLabel} · 0 B SENT`;
      if (flashLatency) {
        latencyChip.classList.add("is-flash");
        window.setTimeout(() => latencyChip.classList.remove("is-flash"), 420);
      }
    }
    if (telemetryLatency) {
      telemetryLatency.textContent = `${ms} ms`;
    }
    if (matchCountEl) {
      matchCountEl.textContent = query
        ? `${matches.length} OCR ${matches.length === 1 ? "MATCH" : "MATCHES"} · 12,647 INDEXED`
        : "SHOWING TOP 5 OF 12,647 LOCAL ITEMS";
    }

    demoChips.forEach((chip) => {
      const chipQ = (chip.getAttribute("data-query") || "").toLowerCase();
      chip.classList.toggle("is-active", chipQ === query);
    });

    if (!resultsEl) return;

    if (!matches.length) {
      resultsEl.innerHTML =
        '<div class="result-empty">No local OCR matches for that term in the sample library. Try <strong>flight ticket</strong>, <strong>tax invoice</strong>, <strong>passport</strong>, <strong>rent agreement</strong>, <strong>upi receipt</strong>, or <strong>wifi</strong>.</div>';
      return;
    }

    const activeMatch = matches.find((m) => m.id === selectedId) || matches[0];
    selectedId = activeMatch.id;

    resultsEl.innerHTML = matches
      .map(
        (item) => `
      <button type="button" class="result-card ${item.id === selectedId ? "is-selected" : ""}" data-id="${item.id}">
        <span class="result-thumb" aria-hidden="true">
          <span>${escapeHtml(item.tag)}</span>
          <span class="result-thumb__bars">
            <span></span><span></span><span></span>
          </span>
        </span>
        <span class="result-body">
          <span class="result-head">
            <span class="result-name">${highlightText(item.name, query)}</span>
            <span class="result-type">${escapeHtml(item.tag)}</span>
          </span>
          <p class="result-snippet">${highlightText(item.ocr, query)}</p>
          <span class="result-foot">
            <span>${escapeHtml(item.source)}</span>
            <span>·</span>
            <span>${escapeHtml(item.date)}</span>
            <span>·</span>
            <span>${escapeHtml(item.size)}</span>
          </span>
        </span>
      </button>`
      )
      .join("");

    selectInspector(activeMatch);
  }

  if (resultsEl) {
    resultsEl.addEventListener("click", (e) => {
      const card = e.target.closest(".result-card");
      if (!card) return;
      const item = LOCAL_LIBRARY.find((entry) => entry.id === card.getAttribute("data-id"));
      if (item) selectInspector(item);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      runLocalSearch(searchInput.value, true);
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      runLocalSearch("", true);
      searchInput.focus();
    });
  }

  demoChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const q = chip.getAttribute("data-query") || "";
      if (searchInput) searchInput.value = q;
      runLocalSearch(q, true);
    });
  });

  if (airplaneToggle) {
    airplaneToggle.addEventListener("click", () => {
      const next = airplaneToggle.getAttribute("aria-pressed") !== "true";
      airplaneToggle.setAttribute("aria-pressed", String(next));
      if (airplaneSub) {
        airplaneSub.textContent = next
          ? "ON · 0 BYTES SENT · 0 NETWORK CALLS"
          : "OFF · STILL 0 BYTES SENT";
      }
      if (iosAirplaneBadge) {
        iosAirplaneBadge.textContent = next
          ? "AIRPLANE MODE: ON · 0 B"
          : "OFFLINE ENGINE · 0 B";
      }
      if (airplaneNote) {
        airplaneNote.textContent = next
          ? "Radio antennas disconnected. Apple Vision OCR and local full-text search continue at full speed."
          : "Even with Wi-Fi enabled, Lo Files never opens a network socket or uploads your photos.";
      }
    });
  }

  if (inspectorCopy && inspectorText) {
    inspectorCopy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(inspectorText.textContent || "");
        inspectorCopy.textContent = "Copied Locally";
        window.setTimeout(() => {
          inspectorCopy.textContent = "Copy OCR Text";
        }, 1600);
      } catch (_) {
        inspectorCopy.textContent = "Ready to Copy";
      }
    });
  }

  // Smooth jump to demo & focus search bar
  document.querySelectorAll("[data-focus-demo]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      window.setTimeout(() => {
        searchInput?.focus({ preventScroll: true });
      }, 450);
    });
  });

  // Initial demo state
  if (searchInput) {
    searchInput.value = "flight ticket";
    runLocalSearch("flight ticket", false);
  }

  /* ---------------------------------------------------------
   * 6. Bento Card Theme Preview Switcher
   * --------------------------------------------------------- */
  const themePreview = document.getElementById("themePreviewBox");
  const themeLabel = document.getElementById("themePreviewLabel");
  const themeMeta = document.getElementById("themePreviewMeta");
  const THEME_DATA = {
    ivory: { label: "Warm Ivory", meta: "Gallery Paper · Charcoal Ink" },
    obsidian: { label: "Obsidian Mint", meta: "OLED Black · Signal Mint" },
    dusk: { label: "Lo-Fi Dusk", meta: "Twilight Slate · Soft Contrast" }
  };

  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const choice = btn.getAttribute("data-theme-choice") || "ivory";
      document.querySelectorAll("[data-theme-choice]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      if (themePreview) themePreview.setAttribute("data-theme", choice);
      if (themeLabel && THEME_DATA[choice]) themeLabel.textContent = THEME_DATA[choice].label;
      if (themeMeta && THEME_DATA[choice]) themeMeta.textContent = THEME_DATA[choice].meta;
    });
  });

  /* ---------------------------------------------------------
   * 7. Smooth FAQ Accordion
   * --------------------------------------------------------- */
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
        openItem.classList.remove("is-open");
        openItem.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------------------------------------------------------
   * 8. Mobile Navigation Drawer
   * --------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function closeDrawer() {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const next = navToggle.getAttribute("aria-expanded") !== "true";
      navToggle.setAttribute("aria-expanded", String(next));
      mobileDrawer.classList.toggle("is-open", next);
      mobileDrawer.setAttribute("aria-hidden", String(!next));
    });

    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", closeDrawer);
    });
  }

  /* ---------------------------------------------------------
   * 9. App Store Launch Modal (1-attribute swap ready)
   * --------------------------------------------------------- */
  const launchModal = document.getElementById("launchModal");
  const launchModalClose = document.getElementById("launchModalClose");
  const launchModalDone = document.getElementById("launchModalDone");

  function openLaunchModal() {
    if (!launchModal) return;
    launchModal.classList.add("is-open");
    launchModal.setAttribute("aria-hidden", "false");
    launchModalClose?.focus();
  }

  function closeLaunchModal() {
    if (!launchModal) return;
    launchModal.classList.remove("is-open");
    launchModal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-appstore-url]").forEach((cta) => {
    cta.addEventListener("click", (e) => {
      const url = cta.getAttribute("data-appstore-url") || "";
      // Swap data-appstore-url to the live /app/lo-files/id... URL on launch day to open directly
      if (url === "https://apps.apple.com" || url === "#appstore-soon") {
        e.preventDefault();
        openLaunchModal();
      }
    });
  });

  launchModalClose?.addEventListener("click", closeLaunchModal);
  launchModalDone?.addEventListener("click", closeLaunchModal);
  launchModal?.addEventListener("click", (e) => {
    if (e.target === launchModal) closeLaunchModal();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLaunchModal();
      closeDrawer();
    }
  });
})();
