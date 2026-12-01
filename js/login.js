// =========================================
// BIBLIOTHECA ATHENAE - LOGIN COM SUPABASE
// =========================================

document.addEventListener("DOMContentLoaded", iniciarLogin);


function iniciarLogin() {

    const formulario = document.getElementById("login-form");
    const campoEmail = document.getElementById("email");
    const campoSenha = document.getElementById("senha");

    const botaoMostrarSenha = document.getElementById("mostrar-senha");
    const checkboxLembrar = document.getElementById("lembrar-login");
    const mensagem = document.getElementById("mensagem-login");

    // Verifica se os elementos existem
    if (!formulario || !campoEmail || !campoSenha || !mensagem) {
        console.error("Elementos do formulário de login não encontrados.");
        return;
    }

    // =========================================
    // MOSTRAR OU OCULTAR SENHA
    // =========================================

    if (botaoMostrarSenha) {

        botaoMostrarSenha.addEventListener("click", function () {

            const senhaVisivel = campoSenha.type === "text";

            if (senhaVisivel) {

                campoSenha.type = "password";
                botaoMostrarSenha.textContent = "Mostrar";
                botaoMostrarSenha.setAttribute("aria-label", "Mostrar senha");
                botaoMostrarSenha.setAttribute("aria-pressed", "false");

            } else {

                campoSenha.type = "text";
                botaoMostrarSenha.textContent = "Ocultar";
                botaoMostrarSenha.setAttribute("aria-label", "Ocultar senha");
                botaoMostrarSenha.setAttribute("aria-pressed", "true");

            }

        });

    }

    // =========================================
    // EXIBIR MENSAGENS
    // =========================================

    function exibirMensagem(texto, tipo) {

        mensagem.textContent = texto;
        mensagem.className = "login-message " + tipo;

    }

    // =========================================
    // AUTENTICAÇÃO COM SUPABASE
    // =========================================

    formulario.addEventListener("submit", async function (evento) {

        evento.preventDefault();

        const email = campoEmail.value.trim().toLowerCase();
        const senha = campoSenha.value;

        const botaoEnviar = formulario.querySelector('[type="submit"]');

        if (!email || !senha) {

            exibirMensagem(
                "Preencha todos os campos para continuar.",
                "error"
            );

            return;

        }

        try {

            botaoEnviar.disabled = true;

            exibirMensagem(
                "Verificando suas credenciais...",
                "info"
            );

            // Realiza o login pelo Supabase Auth
            const { data, error } = await supabaseClient.auth.signInWithPassword({

                email: email,
                password: senha

            });

            // Verifica se houve erro
            if (error) {
                throw error;
            }

            console.log("Usuário autenticado:", data.user);

            // Recupera o nome de exibição
            const nomeUsuario = data.user.user_metadata?.nome || "Leitor";

            exibirMensagem(
                `Bem-vindo(a), ${nomeUsuario}! Redirecionando...`,
                "success"
            );

            // Redireciona para a página inicial
            setTimeout(function () {

                window.location.href = "index.html";

            }, 1000);

        } catch (erro) {

            console.error("Erro ao realizar login:", erro);

            exibirMensagem(
                "E-mail ou senha incorretos. Verifique suas credenciais.",
                "error"
            );

            campoSenha.value = "";
            campoSenha.focus();

        } finally {

            botaoEnviar.disabled = false;

        }

    });

    console.log("Login da Bibliotheca Athenae carregado!");

}