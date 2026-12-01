// ========================================
// GERENCIAMENTO DE LIVROS COM SUPABASE
// ========================================


// Converte os dados do banco para o formato JavaScript
function converterLivro(livro) {
    return {
        id: livro.id,
        titulo: livro.titulo,
        autor: livro.autor || "",
        genero: livro.genero || "",
        paginas: Number(livro.paginas) || 0,
        paginaAtual: Number(livro.pagina_atual) || 0,
        status: livro.status || "Quero ler",
        avaliacao: Number(livro.avaliacao) || 0,
        resenha: livro.resenha || "",
        capa: livro.capa || "",
        anoPlanejado: livro.ano_planejado || "",
        dataInicio: livro.data_inicio || "",
        dataConclusao: livro.data_conclusao || ""
    };
}


// Converte os dados JavaScript para o formato do banco
function prepararDadosLivro(dadosLivro) {
    return {
        titulo: dadosLivro.titulo.trim(),
        autor: dadosLivro.autor || "",
        genero: dadosLivro.genero || "",
        paginas: Number(dadosLivro.paginas) || 0,
        pagina_atual: Number(dadosLivro.paginaAtual) || 0,
        status: dadosLivro.status || "Quero ler",
        avaliacao: Number(dadosLivro.avaliacao) || 0,
        resenha: dadosLivro.resenha || "",
        capa: dadosLivro.capa || "",
        ano_planejado: dadosLivro.anoPlanejado || "",
        data_inicio: dadosLivro.dataInicio || "",
        data_conclusao: dadosLivro.dataConclusao || ""
    };
}


// Obtém o usuário autenticado
async function obterUsuarioAtual() {
    const { data, error } = await supabaseClient.auth.getUser();

    if (error) {
        throw error;
    }

    if (!data.user) {
        throw new Error("É necessário estar autenticado.");
    }

    return data.user;
}


// Cadastra um novo livro
async function cadastrarLivro(dadosLivro) {

    if (!dadosLivro.titulo || !dadosLivro.titulo.trim()) {
        throw new Error("O título do livro é obrigatório.");
    }

    const usuario = await obterUsuarioAtual();

    const novoLivro = {
        ...prepararDadosLivro(dadosLivro),
        usuario_id: usuario.id
    };

    const { data, error } = await supabaseClient
        .from("livros")
        .insert(novoLivro)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return converterLivro(data);
}
 // Prepara somente os campos que serão atualizados
function prepararAtualizacaoLivro(dadosLivro) {

    const dados = {};

    const camposTexto = {
        titulo: "titulo",
        autor: "autor",
        genero: "genero",
        status: "status",
        resenha: "resenha",
        capa: "capa",
        anoPlanejado: "ano_planejado",
        dataInicio: "data_inicio",
        dataConclusao: "data_conclusao"
    };

    const camposNumericos = {
        paginas: "paginas",
        paginaAtual: "pagina_atual",
        avaliacao: "avaliacao"
    };

    // Prepara os campos de texto
    for (const campo in camposTexto) {
        if (Object.prototype.hasOwnProperty.call(dadosLivro, campo)) {
            const valor = dadosLivro[campo];

            dados[camposTexto[campo]] =
                campo === "titulo" ? valor.trim() : (valor ?? "");
        }
    }

    // Prepara os campos numéricos
    for (const campo in camposNumericos) {
        if (Object.prototype.hasOwnProperty.call(dadosLivro, campo)) {
            dados[camposNumericos[campo]] =
                Number(dadosLivro[campo]) || 0;
        }
    }

    return dados;
}

// Busca todos os livros do usuário
async function obterLivros() {

    const usuario = await obterUsuarioAtual();

    const { data, error } = await supabaseClient
        .from("livros")
        .select("*")
        .eq("usuario_id", usuario.id)
        .order("created_at", { ascending: false });

    if (error) {
        throw error;
    }

    return data.map(converterLivro);
}


// Busca um livro pelo identificador
async function obterLivroPorId(id) {

    const { data, error } = await supabaseClient
        .from("livros")
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        if (error.code === "PGRST116") {
            return null;
        }

        throw error;
    }

    return converterLivro(data);
}


// Edita as informações de um livro
async function editarLivro(id, novosDados) {

    if (
        novosDados.titulo !== undefined &&
        !novosDados.titulo.trim()
    ) {
        throw new Error("O título do livro não pode ficar vazio.");
    }

    const usuario = await obterUsuarioAtual();

    const dadosAtualizados = prepararAtualizacaoLivro(novosDados);

    const { data, error } = await supabaseClient
        .from("livros")
        .update(dadosAtualizados)
        .eq("id", id)
        .eq("usuario_id", usuario.id)
        .select()
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data !== null;
}


// Exclui um livro
async function excluirLivro(id) {

    const { data, error } = await supabaseClient
        .from("livros")
        .delete()
        .eq("id", id)
        .select();

    if (error) {
        throw error;
    }

    return data.length > 0;
}