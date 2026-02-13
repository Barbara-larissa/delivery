document.addEventListener("DOMContentLoaded", () => {

    /* ============================================================
       1. MENU MOBILE (SEM ESCURECER O FUNDO)
    ============================================================ */
    const mobileBtn = document.getElementById("mobile_btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const overlay = document.getElementById("overlay"); // Mantemos a referência para o carrinho

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            mobileMenu.classList.toggle("active");
            
            // Removido o toggle do overlay para não escurecer a tela no mobile
            
            // Fecha o menu de bebidas se ele estiver aberto ao abrir o mobile
            const menuBebidas = document.getElementById("bebidas-opcoes");
            if (menuBebidas) menuBebidas.classList.remove("active");
        });
    }

    // Fecha o menu mobile ao clicar em um link (Início, Cardápio, etc)
    const menuLinks = document.querySelectorAll("#mobile_nav_list a, #mobile-menu a");
    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
        });
    });

    /* ============================================================
       2. BEBIDAS (CORRIGIDO PARA ABRIR)
    ============================================================ */
    const btnBebidas = document.getElementById("btn-bebidas");
    const menuBebidas = document.getElementById("bebidas-opcoes");
    const btnFecharBebidas = document.getElementById("btn-fechar-bebidas");

    if (btnBebidas && menuBebidas) {
        // FUNÇÃO DE ABRIR
        btnBebidas.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation(); // Impede que o clique feche o menu na mesma hora
            menuBebidas.classList.toggle("active");
        });

        // Selecionar bebida e fechar
        const itensBebida = menuBebidas.querySelectorAll(".bebida-item");
        itensBebida.forEach(item => {
            item.addEventListener("click", () => {
                const nome = item.dataset.nome;
                if (nome) btnBebidas.innerHTML = `🥤 ${nome}`;
                menuBebidas.classList.remove("active");
            });
        });

        // Botão Fechar interno
        if (btnFecharBebidas) {
            btnFecharBebidas.addEventListener("click", (e) => {
                e.stopPropagation();
                menuBebidas.classList.remove("active");
            });
        }
    }

    /* ============================================================
       3. FECHAR TUDO AO CLICAR FORA (OU NO OVERLAY DO CARRINHO)
    ============================================================ */
    document.addEventListener("click", (e) => {
        // Fecha bebidas se clicar fora
        if (menuBebidas && !menuBebidas.contains(e.target) && e.target !== btnBebidas) {
            menuBebidas.classList.remove("active");
        }
        // Fecha menu mobile se clicar fora
        if (mobileMenu && !mobileMenu.contains(e.target) && e.target !== mobileBtn) {
            mobileMenu.classList.remove("active");
        }
    });

    if (overlay) {
        overlay.addEventListener("click", () => {
            // O overlay agora só é usado pelo carrinho
            const cart = document.getElementById("cart-dropdown");
            if (cart) cart.classList.remove("active");
            overlay.classList.remove("active");
        });
    }

    /* ============================================================
       4. AVALIAÇÕES (VER MAIS / FECHAR)
    ============================================================ */
    const btnMais = document.getElementById("btn-mais-avaliacoes");
    const btnFechar = document.getElementById("btn-fechar-avaliacoes");
    const cardsEscondidos = document.querySelectorAll(".avaliacao-card.hidden");

    if (btnMais && btnFechar) {
        btnMais.addEventListener("click", () => {
            cardsEscondidos.forEach(card => card.classList.remove("hidden"));
            btnMais.classList.add("hidden");
            btnFechar.classList.remove("hidden");
        });

        btnFechar.addEventListener("click", () => {
            cardsEscondidos.forEach(card => card.classList.add("hidden"));
            btnFechar.classList.add("hidden");
            btnMais.classList.remove("hidden");
            document.getElementById("avaliacoes").scrollIntoView({ behavior: "smooth" });
        });
    }

    /* ============================================================
       5. SETAS DE ROLAGEM
    ============================================================ */
    function configurarSetas(containerId, prevBtnId, nextBtnId) {
        const container = document.getElementById(containerId);
        const prevBtn = document.getElementById(prevBtnId);
        const nextBtn = document.getElementById(nextBtnId);

        if (container && prevBtn && nextBtn) {
            nextBtn.onclick = () => container.scrollBy({ left: 310, behavior: "smooth" });
            prevBtn.onclick = () => container.scrollBy({ left: -310, behavior: "smooth" });
        }
    }

    configurarSetas("dishes-container", "prev-btn", "next-btn");
    configurarSetas("dishes-container-dog", "prev-btn-dog", "next-btn-dog");
});




// TESTE DE EMERGÊNCIA
const btnBebidaTeste = document.getElementById('btn-bebidas');
const menuBebidaTeste = document.getElementById('bebidas-opcoes');

if (btnBebidaTeste) {
    btnBebidaTeste.onclick = function(e) {
        console.log("BOTÃO CLICADO!"); // Se isso aparecer no F12, o JS está vivo!
        menuBebidaTeste.classList.toggle('active');
    }
} else {
    console.log("ERRO: O JavaScript não achou o ID 'btn-bebidas' no seu HTML!");
}

