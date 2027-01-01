// Ajustes de layout. Não altera a lógica de js/script.js.
(() => {
    const $ = s => document.querySelector(s);

    // Busca dentro do topo fixo
    $(".topo").appendChild($(".pesquisa"));

    // Chamada principal
    $(".boas-vindas p").textContent = "Moda direto de Caruaru, no atacado e no varejo.";
    $(".boas-vindas").insertAdjacentHTML("beforeend", "<strong>Finalize seu pedido pelo WhatsApp</strong>");

    // Botões de administração só aparecem depois de tocar em "Área do lojista"
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "acesso-lojista";
    botao.textContent = "Área do lojista";
    botao.onclick = () => document.body.classList.toggle("modo-lojista");
    $("main").appendChild(botao);

    $('meta[name="theme-color"]').content = "#6d0b91";
})();
