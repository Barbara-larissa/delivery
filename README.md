# 🍔 Hamburgueria Delivery Online (Fullstack)

Este é um sistema de **Delivery Online** moderno, desenvolvido para oferecer agilidade no pedido e acompanhamento em tempo real. O sistema utiliza um fluxo de acesso simplificado e integração com banco de dados em nuvem (Firebase) para garantir que o cliente nunca perca o status do seu pedido.

---

## 🚀 Fluxo do Sistema

1.  **Acesso Rápido:** O cliente se identifica apenas com **Nome e Telefone**, eliminando a necessidade de senhas complexas.
2.  **Pedido & Carrinho:** O usuário navega pelo cardápio e adiciona itens; o carrinho calcula o **total automaticamente**.
3.  **Checkout Flexível:**
    *   **Pagamento na Entrega:** Opção de pagar em dinheiro ou cartão ao receber.
    *   **Pagamento Online (Em Construção):** Integração com a API do **Mercado Pago** para Cartão de Crédito, Débito e PIX.
4.  **Persistência de Dados:** Ao finalizar, o pedido é salvo instantaneamente no **Firebase**.
5.  **Acompanhamento em Tempo Real:** 
    *   Uma **Modal de Status** abre no dispositivo do cliente assim que o pedido é feito.
    *   **Persistência:** Mesmo que o cliente feche o app ou o navegador, a modal permanece ativa ao retornar até que o pedido seja finalizado.
    *   O cliente recebe atualizações de mudança de status enviadas pelo administrador.

---

## 🛠️ Tecnologias Utilizadas

*   **Front-end:** HTML5, CSS3, JavaScript (ES6+).
*   **Back-end & Realtime:** **Firebase** (Firestore/Realtime Database) para persistência e sincronização em tempo real.
*   **Integrações:** 
    *   API ViaCEP (Busca automática de endereço).
    *   Mercado Pago SDK (Em fase de implementação).
*   **Lógica de Apoio:** PHP para processamento de rotas e funções de servidor.

---

## 🚧 Status do Projeto: Em Desenvolvimento

Este projeto está em fase ativa de melhorias e expansão:
- [x] Login simplificado (Nome/Telefone).
- [x] Carrinho com soma automática.
- [x] Integração com Firebase (Salvamento e persistência).
- [x] Modal de Status persistente para o cliente.
- [ ] **Finalização do Módulo de Pagamento Online (Mercado Pago).**
- [ ] Otimização das notificações de status.

---

## 👤 Desenvolvedora
**Barbara Larissa** - *Desenvolvimento Fullstack*
