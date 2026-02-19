/* ============================================================
   LÓGICA DO PAINEL ADMINISTRATIVO (FIREBASE REALTIME)
============================================================ */

const container = document.getElementById('container-pedidos');

// 1. Escuta o banco de dados em tempo real
db.ref('pedidos').on('value', (snapshot) => {
    container.innerHTML = ""; // Limpa a lista antes de atualizar
    
    snapshot.forEach((item) => {
        const pedido = item.val();
        
        // Exibe apenas pedidos não finalizados (status 1, 2 ou 3)
        if (pedido.status < 4) { 
            renderizarPedidoCard(pedido);
        }
    });

    if (container.innerHTML === "") {
        container.innerHTML = `<p style="text-align:center; width:100%; color:#888;">Nenhum pedido pendente no momento.</p>`;
    }
});

// 2. Cria o HTML de cada card de pedido usando o prefixo 'adm-'
function renderizarPedidoCard(p) {
    const div = document.createElement('div');
    div.className = 'adm-card'; // Classe exclusiva do admin.css

    // Formata quebras de linha da mensagem do WhatsApp para o HTML
    const textoPedido = p.mensagem ? p.mensagem.replace(/\n/g, '<br>') : 'Sem detalhes';

    div.innerHTML = `
        <div class="adm-info-cliente">
            <strong>👤 ${p.cliente || 'Cliente'}</strong>
            <small>⏰ ${p.data || ''}</small>
        </div>
        <div class="adm-detalhes-pedido">
            ${textoPedido}
        </div>
        <div class="adm-botoes-status">
            <button class="adm-btn adm-btn-preparar" onclick="mudarStatusPedido('${p.id}', 2)">🔥 Preparar</button>
            <button class="adm-btn adm-btn-entrega" onclick="mudarStatusPedido('${p.id}', 3)">🛵 Sair para Entrega</button>
            <button class="adm-btn adm-btn-concluir" onclick="mudarStatusPedido('${p.id}', 4)">✅ Finalizar</button>
        </div>
    `;
    container.appendChild(div);
}

// 3. Função Global para atualizar o status (chamada pelos botões)
window.mudarStatusPedido = function(id, novaFase) {
    db.ref('pedidos/' + id).update({
        status: novaFase
    })
    .then(() => {
        console.log(`Status do pedido ${id} alterado para ${novaFase}`);
    })
    .catch((error) => {
        alert("Erro ao atualizar banco: " + error.message);
    });
};