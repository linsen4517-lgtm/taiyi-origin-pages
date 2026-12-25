"use strict";
const find = selector => document.querySelector(selector);
function picker(selector, change) {
  const options = [...document.querySelectorAll(selector + " button")];
  options.forEach((option, index) => option.addEventListener("click", () => {
    options.forEach(item => item.setAttribute("aria-pressed", String(item === option)));
    change(index);
  }));
}
picker(".gallery .picker", active => {
  document.querySelectorAll(".showcase").forEach((slide, index) => slide.hidden = active !== index);
});
const viewer = find("dialog");
document.querySelectorAll(".zoom").forEach(link => link.addEventListener("click", event => {
  if (!viewer?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const image = viewer.querySelector("img");
  const source = link.closest(".showcase")?.querySelector("img");
  image.alt = source?.alt || link.textContent;
  image.src = link.href;
  viewer.classList.remove("magnified");
  viewer.showModal();
}));
viewer?.addEventListener("click", event => {
  if (event.target.tagName !== "IMG") return viewer.close();
  viewer.classList.toggle("magnified");
  viewer.scrollTop = 0;
});
