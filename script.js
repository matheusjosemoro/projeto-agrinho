document.addEventListener("DOMContentLoaded", function() {
    
    // Captura os elementos do formulário
    const form = document.getElementById("agrinhoForm");
    const mensagemSucesso = document.getElementById("mensagemSucesso");

    // Adiciona o evento de envio (submit)
    form.addEventListener("submit", function(event) {
        // Impede o comportamento padrão de recarregar a página
        event.preventDefault();

        // Captura os valores digitados (pode ser usado para expandir o projeto)
        const nomeUsuario = document.getElementById("nome").value;
        const ideiaUsuario = document.getElementById("ideia").value;

        // Validação simples (garante que não estão vazios)
        if (nomeUsuario.trim() !== "" && ideiaUsuario.trim() !== "") {
            
            // Esconde o formulário de forma elegante
            form.style.display = "none";
            
            // Exibe a mensagem de sucesso
            mensagemSucesso.classList.remove("hidden");
            
            // Console log apenas para fins de teste no desenvolvimento
            console.log(`Nova ideia recebida de ${nomeUsuario}: ${ideiaUsuario}`);
        }
    });
});