document.addEventListener("DOMContentLoaded", iniciarCadastro);

function iniciarCadastro() {
    const formulario = document.getElementById("cadastro-form");
    const campoNome = document.getElementById("nome");
    const campoEmail = document.getElementById("email");
    const campoSenha = document.getElementById("senha");
    const campoConfirmarSenha = document.getElementById("confirmar-senha");

    const botaoMostrarSenha = document.getElementById("mostrar-senha");
    const botaoMostrarConfirmacao = document.getElementById("mostrar-confirmacao");

    const mensagem = document.getElementById("mensagem-cadastro");

    function exibirMensagem(texto, tipo) {
        mensagem.textContent = texto;
        mensagem.className = `mensagem ${tipo}`;
    }

    function configurarMostrarSenha(botao, campo) {
        if (!botao || !campo) return;

        botao.addEventListener("click", () => {
            const senhaVisivel = campo.type === "text";

            campo.type = senhaVisivel ? "password" : "text";

            botao.setAttribute(
                "aria-label",
                senhaVisivel ? "Mostrar senha" : "Ocultar senha"
            );
        });
    }

    configurarMostrarSenha(botaoMostrarSenha, campoSenha);
    configurarMostrarSenha(botaoMostrarConfirmacao, campoConfirmarSenha);

    formulario.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const nome = campoNome.value.trim().replace(/\s+/g, " ");
        const email = campoEmail.value.trim().toLowerCase();
        const senha = campoSenha.value;
        const confirmarSenha = campoConfirmarSenha.value;

        if (nome.split(" ").length < 2) {
            exibirMensagem("Informe seu nome e sobrenome.", "erro");
            return;
        }

        const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formatoEmail.test(email)) {
            exibirMensagem("Informe um e-mail válido.", "erro");
            return;
        }

        if (senha.length < 8) {
            exibirMensagem("A senha deve ter pelo menos 8 caracteres.", "erro");
            return;
        }

        if (senha !== confirmarSenha) {
            exibirMensagem("As senhas não coincidem.", "erro");
            return;
        }

        const botaoCadastrar = formulario.querySelector(
            'button[type="submit"]'
        );

        botaoCadastrar.disabled = true;
        exibirMensagem("Criando sua conta...", "aviso");

        try {
            const { data, error } = await supabaseClient.auth.signUp({
                email: email,
                password: senha,
                options: {
                    data: {
                        nome: nome
                    }
                }
            });

            if (error) {
                throw error;
            }

            if (data.session) {
                exibirMensagem(
                    "Conta criada com sucesso! Redirecionando...",
                    "sucesso"
                );

                setTimeout(() => {
                    window.location.href = "index.html";
                }, 1800);

            } else {
                exibirMensagem(
                    "Conta criada! Verifique seu e-mail para confirmar o cadastro antes de entrar.",
                    "sucesso"
                );

                formulario.reset();
            }

        } catch (erro) {
            console.error("Erro no cadastro:", erro);

            exibirMensagem(
                "Não foi possível criar sua conta. Verifique os dados e tente novamente.",
                "erro"
            );

        } finally {
            botaoCadastrar.disabled = false;
        }
    });

    console.log("Cadastro da Bibliotheca Athenae carregado!");
}
