const menu = document.querySelector(".language-menu");
function syncLinks() {
  for (const link of menu.querySelectorAll("a")) {
    const target = new URL(link.href);
    target.hash = location.hash;
    target.search = location.pathname.includes("/contact/") ? location.search : "";
    link.href = target.href;
  }
}
menu.addEventListener("toggle", syncLinks);
window.addEventListener("hashchange", syncLinks);
document.addEventListener("pointerdown", event => {
  if (!menu.contains(event.target)) menu.open = false;
});
menu.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
syncLinks();
