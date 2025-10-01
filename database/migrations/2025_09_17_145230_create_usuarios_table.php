<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{

    public function up(): void
{
    Schema::create('usuarios', function (Blueprint $table) {
        $table->id();
        $table->string('nome');
        $table->string('email')->unique();
        $table->string('password');
        $table->date('data_nascimento')->nullable();
        $table->string('cep', 9)->nullable();
        $table->string('logradouro')->nullable();
        $table->string('numero')->nullable();
        $table->string('bairro')->nullable();
        $table->string('cidade')->nullable();
        $table->string('uf', 2)->nullable();
        $table->string('foto')->nullable();
        $table->timestamps(); 
    });
}


    public function down(): void
    {
        Schema::dropIfExists('usuarios');
    }
};
