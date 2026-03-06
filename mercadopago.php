<?php
header('Content-Type: application/json');

// 🔐 SEU ACCESS TOKEN (NÃO é a Public Key)
$access_token = "TEST-7563028469544745-030514-28f1d7e2a485a7b65f827a0a3ee485e4-3206262809";

// Recebe dados do JavaScript
$json = file_get_contents('php://input');
$dados = json_decode($json, true);

// 🔎 Debug (pode remover depois)
if (!$dados) {
    echo json_encode(['error' => 'Nenhum dado recebido']);
    exit;
}

// ✅ Validação do carrinho
if (!isset($dados['itens']) || !is_array($dados['itens']) || count($dados['itens']) === 0) {
    echo json_encode(['error' => 'Carrinho vazio ou dados inválidos']);
    exit;
}

// 🔹 Monta os itens para o Mercado Pago
$items_api = [];

foreach ($dados['itens'] as $item) {

    if (!isset($item['nome'], $item['qtd'], $item['preco'])) {
        continue;
    }

    $items_api[] = [
        "title" => (string)$item['nome'],
        "quantity" => (int)$item['qtd'],
        "unit_price" => (float)$item['preco'],
        "currency_id" => "BRL"
    ];
}

// Se nenhum item válido foi montado
if (count($items_api) === 0) {
    echo json_encode(['error' => 'Nenhum item válido encontrado']);
    exit;
}

// 🔹 Corpo da requisição
$body = [
    "items" => $items_api,
    "back_urls" => [
        "success" => "http://localhost/sucesso.html",
        "failure" => "http://localhost/falha.html",
        "pending" => "http://localhost/pendente.html"
    ]
];

// 🔹 cURL
$ch = curl_init("https://api.mercadopago.com/checkout/preferences");

curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Authorization: Bearer $access_token",
    "Content-Type: application/json"
]);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body));

$response = curl_exec($ch);

if ($response === false) {
    echo json_encode(['error' => curl_error($ch)]);
    curl_close($ch);
    exit;
}

$http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$resposta_mp = json_decode($response, true);

// ✅ Se criou corretamente
if ($http_code >= 200 && $http_code < 300 && isset($resposta_mp['id'])) {
    echo json_encode(["id" => $resposta_mp['id']]);
} else {
    echo json_encode([
        "error" => "Erro ao criar preferência",
        "detalhes" => $resposta_mp
    ]);
}