const btnCarregar = document.getElementById("btnCarregar");
const postDiv = document.getElementById("post");
const spinner = document.getElementById("spinner");

async function carregarPost() {
    const numeroAleatorio = Math.floor(Math.random() * 100) + 1;

    spinner.classList.remove("oculto");

    try {
        const resposta = await fetch(
            `https://jsonplaceholder.typicode.com/posts/${numeroAleatorio}`
        );

        if (!resposta.ok) {
            throw new Error("Erro ao carregar o post.");
        }

        const post = await resposta.json();

        postDiv.innerHTML = `
            <h2>${post.title}</h2>
            <p>${post.body}</p>
        `;
    } catch (erro) {
        postDiv.innerHTML = `
            <h2>Ops!</h2>
            <p>Não foi possível carregar o post. Verifique sua conexão e tente novamente.</p>
        `;
    } finally {
        spinner.classList.add("oculto");
    }
}

btnCarregar.addEventListener("click", carregarPost);