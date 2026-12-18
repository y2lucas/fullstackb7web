const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const statusElement = document.querySelector("#status");
const resultsElement = document.querySelector("#results");

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (!searchTerm) {
        showStatus("Digite um termo para pesquisar.", true);
        return;
    }

    await searchRepositories(searchTerm);
});

async function searchRepositories(searchTerm) {
    showStatus("Buscando repositórios...");

    try {
        const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(searchTerm)}&sort=stars&per_page=10`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Erro HTTP ${response.status}`);
        }

        const data = await response.json();
        renderRepositories(data.items);
    } catch (error) {
        console.error(error);
        showStatus("Não foi possível concluir a busca. Tente novamente em instantes.", true);
    }
}

function renderRepositories(repositories) {
    resultsElement.replaceChildren();

    if (!repositories || repositories.length === 0) {
        showStatus("Nenhum repositório foi encontrado para essa busca.");
        return;
    }

    statusElement.replaceChildren();
    statusElement.classList.remove("error");

    repositories.forEach((repository) => {
        const article = document.createElement("article");
        article.className = "repository";

        const avatar = document.createElement("img");
        avatar.className = "repository-avatar";
        avatar.src = repository.owner.avatar_url;
        avatar.alt = `Foto de ${repository.owner.login}`;

        const content = document.createElement("div");
        content.className = "repository-content";

        const title = document.createElement("h2");
        const titleLink = document.createElement("a");
        titleLink.href = repository.html_url;
        titleLink.target = "_blank";
        titleLink.rel = "noopener noreferrer";
        titleLink.textContent = repository.full_name;
        title.append(titleLink);

        const description = document.createElement("p");
        description.textContent = repository.description || "Sem descrição.";

        const meta = document.createElement("div");
        meta.className = "repository-meta";
        meta.append(
            createMetaItem(`Autor: ${repository.owner.login}`),
            createMetaItem(`Linguagem: ${repository.language || "Não informada"}`),
            createMetaItem(`Estrelas: ${repository.stargazers_count}`)
        );

        const repositoryLink = document.createElement("a");
        repositoryLink.className = "repository-link";
        repositoryLink.href = repository.html_url;
        repositoryLink.target = "_blank";
        repositoryLink.rel = "noopener noreferrer";
        repositoryLink.textContent = "Ver no GitHub";

        content.append(title, description, meta, repositoryLink);
        article.append(avatar, content);
        resultsElement.append(article);
    });
}

function createMetaItem(text) {
    const item = document.createElement("span");
    item.textContent = text;
    return item;
}

function showStatus(message, isError = false) {
    resultsElement.replaceChildren();
    statusElement.replaceChildren();
    statusElement.classList.toggle("error", isError);

    const paragraph = document.createElement("p");
    paragraph.textContent = message;
    statusElement.append(paragraph);
}
