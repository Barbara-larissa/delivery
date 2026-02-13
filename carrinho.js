/* ============================================================
   1. CONFIGURAÇÕES E VARIÁVEIS GLOBAIS
============================================================ */
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
const lojaTelefone = "5543996818242";

/* ============================================================
   2. INICIALIZAÇÃO DE EVENTOS
============================================================ */
document.addEventListener("DOMContentLoaded", () => {
    const btnCarrinho = document.getElementById("cart-btn");
    const overlay = document.getElementById("overlay");
    const btnFinalizar = document.getElementById("finalizar-compra");

    if (btnCarrinho) btnCarrinho.addEventListener("click", toggleCarrinho);
    if (overlay) overlay.addEventListener("click", fecharTudo);
    if (btnFinalizar) btnFinalizar.addEventListener("click", finalizarPedido);

    // LÓGICA DAS AVALIAÇÕES
    const btnAbrirAv = document.getElementById("btn-mais-avaliacoes");
    const btnFecharAv = document.getElementById("btn-fechar-avaliacoes");
    const cardsEscondidos = document.querySelectorAll(".avaliacao-card.hidden");

    if (btnAbrirAv) {
        btnAbrirAv.addEventListener("click", () => {
            cardsEscondidos.forEach(card => card.classList.remove("hidden"));
            btnAbrirAv.style.display = "none";
            if (btnFecharAv) btnFecharAv.classList.remove("hidden");
        });
    }

    if (btnFecharAv) {
        btnFecharAv.addEventListener("click", () => {
            cardsEscondidos.forEach(card => card.classList.add("hidden"));
            btnFecharAv.classList.add("hidden");
            if (btnAbrirAv) btnAbrirAv.style.display = "inline-block";
        });
    }

    // LÓGICA DAS BEBIDAS (Dropdown)
    const btnBebidas = document.getElementById('btn-bebidas');
    const opcoesBebidas = document.getElementById('bebidas-opcoes');

    if (btnBebidas && opcoesBebidas) {
        btnBebidas.addEventListener('click', (e) => {
            e.stopPropagation();
            opcoesBebidas.classList.toggle('active');
        });
        document.addEventListener('click', () => opcoesBebidas.classList.remove('active'));
    }

    // LÓGICA DAS SETAS
    configurarSetas('dishes-container', 'prev-btn', 'next-btn');
    configurarSetas('dishes-container-dog', 'prev-btn-dog', 'next-btn-dog');

    renderizarCarrinho();
});

/* ============================================================
   3. FUNÇÕES DO CARRINHO
============================================================ */

function renderizarCarrinho() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    if (!cartItems) return;

    cartItems.innerHTML = "";
    let total = 0;
    let totalItens = 0;

    carrinho.forEach((item, index) => {
        total += item.preco * item.qtd;
        totalItens += item.qtd;
        const li = document.createElement("li");
        li.innerHTML = `
            <div style="display:flex; justify-content:space-between; width:100%; align-items:center; margin-bottom:10px; border-bottom:1px solid #eee; padding-bottom:5px;">
                <div style="display:flex; flex-direction:column; text-align:left;">
                    <span style="font-weight:600;">${item.nome} x${item.qtd}</span>
                    ${item.obs ? `<small style="color: #e9a209; font-style: italic;">Obs: ${item.obs}</small>` : ""}
                    <small>R$ ${item.preco.toFixed(2)}</small>
                </div>
                <span>R$ ${(item.preco * item.qtd).toFixed(2)} 
                    <button onclick="removerItem(${index})" style="background:none; border:none; color:red; cursor:pointer; margin-left:10px;">❌</button>
                </span>
            </div>`;
        cartItems.appendChild(li);
    });

    if (carrinho.length === 0) {
        cartItems.innerHTML = "<p style='text-align:center; padding:10px;'>Carrinho vazio</p>";
    } else {
        const totalDiv = document.createElement("div");
        totalDiv.innerHTML = `<h3 style="text-align:right; margin-top:10px;">Total: R$ ${total.toFixed(2)}</h3>`;
        cartItems.appendChild(totalDiv);
    }
    if (cartCount) cartCount.textContent = totalItens;
}

function toggleCarrinho() {
    const cart = document.getElementById("cart-dropdown");
    const overlay = document.getElementById("overlay");
    if (cart) cart.classList.toggle("active");
    if (overlay) overlay.classList.toggle("active");
}

function fecharTudo() {
    const cart = document.getElementById("cart-dropdown");
    const overlay = document.getElementById("overlay");
    if (cart) cart.classList.remove("active");
    if (overlay) overlay.classList.remove("active");
}

function salvarCarrinho() {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    renderizarCarrinho();
}

window.removerItem = function(index) {
    carrinho.splice(index, 1);
    salvarCarrinho();
}

/* ============================================================
   4. ADICIONAR AO CARRINHO (COM OBSERVAÇÃO FILTRADA)
============================================================ */
document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-cart");
    if (btn) {
        const nome = btn.dataset.nome;
        const preco = parseFloat(btn.dataset.preco);
        if (!nome || isNaN(preco)) return;

        let obsFinal = "";
        // SÓ pergunta se NÃO for bebida (classe bebida-item deve estar no HTML das bebidas)
        if (!btn.classList.contains("bebida-item")) {
            const observacao = prompt(`Alguma observação para o seu ${nome}? (Ex: Sem cebola, bem passado...)`);
            obsFinal = observacao ? observacao.trim() : "";
        }

        const itemExistente = carrinho.find(p => p.nome === nome && p.obs === obsFinal);
        if (itemExistente) {
            itemExistente.qtd++;
        } else {
            carrinho.push({ nome, preco, qtd: 1, obs: obsFinal });
        }

        salvarCarrinho();
        mostrarToast(nome);
        
        const cartIcon = document.getElementById("cart-btn");
        if (cartIcon) {
            cartIcon.style.transform = "scale(1.3)";
            setTimeout(() => cartIcon.style.transform = "scale(1)", 200);
        }
    }
});

function mostrarToast(nome) {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `✅ <b>${nome}</b> adicionado!`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 500);
    }, 2500);
}

/* ============================================================
   5. FINALIZAR PEDIDO (WHATSAPP + TEMPO + PIX)
============================================================ */
async function finalizarPedido() {
    if (carrinho.length === 0) return alert("Seu carrinho está vazio!");

    const nome = prompt("👤 Qual o seu nome?");
    if (!nome) return;
    const tel = prompt("📱 Telefone:");
    if (!tel) return;

    let endFinal = "";
    const opcao = prompt("📍 Endereço:\n1 - CEP (Auto)\n2 - Manual");
    if (opcao === "1") {
        const cep = prompt("Digite o CEP (apenas números):");
        try {
            const r = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const d = await r.json();
            if (d.erro) throw new Error();
            const n = prompt("Número da casa:");
            endFinal = `${d.logradouro}, ${n} - ${d.bairro} (${d.localidade})`;
        } catch { alert("CEP não encontrado, digite manualmente."); return; }
    } else {
        endFinal = prompt("Endereço completo (Rua, Nº, Bairro):");
        if (!endFinal) return;
    }

    const pag = prompt("💳 Pagamento:\n1-Crédito 2-Débito 3-Pix 4-Dinheiro");
    const forma = ["", "Crédito", "Débito", "Pix", "Dinheiro"][pag] || "Dinheiro";

    let total = 0; 
    let totalQtd = 0;
    let itensTxt = "";
    
    carrinho.forEach(i => {
        itensTxt += `• *${i.nome}* x${i.qtd}\n`;
        if (i.obs) itensTxt += `   _Obs: ${i.obs}_\n`;
        itensTxt += `   Valor: R$ ${(i.preco * i.qtd).toFixed(2)}\n\n`;
        total += i.preco * i.qtd;
        totalQtd += i.qtd;
    });

    const tempoMin = 30 + (totalQtd * 3);
    const tempoMax = tempoMin + 15;

    const msgFinal = `🛒 *NOVO PEDIDO*
------------------------------
👤 *Cliente:* ${nome}
📱 *Tel:* ${tel}
📍 *End:* ${endFinal}
💳 *Pag:* ${forma}
⏱️ *Tempo estimado:* ${tempoMin} a ${tempoMax} min
------------------------------
*ITENS:*
${itensTxt}
------------------------------
💰 *TOTAL: R$ ${total.toFixed(2)}*`;

    if (pag === "3") { // Lógica do PIX
        const modal = document.getElementById("pix-modal");
        const qrCodeImg = document.getElementById("pix-qrcode");
        const valorModal = document.getElementById("pix-valor");

        if (modal && qrCodeImg) {
            qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=PIX-CHAVE-43996818242-VALOR-${total.toFixed(2)}`;
            if (valorModal) valorModal.textContent = `R$ ${total.toFixed(2)}`;
            
            modal.classList.add("active");
            
            document.getElementById("pix-ok").onclick = () => {
                modal.classList.remove("active");
                abrirZap(msgFinal);
            };
        }
    } else {
        abrirZap(msgFinal);
    }
}

function abrirZap(msg) {
    const link = `https://wa.me/${lojaTelefone}?text=${encodeURIComponent(msg)}`;
    window.location.href = link; // Abre na mesma aba para garantir envio estável
    
    // Limpeza após envio
    carrinho = [];
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    renderizarCarrinho();
    fecharTudo();
}

/* ============================================================
   6. FUNÇÃO AUXILIAR SETAS DE ROLAGEM
============================================================ */
function configurarSetas(contId, prevId, nextId) {
    const cont = document.getElementById(contId);
    const prev = document.getElementById(prevId);
    const next = document.getElementById(nextId);
    if (cont && prev && next) {
        next.onclick = () => cont.scrollBy({ left: 300, behavior: 'smooth' });
        prev.onclick = () => cont.scrollBy({ left: -300, behavior: 'smooth' });
    }
}