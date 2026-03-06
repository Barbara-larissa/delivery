<?php
header('Content-Type: application/json');

// 1. Recebe a notificação (Webhook) do Mercado Pago
$json = file_get_contents('php://input');
$data = json_decode($json, true);

// 2. Extrai o ID e o Tipo (ajustado para suportar diferentes versões de notificação)
$id = $data['data']['id'] ?? ($data['id'] ?? null);
$type = $data['type'] ?? ($data['topic'] ?? null);

if ($type == 'payment' && !empty($id)) {

    $access_token = 'TEST-2111979471780312-022121-5b4a2c488758c941c98126660b056eaf-3206262809';

    // 3. Consulta o status real na API do Mercado Pago por segurança
    $ch = curl_init("https://api.mercadopago.com/v1/payments/" . $id);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        "Authorization: Bearer $access_token",
        "Content-Type: application/json"
    ]);

    $response = curl_exec($ch);
    $payment_info = json_decode($response, true);
    curl_close($ch);

    $status = $payment_info['status'] ?? '';
    $ref = $payment_info['external_reference'] ?? 'Sem Referência';

    // 4. Se aprovado, registra no log
    if ($status === 'approved') {
        $log_entry = "[" . date('d/m/Y H:i:s') . "] ✅ APROVADO: Pedido $ref | ID MP: $id\n";
        file_put_contents('log_pagamentos.txt', $log_entry, FILE_APPEND);
    }
}

// 5. Retorna sempre 200 para o Mercado Pago não repetir a entrega
http_response_code(200);
echo json_encode(["status" => "ok"]);
?>