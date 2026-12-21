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
  event.preventDefault();
  viewer.querySelector("img").src = link.href;
  viewer.showModal();
}));
viewer?.addEventListener("click", event => {
  if (event.target !== viewer.querySelector("img")) viewer.close();
});
