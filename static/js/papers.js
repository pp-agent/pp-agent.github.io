document.addEventListener("DOMContentLoaded", () => {
  const sections = Array.from(document.querySelectorAll("[data-collapsible=\"true\"]"));

  const needsClamp = (textEl) => {
    if (!textEl) return false;
    // Using clamp, so compare scroll vs client to see if overflow exists.
    return textEl.scrollHeight - 2 > textEl.clientHeight;
  };

  const refresh = (section, forceCollapse = false) => {
    const text = section.querySelector("p");
    const toggle = section.querySelector(".tile-toggle");
    if (!text || !toggle) return;

    if (forceCollapse) {
      section.classList.remove("expanded");
      toggle.textContent = "展开";
      toggle.setAttribute("aria-expanded", "false");
      toggle.classList.remove("is-hidden");
    }

    const overflow = needsClamp(text);
    if (!overflow) {
      toggle.classList.add("is-hidden");
      section.classList.add("expanded");
      toggle.setAttribute("aria-expanded", "true");
    } else {
      toggle.classList.remove("is-hidden");
      if (!section.classList.contains("expanded")) {
        toggle.textContent = "展开";
        toggle.setAttribute("aria-expanded", "false");
      }
    }
  };

  sections.forEach((section) => {
    const toggle = section.querySelector(".tile-toggle");
    const text = section.querySelector("p");
    if (!toggle || !text) return;

    refresh(section);

    toggle.addEventListener("click", () => {
      const expanded = section.classList.toggle("expanded");
      toggle.textContent = expanded ? "收起" : "展开";
      toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
      if (!expanded) {
        // Re-check after collapsing in case layout changed.
        refresh(section);
      }
    });
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      sections.forEach((section) => {
        if (!section.classList.contains("expanded")) {
          refresh(section);
        }
      });
    }, 160);
  });
});
