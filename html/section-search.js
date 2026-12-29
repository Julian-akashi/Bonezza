const searchInput = document.querySelector("#section-search");
const searchStatus = document.querySelector("#search-status");
const noResults = document.querySelector("#no-results");
const searchItems = [...document.querySelectorAll("[data-searchable]")];

function filterSection() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  let visibleItems = 0;

  for (const item of searchItems) {
    const matches = item.textContent.toLocaleLowerCase("es").includes(query);
    item.hidden = !matches;
    if (matches) visibleItems += 1;
  }

  noResults.hidden = query === "" || visibleItems > 0;
  searchStatus.textContent = query === ""
    ? ""
    : `${visibleItems} ${visibleItems === 1 ? "resultado" : "resultados"}`;
}

searchInput.addEventListener("input", filterSection);

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});
