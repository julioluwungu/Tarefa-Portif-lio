function mudarTema() {
    let imagem = document.querySelector('img#perfil')
    document.body.classList.toggle("dark")
    const btn = document.querySelector(".mudar-btn")
    btn.textContent = document.body.classList.contains("dark") ? "Modo Claro" : "Modo Escuro"

    imagem.src = btn.textContent == "Modo Escuro"? "imagens/perfil-claro.png": "imagens/perfil-escuro.png"
}