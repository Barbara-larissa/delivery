/* ============================================================
   SISTEMA DE LOJA - GERENCIAMENTO DE CARRINHO E PEDIDOS
   COM FIREBASE - TELEFONE COMO ID DO CLIENTE
   Código Completo e Organizado
============================================================ */

// ============================================================
// 1. CONFIGURAÇÃO GLOBAL
// ============================================================
const CONFIG = {
    LOJA_TELEFONE: "5543996818242",
    TOAST_DURATION: 2500,
    SCROLL_DISTANCE: 300,
    CEP_LENGTH: 8,
    MAX_QUANTIDADE: 99
};

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// ============================================================
// 2. INICIALIZAÇÃO DO DOM
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
    console.log("✅ Inicializando aplicação...");

    // Inicializações gerais
    renderizarCarrinho();
    inicializarMenus();
    inicializarCarrinho();
    inicializarFormularios();
    inicializarEventosEspeciais();

    // ====================================================
    // Modal de acompanhamento do pedido
    // ====================================================
    const ultimoPedido = localStorage.getItem("ultimoPedido");
    const statusPedido = localStorage.getItem("statusPedido"); // opcional

    if (ultimoPedido) {
        mostrarModalAcompanhamento(); // abre a modal automaticamente
        if (statusPedido) {
            const statusEl = document.getElementById("status-texto");
            if (statusEl) statusEl.innerText = statusPedido;
        }
    }

    // ====================================================
    // Botão de histórico
    // ====================================================
    const btnRastreio = document.getElementById("btn-rastreio-historico");
    const clienteTelefone = localStorage.getItem("clienteTelefone");
    if (clienteTelefone && btnRastreio) {
        btnRastreio.style.display = "inline-block";
        btnRastreio.addEventListener("click", handleRastreio);
    }

    // ====================================================
    // Botão Sair
    // ====================================================
    const clienteNome = localStorage.getItem("clienteNome");
    if (clienteNome && clienteTelefone) {
        // Mostrar o botão de sair (deve existir no HTML com id="btn-sair")
        const btnSair = document.getElementById("btn-sair");
        if (btnSair) {
            btnSair.style.display = "inline-block";

            btnSair.addEventListener("click", () => {
                // Limpa dados do cliente
                localStorage.removeItem("clienteNome");
                localStorage.removeItem("clienteTelefone");
                localStorage.removeItem("ultimoPedido");
                localStorage.removeItem("statusPedido");

                // Redireciona para login
                window.location.href = "login.html";
            });
        }

        // Opcional: esconder link de login se existir
        const loginLink = document.querySelector('#nav_list li a[href="login.html"]');
        if (loginLink) loginLink.parentElement.style.display = "none";
    }

    console.log("✅ Aplicação inicializada com sucesso!");
});
// ============================================================
// 3. INICIALIZADORES
// ============================================================

/**
 * Inicializa todos os menus (mobile, bebidas, overlays)
 */
function inicializarMenus() {
    // Menu Mobile
    const mobileBtn = document.getElementById("mobile_btn");
    const mobileMenu = document.getElementById("mobile-menu");

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            mobileMenu.classList.toggle("active");
        });
    }

    // Dropdown de Bebidas
    const btnBebidas = document.getElementById("btn-bebidas");
    const menuBebidas = document.getElementById("bebidas-opcoes");

    if (btnBebidas && menuBebidas) {
        btnBebidas.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            menuBebidas.classList.toggle("active");
        });
    }

    // Fechar menus ao clicar fora
    document.addEventListener("click", (e) => {
        if (menuBebidas && !menuBebidas.contains(e.target) && e.target !== btnBebidas) {
            menuBebidas.classList.remove("active");
        }
        if (mobileMenu && !mobileMenu.contains(e.target) && e.target !== mobileBtn) {
            mobileMenu.classList.remove("active");
        }
    });

    // Botão fechar bebidas
    const btnFecharBebidas = document.getElementById("btn-fechar-bebidas");
    if (btnFecharBebidas) {
        btnFecharBebidas.addEventListener("click", () => {
            document.getElementById("bebidas-opcoes")?.classList.remove("active");
        });
    }

    // Overlay geral
    const overlay = document.getElementById("overlay");
    if (overlay) {
        overlay.addEventListener("click", fecharTudo);
    }
}

/**
 * Inicializa funcionalidades do carrinho
 */
function inicializarCarrinho() {
    // Setas de navegação
    configurarSetas("dishes-container", "prev-btn", "next-btn");
    configurarSetas("dishes-container-dog", "prev-btn-dog", "next-btn-dog");

    // Botão abrir carrinho
    const btnCartOpen = document.getElementById("cart-btn");
    if (btnCartOpen) {
        btnCartOpen.addEventListener("click", toggleCarrinho);
    }
}

/**
 * Inicializa formulários (login, pedido, CEP)
 */
function inicializarFormularios() {
    // Login
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", handleLogin);
    }

    // Finalizar compra
    const btnFinalizar = document.getElementById("finalizar-compra");
    if (btnFinalizar) {
        btnFinalizar.addEventListener("click", finalizarPedido);
    }

    // CEP
    const inputCEP = document.getElementById("cep");
    if (inputCEP) {
        inputCEP.addEventListener("blur", buscarCEP);
        inputCEP.addEventListener("input", mascararCEP);
    }

    // Forma de Pagamento
    const selectPagamento = document.getElementById("forma-pagamento");
    const cartaoInfo = document.getElementById("cartao-info");

    if (selectPagamento && cartaoInfo) {
        selectPagamento.addEventListener("change", function () {
            if (this.value === "credit_card") {
                cartaoInfo.style.display = "flex";
                cartaoInfo.style.flexDirection = "column";
                cartaoInfo.style.gap = "8px";
            } else {
                cartaoInfo.style.display = "none";
            }
        });
    }
}

/**
 * Inicializa eventos especiais (avaliações, rastreio)
 */
function inicializarEventosEspeciais() {
    // Avaliações
    const btnMaisAv = document.getElementById("btn-mais-avaliacoes");
    const btnFecharAv = document.getElementById("btn-fechar-avaliacoes");
    const cardsEscondidos = document.querySelectorAll(".avaliacao-card.hidden");

    if (btnMaisAv) {
        btnMaisAv.addEventListener("click", () => {
            cardsEscondidos.forEach(card => card.classList.remove("hidden"));
            btnMaisAv.classList.add("hidden");
            if (btnFecharAv) btnFecharAv.classList.remove("hidden");
        });
    }

    if (btnFecharAv) {
        btnFecharAv.addEventListener("click", () => {
            cardsEscondidos.forEach(card => card.classList.add("hidden"));
            btnFecharAv.classList.add("hidden");
            btnMaisAv.classList.remove("hidden");
            document.getElementById("avaliacoes")?.scrollIntoView({ behavior: "smooth" });
        });
    }

    // Rastreio
    const btnRastreio = document.getElementById("btn-rastreio");
    if (btnRastreio) {
        btnRastreio.addEventListener("click", handleRastreio);
    }
}

// ============================================================
// 4. FUNÇÕES DE LOGIN E CADASTRO COM FIREBASE
// ============================================================

/**
 * Valida o formato do telefone
 */
function validarTelefone(telefone) {
    const telefoneLimpo = telefone.replace(/\D/g, '');
    return telefoneLimpo.length >= 10 && telefoneLimpo.length <= 11;
}

/**
 * Processa login/cadastro do cliente
 * Salva o telefone como ID único no Firebase
 */
function handleLogin(e) {
    e.preventDefault();
    console.log("🔐 Processando login/cadastro...");

    const nome = document.getElementById("cliente-nome")?.value.trim();
    const telefone = document.getElementById("cliente-tel")?.value.trim();

    // Validação básica
    if (!nome || !telefone) {
        alert("❌ Preencha todos os campos!");
        return;
    }

    // Validar formato do telefone
    if (!validarTelefone(telefone)) {
        alert("❌ Telefone inválido! Use o formato: 11999999999");
        return;
    }

    // Salvar localmente
    localStorage.setItem("clienteNome", nome);
    localStorage.setItem("clienteTelefone", telefone);
    console.log("✅ Dados salvos no localStorage");

    // Salvar no Firebase com telefone como ID
    salvarClienteFirebase(nome, telefone);
}

/**
 * Salva os dados do cliente no Firebase usando telefone como ID
 */
function salvarClienteFirebase(nome, telefone) {
    console.log("💾 Verificando cliente no Firebase...");

    if (typeof db === 'undefined') {
        console.error("❌ Firebase não está inicializado!");
        alert("⚠️ Cadastro local realizado!");
        window.location.href = "index.html";
        return;
    }

    const clienteRef = db.ref("clientes/" + telefone);

    clienteRef.once("value", (snapshot) => {

        if (snapshot.exists()) {
            console.log("👤 Cliente já existe, apenas atualizando data...");

            clienteRef.update({
                nome: nome,
                dataAtualizacao: new Date().toISOString()
            });

            alert("✅ Login realizado com sucesso!");

        } else {
            console.log("🆕 Cliente novo, criando cadastro...");

            clienteRef.set({
                nome: nome,
                telefone: telefone,
                endereco: "", // 🔥 já deixa preparado
                dataCadastro: new Date().toISOString(),
                dataAtualizacao: new Date().toISOString(),
                status: "ativo"
            });

            alert("✅ Cadastro realizado com sucesso!");
        }

        window.location.href = "index.html";

    }, (erro) => {
        console.error("❌ Erro ao verificar cliente:", erro);
        alert("Erro ao acessar o banco de dados.");
    });
}


// ============================================================
// 5. FUNÇÕES DO CARRINHO
// ============================================================








function renderizarCarrinho() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");

    if (!cartItems) {
        console.error("❌ Elemento #cart-items não encontrado!");
        return;
    }

    cartItems.innerHTML = "";
    let valorTotalGeral = 0;
    let totalItensContador = 0;

    carrinho.forEach((item, index) => {
        const subtotal = item.preco * item.qtd;
        valorTotalGeral += subtotal;
        totalItensContador += item.qtd;

        const li = document.createElement("li");
        li.style.cssText = "list-style:none; padding: 10px 0; border-bottom: 1px solid #eee;";

        li.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start; width:100%;">
                <div style="text-align:left; flex: 1;">
                    <span style="font-weight:bold; display:block;">${item.nome}</span>
                    ${item.obs ? `<small style="color: #e9a209; font-style: italic;">Obs: ${item.obs}</small><br>` : ""}
                    <small style="color: #666;">R$ ${item.preco.toFixed(2)} cada</small>
                    <div style="margin-top:5px;">
                        <button class="btn-quantidade" data-index="${index}" data-acao="diminuir">-</button>
                        <span style="margin: 0 8px;">${item.qtd}</span>
                        <button class="btn-quantidade" data-index="${index}" data-acao="aumentar">+</button>
                    </div>
                </div>
                <div style="display:flex; align-items:center; gap: 10px;">
                    <span style="font-weight:bold; margin-right:10px;">R$ ${subtotal.toFixed(2)}</span>
                    <button class="btn-remover-item" data-index="${index}" 
                        style="background:none; border:none; color:red; cursor:pointer; font-size:1.3rem; padding:5px; min-width: 30px; min-height: 30px; pointer-events: auto;">
                        ❌
                    </button>
                </div>
            </div>`;

        cartItems.appendChild(li);
    });

    // Mostrar total
    if (carrinho.length > 0) {
        const divTotal = document.createElement("div");
        divTotal.style.cssText = "margin-top:20px; padding-top:15px; border-top:2px solid #333; text-align:right;";
        divTotal.innerHTML = `
            <span style="font-size: 1rem; color: #444;">Subtotal:</span>
            <h3 style="margin:0; font-size: 1.4rem; color: #27ae60;">Total: R$ ${valorTotalGeral.toFixed(2)}</h3>
        `;
        cartItems.appendChild(divTotal);
    } else {
        cartItems.innerHTML = "<p style='text-align:center; padding:20px; color:#888;'>Seu carrinho está vazio</p>";
    }

    if (cartCount) {
        cartCount.textContent = totalItensContador;
    }

    // Eventos dos botões de quantidade
    document.querySelectorAll(".btn-quantidade").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = parseInt(btn.dataset.index);
            const acao = btn.dataset.acao;

            if (acao === "aumentar") {
                carrinho[idx].qtd += 1;
            } else if (acao === "diminuir" && carrinho[idx].qtd > 1) {
                carrinho[idx].qtd -= 1;
            }

            salvarCarrinho();
            renderizarCarrinho();
        });
    });

    // Evento remover item
    document.querySelectorAll(".btn-remover-item").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = parseInt(btn.dataset.index);
            carrinho.splice(idx, 1);
            salvarCarrinho();
            renderizarCarrinho();
        });
    });
}








/**
 * Salva o carrinho no localStorage
 */
function salvarCarrinho() {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    renderizarCarrinho();
    console.log("✅ Carrinho salvo");
}

/**
 * Alterna visibilidade do carrinho
 */
function toggleCarrinho() {
    const dropdown = document.getElementById("cart-dropdown");
    const overlay = document.getElementById("overlay");

    if (dropdown) {
        dropdown.classList.toggle("active");
    }
    if (overlay) {
        overlay.classList.toggle("active");
    }
}

/**
 * Fecha todos os menus e modais
 */
window.fecharTudo = function () {
    console.log("🔒 Fechando todos os menus");

    const elementos = [
        'cart-dropdown',
        'overlay',
        'modal-acompanhamento',
        'bebidas-opcoes',
        'pix-modal'
    ];

    elementos.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.classList?.remove('active');
            if (el.style) el.style.display = 'none';
        }
    });
};

// ============================================================
// 6. ADIÇÃO E REMOÇÃO DE ITENS
// ============================================================

/**
 * Event listener para adicionar itens ao carrinho
 */
document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-cart");
    if (btn) {
        adicionarAoCarrinho(btn);
    }
});

/**
 * Adiciona um item ao carrinho
 */
function adicionarAoCarrinho(btn) {
    const nome = btn.dataset.nome;
    const preco = parseFloat(btn.dataset.preco);

    if (!nome || isNaN(preco)) {
        console.error("❌ Dados inválidos no botão:", { nome, preco });
        return;
    }

    let obsFinal = "";
    if (!btn.classList.contains("bebida-item")) {
        const observacao = prompt(`Alguma observação para o seu ${nome}?`);
        obsFinal = observacao ? observacao.trim() : "";
    }

    const itemExistente = carrinho.find(p => p.nome === nome && p.obs === obsFinal);

    if (itemExistente) {
        if (itemExistente.qtd >= CONFIG.MAX_QUANTIDADE) {
            alert(`⚠️ Quantidade máxima é ${CONFIG.MAX_QUANTIDADE}!`);
            return;
        }
        itemExistente.qtd++;
        console.log(`➕ Aumentando quantidade de ${nome}`);
    } else {
        carrinho.push({ nome, preco, qtd: 1, obs: obsFinal });
        console.log(`🆕 Adicionando novo item: ${nome}`);
    }

    salvarCarrinho();
    mostrarToast(nome);
}

/**
 * Remove item do carrinho
 */
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-remover-item")) {
        e.preventDefault();
        e.stopPropagation();

        const index = parseInt(e.target.getAttribute("data-index"));
        console.log(`❌ Removendo item no índice: ${index}`);

        if (index >= 0 && index < carrinho.length) {
            const itemRemovido = carrinho[index].nome;
            carrinho.splice(index, 1);
            salvarCarrinho();
            console.log(`✅ Item removido: ${itemRemovido}`);
        }
    }
});

// ============================================================
// 7. NOTIFICAÇÕES
// ============================================================

/**
 * Mostra notificação toast
 */
function mostrarToast(nome) {
    let container = document.getElementById("toast-container");

    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.style.cssText = `
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        opacity: 1;
        transition: opacity 0.5s;
        min-width: 250px;
    `;
    toast.innerHTML = `✅ <b>${nome}</b> adicionado!`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 500);
    }, CONFIG.TOAST_DURATION);
}

// ============================================================
// 8. FUNÇÕES AUXILIARES - NAVEGAÇÃO
// ============================================================

/**
 * Configura setas de navegação lateral
 */
function configurarSetas(contId, prevId, nextId) {
    const cont = document.getElementById(contId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);

    if (cont && prevBtn && nextBtn) {
        nextBtn.addEventListener("click", () => {
            cont.scrollBy({ left: CONFIG.SCROLL_DISTANCE, behavior: 'smooth' });
        });

        prevBtn.addEventListener("click", () => {
            cont.scrollBy({ left: -CONFIG.SCROLL_DISTANCE, behavior: 'smooth' });
        });
    }
}

// ============================================================
// 9. VALIDAÇÃO E FORMATAÇÃO DE FORMULÁRIO
// ============================================================

/**
 * Mascara o CEP com formato XXXXX-XXX
 */
function mascararCEP(event) {
    let cep = event.target.value.replace(/\D/g, '');

    if (cep.length > 5) {
        cep = cep.slice(0, 5) + '-' + cep.slice(5, 8);
    }

    event.target.value = cep;
}

/**
 * Busca dados do CEP na API ViaCEP
 */
async function buscarCEP(event) {
    let cep = event.target.value.replace(/\D/g, '');

    console.log("🔍 Buscando CEP:", cep);

    if (cep.length !== CONFIG.CEP_LENGTH) {
        console.warn("❌ CEP inválido (deve ter 8 dígitos)");
        document.getElementById("rua").value = "";
        document.getElementById("bairro").value = "";
        return;
    }

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const dados = await response.json();

        if (dados.erro) {
            alert("❌ CEP não encontrado!");
            return;
        }

        document.getElementById("rua").value = dados.logradouro || "";
        document.getElementById("bairro").value = dados.bairro || "";
        console.log("✅ CEP encontrado!");

    } catch (erro) {
        console.error("❌ Erro ao buscar CEP:", erro);
        alert("❌ Erro ao buscar CEP. Verifique sua conexão.");
    }
}

// ============================================================
// 10. RASTREIO
// ============================================================

/**
 * Abre modal de rastreio
 */
function handleRastreio() {
    const telefone = localStorage.getItem("clienteTelefone");

    if (!telefone) {
        alert("❌ Você precisa estar logado.");
        return;
    }

    console.log("📍 Buscando pedido para rastreio...");

    if (typeof db === 'undefined') {
        alert("❌ Firebase não está inicializado!");
        return;
    }

    db.ref("clientes/" + telefone + "/ultimoPedido")
        .once("value")
        .then(snapshot => {
            const pedidoId = snapshot.val();

            if (!pedidoId) {
                alert("❌ Nenhum pedido encontrado.");
                return;
            }

            console.log("✅ Pedido encontrado:", pedidoId);
            abrirModalRastreio(pedidoId);
        })
        .catch(erro => {
            console.error("❌ Erro ao buscar pedido:", erro);
            alert("❌ Erro ao buscar pedido.");
        });
}

// ============================================================
// 11. FINALIZAR PEDIDO
// ============================================================

/**
 * Valida os dados do formulário
 */
function validarFormularioPedido() {
    const dados = {
        nomeCli: document.getElementById("nome-cliente")?.value.trim(),
        telCli: document.getElementById("telefone")?.value.trim(),
        cep: document.getElementById("cep")?.value.trim().replace(/\D/g, ''),
        rua: document.getElementById("rua")?.value.trim(),
        bairro: document.getElementById("bairro")?.value.trim(),
        numero: document.getElementById("numero")?.value.trim(),
        formaPagamento: document.getElementById("forma-pagamento")?.value,
    };

    const validacoes = [
        { condicao: !dados.nomeCli, mensagem: "❌ Insira seu nome!", elemento: "nome-cliente" },
        { condicao: !dados.telCli, mensagem: "❌ Insira seu telefone!", elemento: "telefone" },
        { condicao: !dados.cep, mensagem: "❌ Insira seu CEP!", elemento: "cep" },
        { condicao: !dados.rua, mensagem: "❌ Insira a rua!", elemento: "rua" },
        { condicao: !dados.bairro, mensagem: "❌ Insira o bairro!", elemento: "bairro" },
        { condicao: !dados.numero, mensagem: "❌ Insira o número!", elemento: "numero" },
        { condicao: !dados.formaPagamento, mensagem: "❌ Selecione a forma de pagamento!", elemento: "forma-pagamento" },
    ];

    for (let validacao of validacoes) {
        if (validacao.condicao) {
            alert(validacao.mensagem);
            document.getElementById(validacao.elemento)?.focus();
            return null;
        }
    }

    return dados;
}

/**
 * Converte forma de pagamento para texto
 */
function obterNomePagamento(formaPagamento) {
    const mapeamento = {
        "pix": "Pix",
        "dinheiro": "Dinheiro",
        "credit_card": "Cartão de Crédito",
        "debit_card": "Cartão de Débito"
    };
    return mapeamento[formaPagamento] || "Não informado";
}

/**
 * Finaliza o pedido
 */
/**
 * Finaliza o pedido (Versão com Mercado Pago integrada)
 */
// ============================================================
window.finalizarPedido = function () {
    console.log("🛒 Iniciando finalização de pedido...");

    if (carrinho.length === 0) {
        alert("❌ Seu carrinho está vazio!");
        return;
    }

    const dados = validarFormularioPedido();
    if (!dados) return;

    const forma = dados.formaPagamento.toLowerCase();
    const endereco = `${dados.rua}, ${dados.numero} - ${dados.bairro} - CEP: ${dados.cep}`;

    let total = 0;
    let itensTxt = "";

    carrinho.forEach(i => {
        const subtotalItem = i.preco * i.qtd;
        itensTxt += `• *${i.nome}* x${i.qtd}\n${i.obs ? `  _Obs: ${i.obs}_\n` : ""}  Valor: R$ ${subtotalItem.toFixed(2)}\n\n`;
        total += subtotalItem;
    });

    const msgFinal = `🛒 *NOVO PEDIDO*\n👤 *Cliente:* ${dados.nomeCli}\n📞 *Tel:* ${dados.telCli}\n📍 *Endereço:* ${endereco}\n💳 *Pagamento:* ${forma}\n\n*ITENS:*\n${itensTxt}💰 *TOTAL: R$ ${total.toFixed(2)}*`;

    if (forma === "dinheiro") {
        window.open(
            `https://wa.me/${CONFIG.LOJA_TELEFONE}?text=${encodeURIComponent(msgFinal)}`,
            '_blank'
        );
    } else if (forma === "online") {
        if (typeof abrirMercadoPago === 'function' && carrinho.length > 0) {
            abrirMercadoPago(carrinho);
        } else {
            alert("❌ Erro: módulo de pagamento online não carregado ou carrinho vazio.");
        }
    } else {
        alert("❌ Forma de pagamento não reconhecida.");
    }

    // Limpar formulário e carrinho
    document.getElementById("form-entrega")?.reset();
    carrinho = [];
    salvarCarrinho();
    document.getElementById("cart-dropdown")?.classList.remove("active");
    document.getElementById("overlay")?.classList.remove("active");
    mostrarModalAcompanhamento();
};
// ============================================================
// FUNÇÃO DE SALVAMENTO NO FIREBASE
// ============================================================

async function salvarPedidoFirebase(dados, forma, msgFinal, total, abrirWhatsApp = true) {
    try {
        console.log("💾 Salvando pedido no Firebase...");

        if (typeof db === 'undefined') throw new Error("Firebase não está inicializado");

        const telefoneCliente = dados.telCli;
        const novoPedidoRef = db.ref('pedidos/' + telefoneCliente).push();
        const pedidoId = novoPedidoRef.key;

        const pedidoData = {
            id: pedidoId,
            cliente: dados.nomeCli,
            telefone: telefoneCliente,
            endereco: {
                cep: dados.cep,
                rua: dados.rua,
                numero: dados.numero,
                bairro: dados.bairro
            },
            itens: carrinho.map(item => ({
                nome: item.nome,
                preco: item.preco,
                quantidade: item.qtd,
                subtotal: item.preco * item.qtd,
                observacoes: item.obs || "Nenhuma"
            })),
            total: total,
            quantidadeItens: carrinho.reduce((acc, item) => acc + item.qtd, 0),
            status: 1,
            formaPagamento: forma,
            data: new Date().toLocaleString('pt-BR'),
            timestamp: Date.now(),
            mensagem: msgFinal
        };

        // Salva no Firebase
        await novoPedidoRef.set(pedidoData);
        console.log("✅ Pedido salvo:", pedidoId);

        // Atualiza cliente
        await db.ref("clientes/" + telefoneCliente).update({
            nome: dados.nomeCli,
            telefone: telefoneCliente,
            endereco: `${dados.rua}, ${dados.numero} - ${dados.bairro} - CEP: ${dados.cep}`,
            dataAtualizacao: new Date().toISOString()
        });

        // Salva último pedido
        await db.ref("clientes/" + telefoneCliente + "/ultimoPedido").set(pedidoId);
        localStorage.setItem("ultimoPedido", pedidoId);

        // 🔥 PAGAMENTO
        // Pagamento
        if (forma === "dinheiro") {
            window.open(
                `https://wa.me/${CONFIG.LOJA_TELEFONE}?text=${encodeURIComponent(msgFinal)}`,
                '_blank'
            );
        } else if (forma === "online") {  // aqui considera online qualquer pagamento via Mercado Pago
            if (typeof abrirMercadoPago === 'function' && carrinho.length > 0) {
                abrirMercadoPago(carrinho);
            } else {
                alert("❌ Erro: módulo de pagamento online não carregado ou carrinho vazio.");
            }
        }


        mostrarModalAcompanhamento();
        limparFormulario();
        carrinho = [];
        salvarCarrinho();

        document.getElementById("cart-dropdown")?.classList.remove("active");
        document.getElementById("overlay")?.classList.remove("active");

    } catch (erro) {
        console.error("❌ Erro ao salvar pedido:", erro);
        alert(`❌ Erro: ${erro.message}`);
    }
}








// ============================================================
// MODAL DE ACOMPANHAMENTO CONTROLADA PELO FIREBASE
// ============================================================

function mostrarModalAcompanhamento() {
    const modal = document.getElementById('modal-acompanhamento');
    const overlay = document.getElementById('overlay');

    if (modal) modal.classList.add('active');
    if (overlay) overlay.classList.add('active');
}

function fecharAcompanhamento() {
    const modal = document.getElementById('modal-acompanhamento');
    const overlay = document.getElementById('overlay');

    if (modal) modal.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
}
function animarBarraProgresso() {
    const barra = document.getElementById('barra-progresso');
    if (barra) {
        let width = 30;
        const interval = setInterval(() => {
            width += Math.random() * 20;
            if (width > 90) width = 90;
            barra.style.width = width + '%';

            if (width >= 90) {
                clearInterval(interval);
            }
        }, 1000);
    }
}

// ============================================================
// 12. OBSERVER PARA MODAL (MUTAÇÃO DO DOM)
// ============================================================

const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.attributeName === 'style') {
            const modal = document.getElementById('modal-acompanhamento');
            if (modal && modal.style.display === 'block') {
                animarBarraProgresso();
            }
        }
    });
});

const configObserver = {
    attributes: true,
    attributeFilter: ['style']
};

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modal-acompanhamento');
    if (modal) {
        observer.observe(modal, configObserver);
    }
});


// ===============================
// SLIDER DO CARRINHO
// ===============================

const btnContinuar = document.getElementById("btn-continuar");
const paginaCarrinho = document.getElementById("pagina-carrinho");
const paginaDados = document.getElementById("pagina-dados");

if (paginaDados) {
    paginaDados.style.display = "none";
}

if (btnContinuar) {
    btnContinuar.addEventListener("click", () => {

        paginaCarrinho.style.display = "none";
        paginaDados.style.display = "block";

    });
}

   // Botão Continuar → da tela do carrinho
    document.getElementById("btn-continuar").addEventListener("click", () => {
        document.getElementById("pagina-carrinho").style.display = "none";
        document.getElementById("pagina-dados").style.display = "block";
    });

    // Botão Voltar ← da tela de dados
    document.getElementById("voltar-carrinho").addEventListener("click", () => {
        document.getElementById("pagina-dados").style.display = "none";
        document.getElementById("pagina-carrinho").style.display = "block";
    });