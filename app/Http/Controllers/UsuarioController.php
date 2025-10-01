<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Usuario;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class UsuarioController extends Controller
{


public function destroy($id)
{
    // 1. Encontra o usuário pelo ID
    $usuario = Usuario::find($id);

    // 2. Se o usuário não for encontrado, retorna um erro
    if (!$usuario) {
        return response()->json(['message' => 'Usuário não encontrado.'], 404);
    }

    try {
        // Opcional: Deletar a foto de perfil do armazenamento para liberar espaço
        // if ($usuario->foto && Storage::exists('public/' . $usuario->foto)) {
        //     Storage::delete('public/' . $usuario->foto);
        // }

        // 3. Deleta o usuário do banco de dados
        $usuario->delete();

        // 4. Retorna uma resposta de sucesso
        return response()->json(['message' => 'Conta deletada com sucesso.'], 200);

    } catch (\Exception $e) {
        return response()->json([
            'message' => 'Erro ao deletar a conta.',
            'error' => $e->getMessage()
        ], 500);
    }
}

    public function update(Request $request, $id)
{

    $usuario = Usuario::find($id);


    if (!$usuario) {
        return response()->json(['message' => 'Usuário não encontrado.'], 404);
    }


    $validator = Validator::make($request->all(), [

        'email' => 'string|email|max:255|unique:usuarios,email,' . $id,
        'nome' => 'string|max:255',
        
        'senha' => 'nullable|string|min:8',
        'data_nascimento' => 'nullable|date_format:d/m/Y',
        'cep' => 'nullable|string',
        'logradouro' => 'nullable|string',
        'numero' => 'nullable|string',
        'bairro' => 'nullable|string',
        'cidade' => 'nullable|string',
        'uf' => 'nullable|string',
        'foto' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
    ]);

    if ($validator->fails()) {
        return response()->json($validator->errors(), 422);
    }

    try {

        $dadosParaAtualizar = $request->except(['senha', 'foto']);

        
        if ($request->filled('data_nascimento')) {
            $dadosParaAtualizar['data_nascimento'] = \DateTime::createFromFormat('d/m/Y', $request->data_nascimento)->format('Y-m-d');
        }

        
        if ($request->filled('senha')) {
            $dadosParaAtualizar['password'] = Hash::make($request->senha);
        }


        if ($request->hasFile('foto')) {


            $path = $request->file('foto')->store('public/fotos');
            $dadosParaAtualizar['foto'] = str_replace('public/', '', $path);
        }

        
        $usuario->update($dadosParaAtualizar);

        return response()->json([
            'message' => 'Usuário atualizado com sucesso!',
            'usuario' => $usuario 
        ]);

    } catch (\Exception $e) {
        return response()->json([
            'message' => 'Erro ao atualizar o usuário.',
            'error' => $e->getMessage()
        ], 500);
    }
}
   public function store(Request $request)
{

    $validator = Validator::make($request->all(), [
        'nome' => 'required|string|max:255',
        'email' => 'required|string|email|max:255|unique:usuarios',
        'senha' => 'required|string|min:8',
        'data_nascimento' => 'nullable|date_format:d/m/Y',
        'cep' => 'nullable|string',
        'logradouro' => 'nullable|string',
        'numero' => 'nullable|string',
        'bairro' => 'nullable|string',
        'cidade' => 'nullable|string',
        'uf' => 'nullable|string',

        'foto' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048', 
    ]);

    if ($validator->fails()) {
        return response()->json($validator->errors(), 422);
    }

    try {

        $dadosUsuario = $request->only([
            'nome', 'email', 'cep', 'logradouro', 'numero', 'bairro', 'cidade', 'uf'
        ]);


        $dadosUsuario['password'] = Hash::make($request->senha);


        if ($request->has('data_nascimento') && $request->data_nascimento) {
            $dadosUsuario['data_nascimento'] = \DateTime::createFromFormat('d/m/Y', $request->data_nascimento)->format('Y-m-d');
        }


        if ($request->hasFile('foto')) {

            $path = $request->file('foto')->store('public/fotos');
            

            $dadosUsuario['foto'] = str_replace('public/', '', $path);
        }


        $usuario = Usuario::create($dadosUsuario);

        return response()->json([
            'message' => 'Usuário cadastrado com sucesso!',
            'usuario' => $usuario
        ], 201);

    } catch (\Exception $e) {
        return response()->json([
            'message' => 'Erro ao cadastrar o usuário.',
            'error' => $e->getMessage()
        ], 500); 
    }
}


    public function login(Request $request)
    {
        
        $validator = Validator::make($request->all(), [
            'email' => 'required|string|email',
            'senha' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        
        $usuario = Usuario::where('email', $request->email)->first();

        
        if (!$usuario || !Hash::check($request->senha, $usuario->password)) {
            return response()->json([
                'message' => 'Credenciais inválidas.'
            ], 401);
        }

        return response()->json([
            'message' => 'Login realizado com sucesso!',

            'usuario' => $usuario
        ]);
    }
}
