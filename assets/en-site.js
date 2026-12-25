"use strict";

const faqFilter = document.querySelector("[data-faq-filter]");
if (faqFilter) {
  const search = faqFilter.querySelector("input");
  const category = faqFilter.querySelector("select");
  const results = faqFilter.querySelector('[role="status"]');
  const items = [...document.querySelectorAll("[data-faq-item]")];

  function updateResults() {
    const words = search.value.normalize("NFKC").toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const item of items) {
      const text = [...item.children].map(part=>part.textContent).join(' ').normalize("NFKC").toLowerCase();
      item.hidden = (category.value !== "" && category.value !== item.dataset.group) ||
        !words.every(word => /^(ai|asr|llm|api|byok)$/.test(word)
          ? new RegExp('(?:^|[^a-z0-9])'+word+'(?:$|[^a-z0-9])').test(text)
          : text.includes(word));
      if (!item.hidden) count += 1;
    }
    items.forEach(item=>{if(item.hidden)item.open=false});
    results.textContent = count === 1 ? "1 result" : count ? `${count} results` : "No results found.";
  }

  search.addEventListener("input", updateResults);
  category.addEventListener("change", updateResults);
  faqFilter.querySelector("[data-faq-clear]").addEventListener("click", () => {
    search.value = "";
    category.value = "";
    updateResults();
    search.focus();
  });
  updateResults();
  faqFilter.hidden = false;
}

const demoReset = document.querySelector("[data-demo-reset]");
if (demoReset) {
  const steps = [...document.querySelectorAll("[data-demo-step]")];
  const status = document.querySelector("[data-demo-status]");
  const correct = document.querySelector("[data-demo-correct]");
  const result = document.querySelector("[data-demo-result]");
  correct.addEventListener("click", () => {
    result.textContent = result.dataset.corrected;
    status.textContent = correct.dataset.success;
  });
  correct.hidden = false;
  demoReset.addEventListener("click", () => {
    for (const step of steps) step.open = false;
    result.textContent = result.dataset.original;
    status.textContent = demoReset.dataset.message;
    steps[0].querySelector("summary").focus();
  });
  demoReset.hidden = false;
}

const copy = document.querySelector("[data-copy-feedback]");
if (copy && navigator.clipboard) {
  copy.addEventListener("click", async () => {
    const status = document.querySelector("[data-copy-status]");
    try {
      await navigator.clipboard.writeText(document.querySelector("#feedback-template").textContent);
      status.textContent = "Feedback template copied.";
    } catch {
      status.textContent = "Copy failed. Select and copy the template above.";
    }
  });
  copy.hidden = false;
}
