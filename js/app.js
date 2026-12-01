
// ========================================
// ARQUIVO PRINCIPAL DA BIBLIOTHECA ATHENAE
// ========================================

document.addEventListener("DOMContentLoaded", iniciarBiblioteca);


async function iniciarBiblioteca() {

    console.log("Bibliotheca Athenae carregada!");

    let filtroAtual = "todos";
    let livros = [];

    // Elementos do carrossel
    const carrossel = document.getElementById("book-grid");
    const botaoAnterior = document.getElementById("carousel-prev");
    const botaoProximo = document.getElementById("carousel-next");


    // ----------------------------------------
    // Normaliza os status
    // ----------------------------------------

    function normalizarStatus(status) {

        return String(status ?? "")
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

    }


    // ----------------------------------------
    // Atualiza os números do resumo
    // ----------------------------------------

    function atualizarResumo(listaLivros) {

        const total = listaLivros.length;

        const lidos = listaLivros.filter(livro =>
            ["lido", "lidos"].includes(
                normalizarStatus(livro.status)
            )
        ).length;

        const lendo = listaLivros.filter(livro =>
            normalizarStatus(livro.status) === "lendo"
        ).length;

        const queroLer = listaLivros.filter(livro =>
            normalizarStatus(livro.status) === "quero ler"
        ).length;


        const elementoTotal = document.getElementById("total-livros");
        const elementoLidos = document.getElementById("total-lidos");
        const elementoLendo = document.getElementById("total-lendo");
        const elementoQueroLer = document.getElementById("total-quero-ler");


        if (elementoTotal) elementoTotal.textContent = total;
        if (elementoLidos) elementoLidos.textContent = lidos;
        if (elementoLendo) elementoLendo.textContent = lendo;
        if (elementoQueroLer) elementoQueroLer.textContent = queroLer;

    }


    // ----------------------------------------
    // Define a classe visual do status
    // ----------------------------------------

    function obterClasseStatus(status) {

        const classes = {

            "lendo": "reading",
            "lido": "finished",
            "lidos": "finished",
            "quero ler": "wishlist",
            "abandonado": "abandoned",
            "abandonados": "abandoned",
            "pausado": "paused",
            "pausados": "paused",
            "relendo": "reading"

        };

        return classes[normalizarStatus(status)] || "";

    }


    // ----------------------------------------
    // Cria o cartão de um livro
    // ----------------------------------------

    function criarCardLivro(livro, indice) {

        const artigo = document.createElement("article");
        artigo.classList.add("book-card");


        // Capa do livro
        const capa = document.createElement("div");
        capa.classList.add("book-cover");

        const estilosCapa = [
            "cover-one",
            "cover-two",
            "cover-three",
            "cover-four"
        ];

        capa.classList.add(
            estilosCapa[indice % estilosCapa.length]
        );

        const tituloCapa = document.createElement("span");
        tituloCapa.textContent = livro.titulo;

        const autorCapa = document.createElement("small");
        autorCapa.textContent = livro.autor || "Autor desconhecido";

        capa.appendChild(tituloCapa);
        capa.appendChild(autorCapa);


        // Informações do livro
        const informacoes = document.createElement("div");
        informacoes.classList.add("book-info");

        const titulo = document.createElement("h3");
        titulo.textContent = livro.titulo;

        const autor = document.createElement("p");
        autor.textContent = livro.autor || "Autor desconhecido";

        const status = document.createElement("span");
        status.classList.add("status");

        const classeStatus = obterClasseStatus(livro.status);

        if (classeStatus) {
            status.classList.add(classeStatus);
        }

        status.textContent = livro.status || "Sem status";


        // Montagem do cartão
        informacoes.appendChild(titulo);
        informacoes.appendChild(autor);
        informacoes.appendChild(status);

        artigo.appendChild(capa);
        artigo.appendChild(informacoes);

        return artigo;

    }


    // ----------------------------------------
    // Atualiza o estado das setas do carrossel
    // ----------------------------------------

    function atualizarControlesCarrossel() {

        if (!carrossel || !botaoAnterior || !botaoProximo) {
            return;
        }

        const limite = carrossel.scrollWidth - carrossel.clientWidth;

        botaoAnterior.disabled = carrossel.scrollLeft <= 2;

        botaoProximo.disabled =
            limite <= 2 || carrossel.scrollLeft >= limite - 2;

    }


    // ----------------------------------------
    // Configura a navegação do carrossel
    // ----------------------------------------

    function configurarCarrossel() {

        if (!carrossel || !botaoAnterior || !botaoProximo) {
            return;
        }


        // Volta para os livros anteriores
        botaoAnterior.addEventListener("click", () => {

            carrossel.scrollBy({
                left: -carrossel.clientWidth * 0.8,
                behavior: "smooth"
            });

        });


        // Avança para os próximos livros
        botaoProximo.addEventListener("click", () => {

            carrossel.scrollBy({
                left: carrossel.clientWidth * 0.8,
                behavior: "smooth"
            });

        });


        // Atualiza as setas durante a navegação
        carrossel.addEventListener("scroll", () => {
            atualizarControlesCarrossel();
        });


        // Atualiza as setas quando a janela muda de tamanho
        window.addEventListener("resize", () => {
            atualizarControlesCarrossel();
        });

    }


    // ----------------------------------------
    // Exibe os livros na estante
    // ----------------------------------------

    function exibirLivros() {

        if (!carrossel) {
            return;
        }

        carrossel.innerHTML = "";


        // Aplica o filtro selecionado
        const livrosFiltrados = livros.filter(livro => {

            if (filtroAtual === "todos") {
                return true;
            }

            return normalizarStatus(livro.status) ===
                normalizarStatus(filtroAtual);

        });


        // Mensagem quando não existem livros
        if (livrosFiltrados.length === 0) {

            const mensagem = document.createElement("p");

            mensagem.classList.add("empty-message");

            mensagem.textContent = livros.length === 0
                ? "Sua estante está vazia. Que tal adicionar seu primeiro livro?"
                : "Nenhum livro encontrado nesta categoria.";

            carrossel.appendChild(mensagem);

            atualizarControlesCarrossel();

            return;

        }


        // Cria os cartões dinamicamente
        livrosFiltrados.forEach((livro, indice) => {

            const card = criarCardLivro(livro, indice);

            carrossel.appendChild(card);

        });


        // Retorna ao início quando o filtro muda
        carrossel.scrollLeft = 0;


        // Atualiza o estado das setas após renderizar
        requestAnimationFrame(() => {
            atualizarControlesCarrossel();
        });

    }


    // ----------------------------------------
    // Configura os filtros da estante
    // ----------------------------------------

    function configurarFiltros() {

        const botoes = document.querySelectorAll(".filter");

        botoes.forEach(botao => {

            botao.addEventListener("click", () => {

                filtroAtual = botao.dataset.status || "todos";


                // Atualiza o botão selecionado
                botoes.forEach(item => {

                    item.classList.remove("active-filter");
                    item.setAttribute("aria-pressed", "false");

                });

                botao.classList.add("active-filter");
                botao.setAttribute("aria-pressed", "true");


                // Atualiza os livros exibidos
                exibirLivros();

            });

        });

    }


    // ----------------------------------------
    // Busca os livros no Supabase
    // ----------------------------------------

    try {

        // Aguarda a resposta do banco de dados
        livros = await obterLivros();

        if (!Array.isArray(livros)) {
            throw new Error("Os dados recebidos não são uma lista de livros.");
        }


        // Atualiza o resumo e o carrossel
        atualizarResumo(livros);

        configurarCarrossel();

        configurarFiltros();

        exibirLivros();


        console.log("Biblioteca carregada com sucesso!");

    } catch (erro) {

        console.error("Erro ao carregar a biblioteca:", erro);


        // Atualiza o resumo caso ocorra um erro
        atualizarResumo([]);


        // Exibe uma mensagem na página
        if (carrossel) {

            carrossel.innerHTML = "";

            const mensagem = document.createElement("p");

            mensagem.classList.add("empty-message");

            mensagem.textContent =
                "Não foi possível carregar sua biblioteca. Verifique sua conexão e tente novamente.";

            carrossel.appendChild(mensagem);

        }

    }

}