<?php

header('Content-Type: application/json');

$access_token = "APP_USR-2111979471780312-022121-9f851d0d6579e097a3121ab8cb50c3c2-3206262809";

// Recebe dados do JavaScript
$dadosRecebidos = json_decode(file_get_contents("php://input"), true);

$valor = (float)$dadosRecebidos["valor"];

$dados = [

    "items" => [
        [
            "title" => "Pedido Burguer do Bom",
            "quantity" => 1,
            "unit_price" => $valor
        ]
    ],

    "back_urls" => [
        "success" => "http://localhost/landin-page/sucesso.html",
        "failure" => "http://localhost/landin-page/erro.html",
        "pending" => "http://localhost/landin-page/pendente.html"
    ],

    "auto_return" => "approved"

];

$ch = curl_init();

curl_setopt($ch, CURLOPT_URL, "https://api.mercadopago.com/checkout/preferences");

curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

curl_setopt($ch, CURLOPT_POST, true);

curl_setopt($ch, CURLOPT_HTTPHEADER, [

    "Authorization: Bearer $access_token",

    "Content-Type: application/json"

]);

curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($dados));

$resposta = curl_exec($ch);

curl_close($ch);

echo $resposta;