<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UsuarioController;

// ... sua rota de cadastro existente ...
Route::post('/cadastro', [UsuarioController::class, 'store']);

// NOVA ROTA PARA LOGIN
Route::post('/login', [UsuarioController::class, 'login']);

Route::post('/usuarios/{id}', [UsuarioController::class, 'update']);

Route::delete('/usuarios/{id}', [UsuarioController::class, 'destroy']);


Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();


});
