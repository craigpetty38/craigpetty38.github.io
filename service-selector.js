(() => {
  const SELECTOR = '[data-service-select], select[name="service"], #service';
  const ALLOWED_SERVICES = new Set(["new-app", "features-fixes", "maintenance"]);

  function readServiceParam() {
    const searchParams = new URLSearchParams(window.location.search);
    const fromQuery = searchParams.get("service");
    if (fromQuery) return fromQuery.toLowerCase();

    const hash = window.location.hash || "";
    const queryIndex = hash.indexOf("?");
    if (queryIndex === -1) return null;

    const hashParams = new URLSearchParams(hash.slice(queryIndex + 1));
    const fromHash = hashParams.get("service");
    return fromHash ? fromHash.toLowerCase() : null;
  }

  function applyServiceSelection(selectEl, value) {
    if (!selectEl || !value || !ALLOWED_SERVICES.has(value)) return;
    const option = Array.from(selectEl.options).find(
      (opt) => opt.value.toLowerCase() === value
    );
    if (!option) return;

    selectEl.value = option.value;
    selectEl.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function syncFromCtaClicks() {
    document.addEventListener("click", (event) => {
      const link = event.target.closest('a[href*="service="]');
      if (!link) return;

      const href = link.getAttribute("href") || "";
      const queryIndex = href.indexOf("?");
      if (queryIndex === -1) return;

      const service = new URLSearchParams(href.slice(queryIndex + 1)).get("service");
      if (!service) return;

      const selectEl = document.querySelector(SELECTOR);
      applyServiceSelection(selectEl, service.toLowerCase());
    });
  }

  function init() {
    const selectEl = document.querySelector(SELECTOR);
    applyServiceSelection(selectEl, readServiceParam());
    syncFromCtaClicks();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

  window.addEventListener("hashchange", () => {
    const selectEl = document.querySelector(SELECTOR);
    applyServiceSelection(selectEl, readServiceParam());
  });
})();