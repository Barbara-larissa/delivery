// ===============================
// FUNÇÃO FINALIZAR PEDIDO
// ===============================

async function finalizarPedido() {
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const nome = prompt("Digite seu nome:");
    if (!nome) return;

    const telefone = prompt("Digite seu telefone:");
    if (!telefone) return;

    const cep = prompt("Digite seu CEP:");
    if (!cep) return;

    let enderecoCompleto = "";

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        if (data.erro) {
            enderecoCompleto = "CEP não encontrado";
        } else {
            enderecoCompleto = `${data.logradouro}, ${data.bairro}, ${data.localidade} - ${data.uf}`;
        }
    } catch (error) {
        enderecoCompleto = "Erro ao buscar CEP";
    }

    // 🚀 Perguntar a forma de pagamento
    let formaPagamento = prompt("Escolha a forma de pagamento: PIX, Dinheiro, Débito ou Crédito").toLowerCase();
    let cartaoInfo = {};

    if (formaPagamento === "credito" || formaPagamento === "debito") {
        // Perguntar os dados do cartão
        cartaoInfo.numero = prompt("Digite o número do cartão:");
        cartaoInfo.nomeTitular = prompt("Nome no cartão:");
        cartaoInfo.validade = prompt("Validade (MM/AA):");
        cartaoInfo.cvv = prompt("CVV:");
    }

    let total = 0;
    carrinho.forEach(item => {
        total += item.preco * item.qtd;
    });

    const pedido = {
        nome: nome,
        telefone: telefone,
        endereco: enderecoCompleto,
        itens: carrinho,
        total: total,
        status: "Recebido",
        pagamento: formaPagamento,
        cartao: cartaoInfo, // será vazio se não for cartão
        data: new Date().toLocaleString()
    };

    try {
        await db.ref("pedidos").push(pedido);

        let mensagem = "Pedido enviado com sucesso!\n\nTotal: R$ " + total.toFixed(2);

        if (formaPagamento === "pix") {
            mensagem += "\n\nChave PIX:\nSUA_CHAVE_PIX_AQUI";
        } else if (formaPagamento === "dinheiro") {
            mensagem += "\n\nPagamento em dinheiro, troco pode ser necessário.";
        } else {
            mensagem += "\n\nPagamento via cartão registrado.";
        }

        alert(mensagem);

        localStorage.removeItem("carrinho");
        window.location.reload();

    } catch (error) {
        console.error("Erro ao salvar pedido:", error);
        alert("Erro ao enviar pedido.");
    }
}
