/* Lo Files App Store Smart Link & Banner Switch
 * Flip APP_STORE_LIVE to true in 1 line to activate the direct App Store link
 * (https://apps.apple.com/app/id6853596483) and Safari Smart App Banner
 * (<meta name="apple-itunes-app" content="app-id=6853596483">) across every page.
 * Zero cookies, zero trackers, zero third-party requests.
 */
(function () {
  "use strict";

  // Flip this 1 line to true to activate direct App Store download links across all pages:
  var APP_STORE_LIVE = false;
  if (typeof window.APP_STORE_LIVE === "boolean") {
    APP_STORE_LIVE = window.APP_STORE_LIVE;
  }

  var APP_STORE_ID = "6853596483";
  var APP_STORE_URL = "https://apps.apple.com/app/id" + APP_STORE_ID;
  var DEFAULT_LIVE_LABEL = "Download on the App Store";
  var DEFAULT_LIVE_STATUS = "Available on the App Store · iOS 17+";

  window.LOFILES_APP = {
    APP_STORE_LIVE: APP_STORE_LIVE,
    APP_STORE_ID: APP_STORE_ID,
    APP_STORE_URL: APP_STORE_URL
  };

  // Inject Safari Smart App Banner meta tag immediately in <head> when live
  if (APP_STORE_LIVE && document.head) {
    var existing = document.head.querySelector('meta[name="apple-itunes-app"]');
    if (!existing) {
      var meta = document.createElement("meta");
      meta.name = "apple-itunes-app";
      meta.content = "app-id=" + APP_STORE_ID;
      document.head.appendChild(meta);
    }
  }

  function applyAppStoreLinks() {
    if (!APP_STORE_LIVE) {
      return;
    }

    var statusNodes = document.querySelectorAll("[data-app-status]");
    for (var i = 0; i < statusNodes.length; i += 1) {
      var statusNode = statusNodes[i];
      statusNode.textContent =
        statusNode.getAttribute("data-live-status") || DEFAULT_LIVE_STATUS;
    }

    var ctaNodes = document.querySelectorAll("[data-appstore-cta]");
    for (var j = 0; j < ctaNodes.length; j += 1) {
      var el = ctaNodes[j];
      var labelTarget = el.querySelector("[data-cta-label]") || el;
      var liveLabel = el.getAttribute("data-live-label") || DEFAULT_LIVE_LABEL;

      el.setAttribute("href", APP_STORE_URL);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      labelTarget.textContent = liveLabel;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyAppStoreLinks);
  } else {
    applyAppStoreLinks();
  }
})();
