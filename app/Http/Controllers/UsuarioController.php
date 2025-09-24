<?php

// app/Http/Controllers/UsuarioController.php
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

$validator = Validator::make($request->all(), [
'nome' => 'required|string|max:255',
'email' => 'required|string|email|max:255|unique:usuarios',
'senha' => 'required|string|min:8',
'data_nascimento' => 'nullable|date_format:d/m/Y',

]);

if ($validator->fails()) {
return response()->json($validator->errors(), 422);
}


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


 return response()->json([
 'message' => 'Usuário cadastrado com sucesso!',
 'usuario' => $usuario
 ], 201); // 201 Created

} catch (\Exception $e) {

return response()->json([
'message' => 'Erro ao cadastrar o usuário.',
'error' => $e->getMessage()
], 500); // 500 Internal Server Error
}
    }

    /**
     * Autentica um usuário.
     */
    public function login(Request $request)
    {
        // 1. Validação dos dados de entrada
        $validator = Validator::make($request->all(), [
            'email' => 'required|string|email',
            'senha' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // 2. Buscar o usuário pelo email
        $usuario = Usuario::where('email', $request->email)->first();

        // 3. Verificar se o usuário existe e se a senha está correta
        if (!$usuario || !Hash::check($request->senha, $usuario->password)) {
            return response()->json([
                'message' => 'Credenciais inválidas.'
            ], 401); // 401 Unauthorized
        }

        // 4. (Opcional) Gerar um token de autenticação (ex: com Laravel Sanctum)
        // $token = $usuario->createToken('auth_token')->plainTextToken;

        // 5. Retornar a resposta de sucesso
        return response()->json([
            'message' => 'Login realizado com sucesso!',
            // 'access_token' => $token, // Descomente se estiver usando tokens
            'usuario' => $usuario
        ]);
    }
}
