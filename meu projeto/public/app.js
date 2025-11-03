
async function carregarDestaques() {
    const container = document.getElementById("carousel-inner");
    if(!container) return;

    const res = await fetch("http://localhost:3000/jogos");
    const jogos = await res.json();
    const destaques = jogos.filter(j => j.destaque);

    destaques.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = `carousel-item ${index===0?'active':''}`;
        div.innerHTML = `
            <img src="${item.imagem_principal}" class="d-block w-100" alt="${item.nome}">
            <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 p-2 rounded">
                <h5>${item.nome}</h5>
                <p>${item.descricao}</p>
                <a href="detalhe.html?id=${item.id}" class="btn btn-light btn-sm">Ver detalhes</a>
            </div>
        `;
        container.appendChild(div);
    });
}


async function carregarCards() {
    const container = document.getElementById("cards-container");
    if(!container) return;

    const res = await fetch("http://localhost:3000/jogos");
    const jogos = await res.json();

    jogos.forEach(item => {
        const col = document.createElement("div");
        col.className = "col-md-4 mb-3";
        col.innerHTML = `
            <div class="card h-100">
                <img src="${item.imagem_principal}" class="card-img-top" alt="${item.nome}">
                <div class="card-body">
                    <h5 class="card-title">${item.nome}</h5>
                    <p class="card-text">${item.descricao}</p>
                    <a href="detalhe.html?id=${item.id}" class="btn btn-primary">Ver detalhes</a>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}


async function carregarDetalhes() {
    const infoGeral = document.getElementById("info-geral");
    const fotosContainer = document.getElementById("fotos-container");
    if(!infoGeral || !fotosContainer) return;

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    const res = await fetch(`http://localhost:3000/jogos/${id}`);
    const item = await res.json();

    if(!item) {
        infoGeral.innerHTML = "<p>Jogo não encontrado.</p>";
        return;
    }

    infoGeral.innerHTML = `
        <h2>${item.nome}</h2>
        <img src="${item.imagem_principal}" class="img-fluid mb-3" alt="${item.nome}">
        <p><strong>Gênero:</strong> ${item.genero}</p>
        <p><strong>Desenvolvedora:</strong> ${item.desenvolvedora}</p>
        <p><strong>Data de lançamento:</strong> ${item.data_lancamento}</p>
        <p>${item.descricao}</p>
    `;

    fotosContainer.innerHTML = "";
    item.personagens.forEach(p => {
        const div = document.createElement("div");
        div.className = "col-md-4 mb-3";
        div.innerHTML = `
            <div class="card h-100">
                <img src="${p.imagem}" class="card-img-top" alt="${p.nome}">
                <div class="card-body">
                    <h5 class="card-title">${p.nome}</h5>
                    <p class="card-text">${p.descricao}</p>
                </div>
            </div>
        `;
        fotosContainer.appendChild(div);
    });
}


document.addEventListener("DOMContentLoaded", () => {
    carregarDestaques();
    carregarCards();
    carregarDetalhes();
});