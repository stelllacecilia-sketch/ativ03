const btnCarregar = document.getElementById("btn-carregar");
const titulo = document.getElementById("titulo");
const conteudo = document.getElementById("conteudo");
const spinner = document.getElementById("spinner");
const erro = document.getElementById("erro");

async function carregarPost() {

    const id = Math.floor(Math.random() * 100) + 1;

    spinner.classList.remove("oculto");
    erro.textContent = "";

    try {

        const resposta = await fetch(
            `https://jsonplaceholder.typicode.com/posts/${id}`
        );

        if (!resposta.ok) {
            throw new Error("Erro ao buscar o post.");
        }

        const post = await resposta.json();

        titulo.textContent = post.title;
        conteudo.textContent = post.body;

    } catch (e) {

        titulo.textContent = "";
        conteudo.textContent = "";

        erro.textContent =
            "Não foi possível carregar o post. Verifique sua conexão e tente novamente.";

    } finally {

        spinner.classList.add("oculto");

    }
}

btnCarregar.addEventListener("click", carregarPost);