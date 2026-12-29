/* Lo Files Launch-Ready App Store Switch
 * Flip APP_STORE_LIVE to true in 1 line the instant Apple approves ID 6853596483.
 * Activates https://apps.apple.com/app/id6853596483 and the Safari Smart App Banner
 * (<meta name="apple-itunes-app" content="app-id=6853596483">) across every page.
 * Zero cookies, zero trackers, zero third-party requests.
 */
(function () {
  "use strict";

  // Flip this 1 line to true the instant Apple approves App ID 6853596483:
  var APP_STORE_LIVE = false;
  if (typeof window.APP_STORE_LIVE === "boolean") {
    APP_STORE_LIVE = window.APP_STORE_LIVE;
  }
  var APP_STORE_ID = "6853596483";
  var APP_STORE_URL = "https://apps.apple.com/app/id" + APP_STORE_ID;
  var NOTIFY_EMAIL = "hello@lofiles.app";
  var NOTIFY_MAILTO =
    "mailto:" +
    NOTIFY_EMAIL +
    "?subject=Notify%20me%20when%20Lo%20Files%20is%20live";
  var STATUS_PRELAUNCH = "Submitted to App Store - Live This Week";
  var STATUS_LIVE = "Now Live on the iOS App Store (iOS 17+)";

  window.LOFILES_LAUNCH = {
    APP_STORE_LIVE: APP_STORE_LIVE,
    APP_STORE_ID: APP_STORE_ID,
    APP_STORE_URL: APP_STORE_URL,
    NOTIFY_EMAIL: NOTIFY_EMAIL,
    NOTIFY_MAILTO: NOTIFY_MAILTO,
    STATUS_TEXT: APP_STORE_LIVE ? STATUS_LIVE : STATUS_PRELAUNCH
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

  function applyLaunchConfig() {
    var statusNodes = document.querySelectorAll("[data-launch-status]");
    for (var i = 0; i < statusNodes.length; i += 1) {
      var node = statusNodes[i];
      var liveStatus = node.getAttribute("data-live-status") || STATUS_LIVE;
      var preStatus =
        node.getAttribute("data-prelaunch-status") || STATUS_PRELAUNCH;
      node.textContent = APP_STORE_LIVE ? liveStatus : preStatus;
    }

    var ctaNodes = document.querySelectorAll("[data-appstore-url], [data-appstore-cta]");
    for (var j = 0; j < ctaNodes.length; j += 1) {
      var el = ctaNodes[j];
      var labelTarget = el.querySelector("[data-cta-label]") || el;
      var liveLabel = el.getAttribute("data-live-label");
      var preLabel = el.getAttribute("data-prelaunch-label");

      if (APP_STORE_LIVE) {
        el.setAttribute("href", APP_STORE_URL);
        if (el.hasAttribute("data-appstore-url")) {
          el.setAttribute("data-appstore-url", APP_STORE_URL);
        }
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        if (liveLabel) {
          labelTarget.textContent = liveLabel;
        }
      } else {
        if (el.hasAttribute("data-appstore-cta")) {
          el.setAttribute("href", NOTIFY_MAILTO);
          el.removeAttribute("target");
          el.removeAttribute("rel");
          if (preLabel) {
            labelTarget.textContent = preLabel;
          }
        }
      }
    }
    var prelaunchOnlyNodes = document.querySelectorAll("[data-prelaunch-only]");
    for (var k = 0; k < prelaunchOnlyNodes.length; k += 1) {
      prelaunchOnlyNodes[k].hidden = APP_STORE_LIVE;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyLaunchConfig);
  } else {
    applyLaunchConfig();
  }
})();
