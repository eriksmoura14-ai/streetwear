const tag = new URLSearchParams(window.location.search).get("tag");
const filters = document.querySelectorAll(".guia-assuntos a");
const activeFilter = [...filters].find(link => new URL(link.href).searchParams.get("tag") === tag);

if (activeFilter) {
    activeFilter.setAttribute("aria-current", "true");

    if (tag) {
        const articles = [...document.querySelectorAll("[data-tags]")];
        articles.forEach(article => {
            article.hidden = !article.dataset.tags.split(" ").includes(tag);
        });

        const count = articles.filter(article => !article.hidden).length;
        const result = count === 1 ? "1 guia" : count + " guias";
        document.getElementById("guia-resultados").textContent =
            result + " sobre " + activeFilter.textContent + ".";
    }
}
