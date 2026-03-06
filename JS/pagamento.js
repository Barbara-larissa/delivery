// ===============================================
// MERCADO PAGO
// ===============================================

// 🔐 Coloque sua PUBLIC KEY aqui
const mp = new MercadoPago("TEST-71b8378b-87e0-45a0-89b1-7ea61153d37e", {
    locale: "pt-BR"
});

async function abrirMercadoPago(carrinho) {

    try {

        console.log("💳 Criando pagamento Mercado Pago...");

        const response = await fetch("./mercadopago.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                itens: carrinho
            })
        });

        const dados = await response.json();

        console.log("Resposta do PHP:", dados);

        if (dados.id) {

            mp.checkout({
                preference: {
                    id: dados.id
                },
                autoOpen: true
            });

        } else {
            alert("Erro ao criar pagamento.");
            console.error(dados);
        }

    } catch (erro) {
        console.error("Erro Mercado Pago:", erro);
        alert("Erro ao processar pagamento.");
    }
}