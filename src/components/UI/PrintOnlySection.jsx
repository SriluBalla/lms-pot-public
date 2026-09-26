import "@styles/Perm/Print.css";

export default function printOnlySection(sectionOrSelector, options = {}) {
  const {
    pageSize = "Letter",         // "Letter" | "A4"
    margin = "14mm",
    landscape = false,
    className = "",              // extra class on print mount
    inlineCss = "",              // extra inline CSS string
    stylesheetUrls = [],         // array of CSS URLs to inject
    includeSelectors = [],       // other nodes to clone & include (e.g., a legend)
    removeSelectors = [],        // nodes to remove from the cloned tree
    beforeClone,                 // fn: (el: HTMLElement) => void (mutate original)
    afterClone,                  // fn: (clone: HTMLElement) => void (mutate clone)
    headerHtml = "",             // extra HTML before content
    footerHtml = "",             // extra HTML after content
  } = options;

  // Resolve target element (accepts id or any CSS selector)
  let el = null;
  if (typeof sectionOrSelector === "string") {
    el = document.querySelector(sectionOrSelector.startsWith("#")
      ? sectionOrSelector
      : sectionOrSelector.includes("[") || sectionOrSelector.includes(".")
      ? sectionOrSelector
      : `#${sectionOrSelector}`);
  } else {
    el = sectionOrSelector;
  }
  if (!el) {
    console.warn(`[printOnlySection] Target not found:`, sectionOrSelector);
    return;
  }

  beforeClone?.(el);

  // Clone target
  const mainClone = el.cloneNode(true);

  // Remove unwanted nodes from the clone
  if (removeSelectors?.length) {
    removeSelectors.forEach(sel => {
      mainClone.querySelectorAll(sel).forEach(n => n.remove());
    });
  }

  // Build mount
  const mount = document.createElement("div");
  mount.id = "__print_mount__";
  if (className) mount.className = className;

  // Main content
  const main = document.createElement("main");
  main.className = "print-main";
  main.appendChild(mainClone);

  // Append any included extra elements (cloned)
  includeSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(node => {
      main.appendChild(node.cloneNode(true));
    });
  });

  afterClone?.(mainClone);
  mount.appendChild(main);

  // Optional footer
  if (footerHtml) {
    const footer = document.createElement("footer");
    footer.className = "print-footer";
    footer.innerHTML = footerHtml;
    mount.appendChild(footer);
  }

  // Create shadow root (isolates print styles from app CSS)
  const host = document.createElement("div");
  host.id = "__print_host__";
  const shadow = host.attachShadow({ mode: "open" });

  // Base + injected styles
  const style = document.createElement("style");
  style.textContent = `
    @page { size: ${pageSize}${landscape ? " landscape" : ""}; margin: ${margin}; }
    ${inlineCss || ""} 
  `;

  // Link external styles (optional)
  const links = stylesheetUrls.map(url => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    return link;
  });

  // Mount markup into shadow DOM
  shadow.appendChild(style);
  links.forEach(l => shadow.appendChild(l));
  shadow.appendChild(mount);

  // Add class to <body> to hide the app (CSS below)
  document.body.classList.add("print-only-mount");
  document.body.appendChild(host);

  // Cleanup after print
  const cleanup = () => {
    document.body.classList.remove("print-only-mount");
    host.remove();
    window.removeEventListener("afterprint", cleanup);
    if (mql?.removeEventListener) mql.removeEventListener("change", onChange);
    else if (mql?.removeListener) mql.removeListener(onChange);
  };
  const onChange = (e) => { if (!e.matches) cleanup(); };
  window.addEventListener("afterprint", cleanup);

  const mql = window.matchMedia?.("print");
  if (mql?.addEventListener) mql.addEventListener("change", onChange);
  else if (mql?.addListener) mql.addListener(onChange);

  // Print!
  window.print();
  setTimeout(cleanup, 2000); // fallback
}
