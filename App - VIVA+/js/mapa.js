const locais = [
    {
        id: 1,
        nome: "Ciclovia - Via parque",
        endereco: "Endereço a cadastrar",
        categoria: "Ciclovia",
        imagem: "../img/img-cards/ciclovia-via-parque.png",
        icone:"🚴"
    },
    {
        id: 2,
        nome: "Ciclovia — Açude de Tabocas",
        endereco: "Entorno do Açude Tabocas, Caruaru-PE",
        categoria: "Ciclovia",
        imagem: "../img/img-cards/ciclovia-tabocas.png",
        icone: "🚴"
    },
    {
        id: 3,
        nome: "Pista de Skate — Parque da Cidade",
        endereco: "Parque da Cidade, Caruaru-PE",
        categoria: "Pistas de Skate",
        imagem: "../img/img-cards/pista-skate.png",
        icone: "🛹"
    },
    {
        id: 4,
        nome: "Quadra de Areia — Praça da Saudade",
        endereco: "Praça da Saudade, Centro, Caruaru-PE",
        categoria: "Quadras de Areia",
        imagem: "../img/img-cards/quadra-areia.png",
        icone: "🏐"
    },
    {
        id: 5,
        nome: "Academia ao Ar Livre — Parque 18 de Maio",
        endereco: "Parque 18 de Maio, Caruaru-PE",
        categoria: "Academias",
        imagem: "../img/img-cards/academia-ar-livre.png",
        icone: "🏋️"
    },
    {
        id: 6,
        nome: "Quadra de Basquete — Ginásio Municipal",
        endereco: "Ginásio Municipal, Caruaru-PE",
        categoria: "Basquete",
        imagem: "../img/img-cards/quadra-basquete.png",
        icone: "🏀"
    }
]

const campoPesquisa = document.getElementById("campo-da-pesquisa");

let categoriaAtual = "Todos";

function normalizarTexto(texto) {
    return texto.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function mostrarcards (categoria) {
    const container = document.getElementById("lista-de-cards");
    const textoQuantidade = document.querySelector(".quantidade-de-locais");

    let filtrados;
    if (categoria === 'Todos') {
        filtrados = locais;
    } else {
        filtrados = locais.filter(local => local.categoria === categoria)
    }

    const pesquisa = normalizarTexto(campoPesquisa.value);

    filtrados = filtrados.filter(local =>
        normalizarTexto(local.nome).includes(pesquisa) ||
        normalizarTexto(local.endereco).includes(pesquisa) ||
        normalizarTexto(local.categoria).includes(pesquisa)
    );

    textoQuantidade.textContent = `${filtrados.length} locais encontrados`;

    container.innerHTML = '';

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

    filtrados.forEach (local =>  {
        const card = document.createElement('div');
        card.className = 'card';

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

        container.appendChild(card);
    })
}

const botoes = document.querySelectorAll (".filtro")
    botoes.forEach(botao =>{
        botao.addEventListener('click', () => {
            
            botoes.forEach(rmv => {
                rmv.classList.remove("ativo")
            })
            botao.classList.add("ativo")

            categoriaAtual = botao.textContent.trim();
            mostrarcards(categoriaAtual);
        })
    })

campoPesquisa.addEventListener("input", () => {
    mostrarcards(categoriaAtual);
})
mostrarcards('Todos');