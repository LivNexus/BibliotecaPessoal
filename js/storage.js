// ========================================
// ARMAZENAMENTO LOCAL ANTIGO
// ========================================

// Chave utilizada pela versão antiga da Bibliotheca
const CHAVE_LIVROS = "bibliothecaAthenae_livros";


// Recupera os livros que estavam salvos no navegador
// Esta função será utilizada durante a migração para o Supabase.
function obterLivrosLocais() {

    const dados = localStorage.getItem(CHAVE_LIVROS);

    if (!dados) {
        return [];
    }

    try {
        return JSON.parse(dados);

    } catch (erro) {
        console.error("Erro ao recuperar os livros antigos:", erro);
        throw new Error("Não foi possível recuperar os livros armazenados.");
    }
}


// Remove os livros antigos do navegador.
// Só deve ser chamada depois de confirmar que todos foram
// transferidos corretamente para o Supabase.
function removerLivrosLocais() {

    localStorage.removeItem(CHAVE_LIVROS);

}

// =========================================
// SISTEMA DE ARMAZENAMENTO DE USUÁRIOS
// =========================================

const CHAVE_USUARIOS = "bibliothecaAthenae_usuarios";

// Recupera os usuários cadastrados
function obterUsuarios() {

    const dados = localStorage.getItem(CHAVE_USUARIOS);

    if (!dados) {
        return [];
    }

    try {
        return JSON.parse(dados);
    } catch (erro) {
        console.error("Erro ao recuperar usuários:", erro);
        return [];
    }
}

// Salva a lista de usuários
function salvarUsuarios(usuarios) {

    localStorage.setItem(
        CHAVE_USUARIOS,
        JSON.stringify(usuarios)
    );

}

// Procura um usuário pelo e-mail
function buscarUsuario(email) {

    const usuarios = obterUsuarios();

    return usuarios.find(usuario =>
        usuario.email === email.trim().toLowerCase()
    );

}

// Gera um resumo criptográfico da senha
async function criptografarSenha(senha) {

    const dados = new TextEncoder().encode(senha);

    const hash = await crypto.subtle.digest("SHA-256", dados);

    const resultado = Array.from(new Uint8Array(hash));

    return resultado
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

}