const theme = document.getElementById("theme");
const search = document.getElementById("search");
const modules = document.querySelectorAll("#modules article");
const noResults = document.getElementById("no-results");

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
}

theme.addEventListener("click", () => {
    document.body.classList.toggle("light");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("light")
            ? "light" : "dark"
    );
});

search.addEventListener("input", () => {
    const query = search.value.toLowerCase().trim();
    let count = 0;

    modules.forEach(module => {
        const match = module.textContent.toLowerCase().includes(query);
        module.hidden = !match;
        if (match) count++;
    });

    noResults.hidden = count !== 0;
});
