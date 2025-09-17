<?php

// app/Http/Controllers/Api/UsuarioController.php
namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Usuario;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class UsuarioController extends Controller
{
    public function store(Request $request)
    {
        // 1. Validação dos dados recebidos
        $validator = Validator::make($request->all(), [
            'nome' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:usuarios',
            'senha' => 'required|string|min:8',
            'data_nascimento' => 'nullable|date_format:d/m/Y',
            // Adicione outras regras se necessário
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422); // 422 Unprocessable Entity
        }

        // 2. Criação do usuário
        try {
            $usuario = Usuario::create([
                'nome' => $request->nome,
                'email' => $request->email,
                'password' => Hash::make($request->senha), // Criptografando a senha!
                'data_nascimento' => \DateTime::createFromFormat('d/m/Y', $request->data_nascimento)->format('Y-m-d'),
                'cep' => $request->cep,
                'logradouro' => $request->logradouro,
                'numero' => $request->numero,
                'bairro' => $request->bairro,
                'cidade' => $request->cidade,
                'uf' => $request->uf,
            ]);

            // 3. Retornar uma resposta de sucesso
            return response()->json([
                'message' => 'Usuário cadastrado com sucesso!',
                'usuario' => $usuario
            ], 201); // 201 Created

        } catch (\Exception $e) {
            // Em caso de erro
            return response()->json([
                'message' => 'Erro ao cadastrar o usuário.',
                'error' => $e->getMessage()
            ], 500); // 500 Internal Server Error
        }
    }
}