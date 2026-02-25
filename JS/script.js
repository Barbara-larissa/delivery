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



    // ====================================================
    // 🔒 VERIFICAR LOGIN
    // ====================================================

    const clienteTelefone =
        localStorage.getItem("clienteTelefone");


    const paginaAtual =
        window.location.pathname;


    // Só bloqueia se NÃO for login.html

    if (!clienteTelefone &&
        !paginaAtual.includes("login.html")) {

        console.log("🔒 Usuário não logado");

        window.location.href = "login.html";

        return;

    }


    // ====================================================
    // 🔧 INICIALIZAÇÃO GERAL (IGUAL SEU CODIGO)
    // ====================================================

    renderizarCarrinho();

    inicializarMenus();

    inicializarCarrinho();

    inicializarFormularios();

    inicializarEventosEspeciais();



    // ====================================================
    // MODAL PEDIDO
    // ====================================================

    const ultimoPedido =
        localStorage.getItem("ultimoPedido");

    const statusPedido =
        localStorage.getItem("statusPedido");


    if (ultimoPedido) {

        mostrarModalAcompanhamento();

        if (statusPedido) {

            const statusEl =
                document.getElementById("status-texto");

            if (statusEl)
                statusEl.innerText = statusPedido;

        }

    }



    // ====================================================
    // BOTÃO HISTÓRICO
    // ====================================================

    const btnRastreio =
        document.getElementById(
            "btn-rastreio-historico"
        );


    if (clienteTelefone && btnRastreio) {

        btnRastreio.style.display =
            "inline-block";

        btnRastreio.addEventListener(
            "click",
            handleRastreio
        );

    }



    // ====================================================
    // BOTÃO SAIR
    // ====================================================

    const clienteNome =
        localStorage.getItem(
            "clienteNome"
        );


    if (clienteNome && clienteTelefone) {

        const btnSair =
            document.getElementById(
                "btn-sair"
            );


        if (btnSair) {

            btnSair.style.display =
                "inline-block";


            btnSair.addEventListener(
                "click",
                () => {

                    localStorage.removeItem(
                        "clienteNome"
                    );

                    localStorage.removeItem(
                        "clienteTelefone"
                    );

                    localStorage.removeItem(
                        "ultimoPedido"
                    );

                    localStorage.removeItem(
                        "statusPedido"
                    );


                    window.location.href =
                        "login.html";

                });

        }



        // esconder login

        const loginLink =
            document.querySelector(
                '#nav_list li a[href="login.html"]'
            );


        if (loginLink)

            loginLink.parentElement.style.display =
                "none";


    }



    // ====================================================
    // 🍔 AUTO PREENCHER (ESTILO APP DELIVERY)
    // ====================================================


    const nomeSalvo =
        localStorage.getItem(
            "clienteNome"
        );


    if (nomeSalvo) {

        const campo =
            document.getElementById(
                "nome-cliente"
            );


        if (campo)

            campo.value =
                nomeSalvo;

    }



    const telSalvo =
        localStorage.getItem(
            "clienteTelefone"
        );


    if (telSalvo) {

        const campo =
            document.getElementById(
                "telefone"
            );


        if (campo)

            campo.value =
                telSalvo;

    }



    // ====================================================
    // 🔥 ENDEREÇO FIREBASE
    // ====================================================

    if (typeof db !== "undefined") {

        const tel =
            localStorage.getItem(
                "clienteTelefone"
            );


        if (tel) {

            db.ref(
                "clientes/" + tel
            )
                .once("value")
                .then(s => {


                    const d = s.val();

                    if (!d) return;



                    if (d.endereco) {

                        console.log(
                            "📦 Endereço carregado"
                        );



                        const cep =
                            document.getElementById("cep");

                        const rua =
                            document.getElementById("rua");

                        const bairro =
                            document.getElementById("bairro");

                        const numero =
                            document.getElementById("numero");



                        if (cep)
                            cep.value =
                                d.endereco.cep || "";


                        if (rua)
                            rua.value =
                                d.endereco.rua || "";


                        if (bairro)
                            bairro.value =
                                d.endereco.bairro || "";


                        if (numero)
                            numero.value =
                                d.endereco.numero || "";


                    }


                });


        }


    }



    console.log(
        "✅ Aplicação inicializada com sucesso!"
    );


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

    const telefoneLimpo =
        telefone.replace(/\D/g, '');

    return telefoneLimpo.length >= 10
        &&
        telefoneLimpo.length <= 11;

}

/**
 * Processa login/cadastro do cliente
 * Salva o telefone como ID único no Firebase
 */
function handleLogin(e) {

    e.preventDefault();

    console.log(
        "🔐 Processando login..."
    );

    const nome =
        document
            .getElementById("cliente-nome")
            ?.value
            .trim();

    let telefone =
        document
            .getElementById("cliente-tel")
            ?.value
            .trim();

    if (!nome || !telefone) {

        alert(
            "Preencha tudo"
        );

        return;

    }

    /* limpa telefone */

    telefone =
        telefone
            .replace(/\D/g, '');

    /* valida telefone */

    if (!validarTelefone(telefone)) {

        alert(
            "Telefone inválido"
        );

        return;

    }

    /* salva local */

    localStorage.setItem(
        "clienteNome",
        nome
    );

    localStorage.setItem(
        "clienteTelefone",
        telefone
    );

    console.log(
        "Salvo local"
    );

    /* salva firebase */

    salvarClienteFirebase(
        nome,
        telefone
    );

}

/**
 * Salva os dados do cliente no Firebase usando telefone como ID
 */
function salvarClienteFirebase(
    nome,
    telefone
) {

    console.log(
        "Firebase cliente"
    );

    if (typeof db === 'undefined') {

        console.log(
            "Sem firebase"
        );

        window.location.href =
            "index.html";

        return;

    }

    const clienteRef =
        db.ref(
            "clientes/" + telefone
        );

    clienteRef.once(
        "value",

        snapshot => {

            if (snapshot.exists()) {

                clienteRef.update({

                    nome: nome,

                    dataAtualizacao:
                        new Date()
                            .toISOString()

                });

                console.log(
                    "Cliente existe"
                );

            }
            else {

                clienteRef.set({

                    nome: nome,

                    telefone: telefone,

                    endereco: {},

                    dataCadastro:
                        new Date()
                            .toISOString(),

                    dataAtualizacao:
                        new Date()
                            .toISOString(),

                    status: "ativo"

                });

                console.log(
                    "Cliente novo"
                );

            }

            window.location.href =
                "index.html";

        },

        erro => {

            console.log(
                "Erro firebase",
                erro
            );

            alert(
                "Erro Firebase"
            );

        }

    );

}

// ============================================================
// 5. FUNÇÕES DO CARRINHO
// ============================================================

/**
 * Renderiza o carrinho na interface
 */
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
                    <span style="font-weight:bold; display:block;">${item.nome} x${item.qtd}</span>
                    ${item.obs ? `<small style="color: #e9a209; font-style: italic;">Obs: ${item.obs}</small><br>` : ""}
                    <small style="color: #666;">R$ ${item.preco.toFixed(2)} cada</small>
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
// 9. CEP
// ============================================================

function mascararCEP(event) {
    let cep = event.target.value.replace(/\D/g, '');

    if (cep.length > 5) {
        cep = cep.slice(0, 5) + '-' + cep.slice(5, 8);
    }

    event.target.value = cep;
}

function buscarCEP() {

    const cep =
        document.getElementById("cep")
            .value
            .replace(/\D/g, '');


    if (cep.length != 8) return;


    console.log("Buscando CEP:", cep);


    // API 1

    fetch(
        "https://viacep.com.br/ws/" + cep + "/json/"
    )

        .then(r => r.json())

        .then(d => {


            if (d.erro) {

                throw "Erro";

            }


            preencherEndereco(d);

        })


        .catch(() => {


            console.log("ViaCEP falhou");


            // API 2 backup

            fetch(
                "https://brasilapi.com.br/api/cep/v1/" + cep
            )

                .then(r => r.json())

                .then(d => {


                    preencherEndereco({

                        logradouro: d.street,

                        bairro: d.neighborhood

                    });


                })

                .catch(() => {


                    alert("Erro ao buscar CEP");

                });


        });


}



function preencherEndereco(dados) {

    document.getElementById("rua").value =
        dados.logradouro || "";


    document.getElementById("bairro").value =
        dados.bairro || "";


    console.log("CEP OK");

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
// 11. FINALIZAR PEDIDO PART 1
// ============================================================
 /* Valida os dados do formulário*/
 
function validarFormularioPedido() {

    const dados = {

        nomeCli:
            document.getElementById("nome-cliente")?.value.trim(),

        telCli:
            document.getElementById("telefone")?.value.trim(),

        cep:
            document.getElementById("cep")?.value.trim().replace(/\D/g, ''),

        rua:
            document.getElementById("rua")?.value.trim(),

        bairro:
            document.getElementById("bairro")?.value.trim(),

        numero:
            document.getElementById("numero")?.value.trim(),

        formaPagamento:
            document.getElementById("forma-pagamento")?.value,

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


/*=================================
 * Converte forma de pagamento para texto
 ==============================*/
function obterNomePagamento(formaPagamento) {

    const mapeamento = {

        "online": "Mercado Pago"

    };

    return mapeamento[formaPagamento] || "Mercado Pago";

}



// ===========================
// Finaliza pedido Parte 2 fomade pagamento
// ===========================

window.finalizarPedido = async function () {

    console.log("🛒 Iniciando finalização de pedido...");

    if (carrinho.length === 0) {
        alert("❌ Seu carrinho está vazio!");
        return;
    }

    // ✅ Valida todos os campos do formulário
    const dados = validarFormularioPedido();
    if (!dados) return;

    // ==========================
    // Calcula total e itens
    // ==========================
    let total = 0;
    let itensTxt = "";
    carrinho.forEach(i => {
        const subtotalItem = i.preco * i.qtd;
        itensTxt += `• *${i.nome}* x${i.qtd}\n${i.obs ? `  _Obs: ${i.obs}_\n` : ""}  Valor: R$ ${subtotalItem.toFixed(2)}\n\n`;
        total += subtotalItem;
    });

    const endereco = `${dados.rua}, ${dados.numero} - ${dados.bairro} - CEP: ${dados.cep}`;
    const forma = dados.formaPagamento === "online" ? "Mercado Pago" : "Dinheiro na entrega";

    const msgFinal = `🛒 *NOVO PEDIDO*\n👤 *Cliente:* ${dados.nomeCli}\n📞 *Tel:* ${dados.telCli}\n📍 *Endereço:* ${endereco}\n💳 *Pagamento:* ${forma}\n\n*ITENS:*\n${itensTxt}💰 *TOTAL: R$ ${total.toFixed(2)}*`;

    console.log("✅ Dados validados");

    // ==========================
    // SE FOR ONLINE → ABRE MERCADO PAGO
    // ==========================
    if (dados.formaPagamento === "online") {
        console.log("💳 Pagamento online selecionado, abrindo Mercado Pago...");
        abrirMercadoPago(total, dados); // função modular da pasta /pagamentos
        return; // evita salvar duas vezes antes do pagamento ser concluído
    }

    // ==========================
    // DINHEIRO → SALVA DIRETO NO FIREBASE
    // ==========================
    await salvarPedidoFirebase(dados, forma, msgFinal, total);

    // Limpa carrinho e formulário
    carrinho = [];
    salvarCarrinho();
    limparFormulario();

    alert("✅ Pedido finalizado! Você escolheu pagar em dinheiro na entrega.");
};
/*==========================
 * Salva referência do pedido no cliente
 ========================================*/
function salvarUltimoPedidoCliente(telCli, pedidoId) {
    if (typeof db === 'undefined') {
        console.warn("⚠️ Firebase não disponível para salvar último pedido");
        return;
    }

    try {
        db.ref("clientes/" + telCli + "/ultimoPedido").set(pedidoId, (erro) => {
            if (erro) {
                console.error("❌ Erro ao atualizar último pedido:", erro);
            } else {
                console.log("✅ Último pedido atualizado para cliente:", telCli);
            }
        });

        db.ref("clientes/" + telCli + "/pedidos/" + pedidoId).set({
            id: pedidoId,
            data: new Date().toISOString(),
            status: "recebido"
        });

    } catch (erro) {
        console.error("❌ Erro ao salvar pedido do cliente:", erro);
    }
}

/*============================================
 * Salva pedido no Firebase - COM TELEFONE COMO ID DO CLIENTE
============================================= */
async function salvarPedidoFirebase(dados, forma, msgFinal, total) {
    try {
        console.log("💾 Salvando pedido no Firebase...");

        if (typeof db === 'undefined') {
            throw new Error("Firebase não está inicializado");
        }


        // 🔥 TELEFONE VIRA A PASTA PRINCIPAL

        let telefoneCliente = dados.telCli;

        if (!telefoneCliente) {
            alert("Erro: telefone não encontrado");
            return;
        }

        // 🔥 ID do pedido
        let pedidoId = Date.now();

        // 🔥 Caminho do Firebase
        let novoPedidoRef =
            db.ref("pedidos/" + telefoneCliente + "/" + pedidoId);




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

        await novoPedidoRef.set(pedidoData);
        console.log("✅ Pedido salvo organizado por cliente:", pedidoId);

        // 🔥 Atualiza endereço fixo do cliente
        await db.ref("clientes/" + telefoneCliente).update({
            nome: dados.nomeCli,
            telefone: telefoneCliente,
            endereco: `${dados.rua}, ${dados.numero} - ${dados.bairro} - CEP: ${dados.cep}`,
            dataAtualizacao: new Date().toISOString()
        });

        // 🔥 Salva último pedido
        await db.ref("clientes/" + telefoneCliente + "/ultimoPedido").set(pedidoId);

        localStorage.setItem("ultimoPedido", pedidoId);

        window.open(
            `https://wa.me/${CONFIG.LOJA_TELEFONE}?text=${encodeURIComponent(msgFinal)}`,
            '_blank'
        );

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

/* ======================
   💳 MERCADO PAGO
====================== */

// 🔑 Sua Public Key do Mercado Pago
const mp = new MercadoPago('APP_USR-51c5a603-717a-4599-b905-137217ac72e0', {
    locale: 'pt-BR'
});


async function checkoutMercadoPago(dadosPedido) {

    try {

        console.log("📦 Enviando pedido:", dadosPedido);

        const response = await fetch('pagar.php', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                titulo: "Pedido Hamburgueria",
                valor: dadosPedido.total,
                telefone: dadosPedido.telCli
            })

        });

        const preference = await response.json();

        console.log("✅ Preference criada:", preference);

        mp.checkout({

            preference: {
                id: preference.id
            },

            autoOpen: true

        });

    } catch (erro) {

        console.log("❌ Erro Mercado Pago:", erro);

        alert("Erro ao abrir pagamento");

    }

}


/* ======================
   ABRIR MERCADO PAGO
====================== */

function abrirMercadoPago(total, dados) {

    console.log("💳 Abrindo Mercado Pago");

    checkoutMercadoPago({
        total: total,
        telCli: dados.telCli
    });

}