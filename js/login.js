const usuario = { usuario: "teste@teste.com", senha: "02082329" }

function login(){
    const email = document.getElementById("usuario").value.trim()
    const senha = document.getElementById("senha").value.trim()
    const mensagem = document.getElementById("mensagem")

    if(!email || !senha){
        mensagem.textContent = "Preencha todos os campos"
        mensagem.className = "error"
        return
    }
    if (email === usuario.usuario && senha === usuario.senha){
        mensagem.textContent = "Login realizado com sucesso!"
        mensagem.className = "success"
        localStorage.setItem("usuarioLogado", email)
        setTimeout(() => {
            window.location.href = "index.html"
        }, 1000)
    }else {
        mensagem.textContent = "E-mail ou senha inválidos"
        mensagem.className = "error"
    }
}