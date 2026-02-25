// ===============================
// FUNÇÃO FINALIZAR PEDIDO
// ===============================

async function finalizarPedido() {

let carrinho =
JSON.parse(localStorage.getItem("carrinho")) || [];

if (carrinho.length === 0) {
alert("Seu carrinho está vazio!");
return;
}

// pegar dados do formulário
let nome =
document.getElementById("nome-cliente").value;

let telefone =
document.getElementById("telefone").value;

let cep =
document.getElementById("cep").value;

let formaPagamento =
document.getElementById("forma-pagamento").value;

if(!nome || !telefone || !cep){

alert("Preencha os dados");

return;

}


// calcular total
let total = 0;

carrinho.forEach(item => {

total += item.preco * item.qtd;

});


// dados pedido
let pedido = {

nome:nome,
telefone:telefone,
cep:cep,
itens:carrinho,
total:total,
data:new Date()

};


// =========================
// PAGAMENTO DINHEIRO
// =========================

if(formaPagamento == "dinheiro"){

await db.ref("pedidos").push(pedido);

alert("Pedido enviado!");

localStorage.removeItem("carrinho");

location.reload();

return;

}


// =========================
// PAGAMENTO ONLINE
// =========================

if(formaPagamento == "online"){

abrirMercadoPago(total,pedido);

return;

}


alert("Escolha a forma de pagamento");

}