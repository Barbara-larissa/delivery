<?php
header('Content-Type: application/json');

// Ler o que chegou no PHP
$json = file_get_contents('php://input');
$dados = json_decode($json);

if(!$dados) {
    echo json_encode([
        'error' => 'PHP não recebeu dados',
        'raw' => $json
    ]);
    exit;
}

echo json_encode([
    'success' => true,
    'dados_recebidos' => $dados
]);