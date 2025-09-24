<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UsuarioController;

// ... sua rota de cadastro existente ...
Route::post('/cadastro', [UsuarioController::class, 'store']);

// NOVA ROTA PARA LOGIN
Route::post('/login', [UsuarioController::class, 'login']);

// ... resto do seu arquivo de rotas ...



Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();


});
