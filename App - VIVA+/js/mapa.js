const locais = [
    {
        id: 1,
        nome: "Ciclovia - Via parque",
        endereco: "Endereço a cadastrar",
        categoria: "Ciclovia",
        imagem: "../img/img-cards/ciclovia-via-parque.png",
        icone: "🚴",
        lat: -8.2795,
        lng: -35.9700
    },
    {
        id: 2,
        nome: "Ciclovia — Açude de Tabocas",
        endereco: "Entorno do Açude Tabocas, Caruaru-PE",
        categoria: "Ciclovia",
        imagem: "../img/img-cards/ciclovia-tabocas.png",
        icone: "🚴",
        lat: -8.2740,
        lng: -35.9880
    },
    {
        id: 3,
        nome: "Pista de Skate — Parque da Cidade",
        endereco: "Parque da Cidade, Caruaru-PE",
        categoria: "Pistas de Skate",
        imagem: "../img/img-cards/pista-skate.png",
        icone: "🛹",
        lat: -8.2870,
        lng: -35.9750
    },
    {
        id: 4,
        nome: "Quadra de Areia — Praça da Saudade",
        endereco: "Praça da Saudade, Centro, Caruaru-PE",
        categoria: "Quadras de Areia",
        imagem: "../img/img-cards/quadra-areia.png",
        icone: "🏐",
        lat: -8.2828,
        lng: -35.9735
    },
    {
        id: 5,
        nome: "Academia ao Ar Livre — Parque 18 de Maio",
        endereco: "Parque 18 de Maio, Caruaru-PE",
        categoria: "Academias",
        imagem: "../img/img-cards/academia-ar-livre.png",
        icone: "🏋️",
        lat: -8.2855,
        lng: -35.9785
    },
    {
        id: 6,
        nome: "Quadra de Basquete — Ginásio Municipal",
        endereco: "Ginásio Municipal, Caruaru-PE",
        categoria: "Basquete",
        imagem: "../img/img-cards/quadra-basquete.png",
        icone: "🏀",
        lat: -8.2920,
        lng: -35.9660
    }
];

// ========== CONFIGURAÇÃO DO MAPA ==========
const mapa = L.map('mapa').setView([-8.2839, -35.9761], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(mapa);

// Guarda os marcadores para poder filtrar depois
const marcadores = {};

function adicionarMarcadores() {
    locais.forEach(local => {
        const marcador = L.marker([local.lat, local.lng])
            .addTo(mapa)
            .bindPopup(`<strong>${local.icone} ${local.nome}</strong><br>${local.endereco}`);
        
        marcadores[local.id] = marcador;
    });
}
adicionarMarcadores();

// ========== CARDS + FILTROS (seu código, ajustado) ==========

const campoPesquisa = document.getElementById("campo-da-pesquisa");
let categoriaAtual = "Todos";

function normalizarTexto(texto) {
    return texto.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function mostrarcards(categoria) {
    const container = document.getElementById("lista-de-cards");
    const textoQuantidade = document.querySelector(".quantidade-de-locais");

    let filtrados;
    if (categoria === 'Todos') {
        filtrados = locais;
    } else {
        filtrados = locais.filter(local => local.categoria === categoria);
    }

    const pesquisa = normalizarTexto(campoPesquisa.value);

    filtrados = filtrados.filter(local =>
        normalizarTexto(local.nome).includes(pesquisa) ||
        normalizarTexto(local.endereco).includes(pesquisa) ||
        normalizarTexto(local.categoria).includes(pesquisa)
    );

    textoQuantidade.textContent = `${filtrados.length} locais encontrados`;

    container.innerHTML = '';

    // Atualiza marcadores visíveis no mapa conforme filtro
    Object.values(marcadores).forEach(m => mapa.removeLayer(m));

    if (filtrados.length === 0) {
        container.innerHTML = `
            <div class="nenhum-local">
                <span>🔍</span>
                <h3>Nenhum local encontrado</h3>
                <p>Tente pesquisar outro nome ou selecionar uma categoria diferente.</p>
            </div>
        `;
        return;
    }

    filtrados.forEach(local => {
        // Re-adiciona o marcador correspondente
        if (marcadores[local.id]) {
            marcadores[local.id].addTo(mapa);
        }

        const card = document.createElement('div');
        card.className = 'card';
        card.style.cursor = 'pointer';

        card.innerHTML = `
            <img src="${local.imagem}" alt="${local.nome}">
            <div class="card-info">
                <div class="card-titulo">
                    <span>${local.icone}</span>
                    <span>${local.nome}</span>
                </div>
                <div class="card-endereco">
                    <span>📍</span>
                    <span>${local.endereco}</span>
                </div>
            </div>
        `;

        // Clicar no card → mapa voa até o local
        card.addEventListener('click', () => {
            mapa.flyTo([local.lat, local.lng], 16, { duration: 1 });
            if (marcadores[local.id]) {
                marcadores[local.id].openPopup();
            }
        });

        container.appendChild(card);
    });
}

const botoes = document.querySelectorAll(".filtro");
botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        botoes.forEach(rmv => rmv.classList.remove("ativo"));
        botao.classList.add("ativo");
        categoriaAtual = botao.textContent.trim();
        mostrarcards(categoriaAtual);
    });
});

campoPesquisa.addEventListener("input", () => {
    mostrarcards(categoriaAtual);
});

mostrarcards('Todos');