const dados = {
    "jogos": [
        {
            "id": 1,
            "nome": "The Legend of Zelda",
            "genero": "Aventura / RPG",
            "desenvolvedora": "Nintendo",
            "data_lancamento": "2017-03-03",
            "descricao": "Exploração em mundo aberto, quebra-cabeças e aventuras épicas.",
            "destaque": true,
            "imagem_principal": "https://via.placeholder.com/400x200?text=Zelda",
            "personagens": [
                {"id": 1, "nome": "Link", "descricao": "Protagonista corajoso", "imagem": "https://via.placeholder.com/200x200?text=Link"},
                {"id": 2, "nome": "Zelda", "descricao": "Princesa de Hyrule", "imagem": "https://via.placeholder.com/200x200?text=Zelda"}
            ]
        },
        {
            "id": 2,
            "nome": "Super Mario Odyssey",
            "genero": "Plataforma / Aventura",
            "desenvolvedora": "Nintendo",
            "data_lancamento": "2017-10-27",
            "descricao": "Mario viaja pelo mundo capturando Bowser e salvando Peach.",
            "destaque": true,
            "imagem_principal": "https://via.placeholder.com/400x200?text=Mario",
            "personagens": [
                {"id": 1, "nome": "Mario", "descricao": "Encandor aventureiro", "imagem": "https://via.placeholder.com/200x200?text=Mario"},
                {"id": 2, "nome": "Cappy", "descricao": "Chapéu mágico parceiro do Mario", "imagem": "https://via.placeholder.com/200x200?text=Cappy"}
            ]
        },
        {
            "id": 3,
            "nome": "Minecraft",
            "genero": "Sandbox / Sobrevivência",
            "desenvolvedora": "Mojang",
            "data_lancamento": "2011-11-18",
            "descricao": "Jogo de construção e exploração em mundos gerados aleatoriamente.",
            "destaque": true,
            "imagem_principal": "https://via.placeholder.com/400x200?text=Minecraft",
            "personagens": [
                {"id": 1, "nome": "Steve", "descricao": "Personagem padrão masculino", "imagem": "https://via.placeholder.com/200x200?text=Steve"},
                {"id": 2, "nome": "Alex", "descricao": "Personagem padrão feminino", "imagem": "https://via.placeholder.com/200x200?text=Alex"}
            ]
        },
        {
            "id": 4,
            "nome": "Among Us",
            "genero": "Multiplayer / Estratégia",
            "desenvolvedora": "Innersloth",
            "data_lancamento": "2018-06-15",
            "descricao": "Jogo de dedução social em que tripulantes identificam impostores.",
            "destaque": false,
            "imagem_principal": "https://via.placeholder.com/400x200?text=Among+Us",
            "personagens": [
                {"id": 1, "nome": "Crewmate", "descricao": "Tripulante que completa tarefas", "imagem": "https://via.placeholder.com/200x200?text=Crewmate"},
                {"id": 2, "nome": "Impostor", "descricao": "Personagem que sabota e elimina tripulantes", "imagem": "https://via.placeholder.com/200x200?text=Impostor"}
            ]
        },
        {
            "id": 5,
            "nome": "Fortnite",
            "genero": "Battle Royale / Ação",
            "desenvolvedora": "Epic Games",
            "data_lancamento": "2017-07-21",
            "descricao": "Jogo de sobrevivência com construção e batalhas online.",
            "destaque": false,
            "imagem_principal": "https://via.placeholder.com/400x200?text=Fortnite",
            "personagens": [
                {"id": 1, "nome": "Jonesy", "descricao": "Personagem padrão masculino", "imagem": "https://via.placeholder.com/200x200?text=Jonesy"},
                {"id": 2, "nome": "Ramirez", "descricao": "Personagem padrão feminino", "imagem": "https://via.placeholder.com/200x200?text=Ramirez"}
            ]
        }
    ]
};


function carregarDestaques() {
    const container = document.getElementById("carousel-inner");
    if(!container) return;

    const destaques = dados.jogos.filter(j => j.destaque);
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

function carregarCards() {
    const container = document.getElementById("cards-container");
    if(!container) return;

    dados.jogos.forEach(item => {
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

function carregarDetalhes() {
    const infoGeral = document.getElementById("info-geral");
    const fotosContainer = document.getElementById("fotos-container");
    if(!infoGeral || !fotosContainer) return;

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));
    const item = dados.jogos.find(j => j.id === id);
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