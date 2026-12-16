"use strict";

const form = document.querySelector(".search");
const field = document.querySelector("#busca");
const shortcut = form.querySelector("kbd");
const clear = form.querySelector("button");
const filters = document.querySelector(".filters");
const tabs = [...filters.querySelectorAll("button")];
const plans = document.querySelector("#planos");
const apps = document.querySelector("#programas");
const installer = document.querySelector("#instalador");
const empty = document.querySelector("#sem-resultados");
const message = document.querySelector("#status");
const sections = [plans, apps, installer];
const links = [...document.querySelectorAll("nav a")];
let area = "todos";

function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\bcld\s*(ii|2)\b/g, "cld2").replace(/\bcld\s*(i|1)\b/g, "cld1")
    .replace(/[^a-z0-9]+/g, " ").trim();
}

const entries = [...document.querySelectorAll("[data-tags]")].map(element => ({
  element,
  area: element.dataset.area,
  words: normalize(element.innerText + " " + element.dataset.tags),
  section: element.closest("section")
}));

function render() {
  const query = normalize(field.value);
  const tokens = query.split(" ");
  const counts = new Map(sections.map(el => [el, 0]));
  const matchingAreas = new Set();
  for (const { element, area: course, words, section } of entries) {
    const matches = tokens.every(word =>
      ["ps", "bd", "am", "fm", "pdm"].includes(word)
        ? words.split(" ").includes(word)
        : words.includes(word));
    if (matches && course) matchingAreas.add(course);
    const visible = matches && (!course || area === "todos" || area === course);
    element.hidden = !visible;
    if (visible) counts.set(section, counts.get(section) + 1);
  }
  let total = 0;
  for (const [section, n] of counts) {
    section.hidden = !n;
    total += n;
  }
  for (const tab of tabs) {
    tab.disabled = tab.dataset.area !== "todos" && !matchingAreas.has(tab.dataset.area);
    tab.setAttribute("aria-pressed", String(tab.dataset.area === area));
  }
  shortcut.hidden = !!field.value;
  clear.hidden = !field.value;
  empty.hidden = total > 0;
  const count = counts.get(plans);
  message.textContent = query
    ? total + (total === 1 ? " material encontrado." : " materiais encontrados.")
    : count + (count === 1 ? " plano de ensino." : " planos de ensino.");
}

function resetSearch(focus) {
  field.value = "";
  area = "todos";
  render();
  if (focus) field.focus();
}

field.addEventListener("input", () => {
  area = "todos";
  render();
});

form.addEventListener("reset", event => {
  event.preventDefault();
  resetSearch(true);
});
empty.querySelector("button").addEventListener("click", () => resetSearch(true));
form.addEventListener("submit", event => {
  event.preventDefault();
  const target = sections.find(section => !section.hidden);
  if (target) {
    target.querySelector("h2").focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  } else {
    field.focus();
  }
});

tabs.forEach(tab => tab.addEventListener("click", () => {
  area = tab.dataset.area;
  render();
}));
document.addEventListener("keydown", event => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
  if (event.key === "/" && event.target !== field) {
    event.preventDefault();
    field.focus();
    field.select();
  }
  if (event.key === "Escape" && event.target === field) resetSearch(true);
});

function highlightSection() {
  for (const link of links) {
    if (location.hash === link.hash) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener("click", () => {
    if (field.value) resetSearch(false);
  });
}
window.addEventListener("hashchange", highlightSection);
form.hidden = false;
filters.hidden = false;
highlightSection();
render();
