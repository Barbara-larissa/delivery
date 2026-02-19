/* ============================================================
    LÓGICA DE STATUS VIA FIREBASE (TEMPO REAL)
============================================================ */

document.addEventListener("DOMContentLoaded", () => {

    const urlParams = new URLSearchParams(window.location.search);
    const pedidoId = urlParams.get('id');

    if (!pedidoId) {
        console.error("ID do pedido não encontrado na URL.");
        return;
    }

    let ultimoStatus = null;

    db.ref('pedidos/' + pedidoId + '/status')
        .on('value', (snapshot) => {

            const fase = snapshot.val();

            if (fase === null) {
                if (fase === null) {
                    console.error("Pedido não encontrado no banco.");
                    return;
                }

                return;
            }

            // Só executa se mudou de status
            if (fase !== ultimoStatus) {
                atualizarInterfaceStatus(fase);

                if (ultimoStatus !== null) {
                    tocarSomNotificacao();
                }

                ultimoStatus = fase;
            }

        });

});


/* ============================================================
    FUNÇÃO QUE ATUALIZA A INTERFACE AUTOMATICAMENTE
============================================================ */

function atualizarInterfaceStatus(fase) {

    const statusTexto = document.getElementById('status-texto');
    const barra = document.getElementById('barra-progresso');
    const modal = document.getElementById('modal-acompanhamento');
    const tempoEstimado = document.getElementById('status-pedido');

    const etapas = {
        1: { texto: "📝 Pedido recebido!", cor: "#e9a209", largura: "15%" },
        2: { texto: "🔥 Preparando seu lanche...", cor: "#e67e22", largura: "50%" },
        3: { texto: "🛵 Saiu para entrega!", cor: "#2ecc71", largura: "85%" },
        4: { texto: "✅ Entregue! Bom apetite 😋", cor: "#27ae60", largura: "100%" }
    };

    const config = etapas[fase];

    if (!config) return;

    if (statusTexto) {
        statusTexto.innerText = config.texto;
    }

    if (barra) {
        barra.style.transition = "all 0.5s ease";
        barra.style.width = config.largura;
        barra.style.backgroundColor = config.cor;
    }

    // Esconde tempo estimado após sair para entrega
    if (fase >= 3 && tempoEstimado) {
        tempoEstimado.style.display = 'none';
    }

    // Se foi entregue, limpa pedido salvo
    if (fase === 4) {
        localStorage.removeItem("ultimoPedido");
    }

    // Garante que o modal abra
    if (modal) {
        modal.style.display = 'block';

        const overlay = document.getElementById('overlay');
        if (overlay) overlay.classList.add('active');
    }

}


/* ============================================================
    SOM DE NOTIFICAÇÃO QUANDO STATUS MUDA
============================================================ */

function tocarSomNotificacao() {

    const audio = new Audio("https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg");
    audio.play();

}

/* ============================================================
   9. AUTO-PREENCHIMENTO DE CEP (ViaCEP)
============================================================ */

document.addEventListener("DOMContentLoaded", () => {
    const inputCEP = document.getElementById("cep");
    
    if (inputCEP) {
        inputCEP.addEventListener("blur", buscarCEP);
        // Ou se quiser em tempo real:
        // inputCEP.addEventListener("input", buscarCEP);
    }
});

async function buscarCEP(event) {
    const cep = event.target.value.replace(/\D/g, ''); // Remove caracteres não-numéricos
    
    console.log("🔍 Buscando CEP:", cep);
    
    // Validar se tem 8 dígitos
    if (cep.length !== 8) {
        console.warn("❌ CEP inválido. Deve ter 8 dígitos.");
        return;
    }

    try {
        // Chamar API ViaCEP
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await response.json();
        
        console.log("📍 Resposta da API:", dados);
        
        // Verificar se CEP foi encontrado
        if (dados.erro) {
            alert("❌ CEP não encontrado!");
            limparCamposCEP();
            return;
        }
        
        // Preencher os campos automaticamente
        const inputRua = document.getElementById("rua");
        const inputBairro = document.getElementById("bairro");
        
        if (inputRua) {
            inputRua.value = dados.logradouro || "";
            console.log("✅ Rua preenchida:", dados.logradouro);
        }
        
        if (inputBairro) {
            inputBairro.value = dados.bairro || "";
            console.log("✅ Bairro preenchido:", dados.bairro);
        }
        
        // Opcional: preencher cidade e estado
        console.log("🏙️ Cidade:", dados.localidade);
        console.log("🗺️ Estado:", dados.uf);
        
        alert(`✅ CEP encontrado!\nCidade: ${dados.localidade} - ${dados.uf}`);
        
    } catch (erro) {
        console.error("❌ Erro ao buscar CEP:", erro);
        alert("❌ Erro ao conectar com o servidor de CEP.");
    }
}

function limparCamposCEP() {
    document.getElementById("rua").value = "";
    document.getElementById("bairro").value = "";
}