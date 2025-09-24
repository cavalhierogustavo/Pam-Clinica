import React, { useState } from 'react';
import axios from 'axios';

const LoaderIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-spin">
    <path d="M12 2.99982V5.99982" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 18V21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5.63604 5.63603L7.75736 7.75735" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16.2426 16.2426L18.364 18.364" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 12H6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M18 12H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5.63604 18.364L7.75736 16.2426" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16.2426 7.75735L18.364 5.63603" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);


export default function Login() {
  // A prop 'navigation' não existe na web, então a removemos
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // A lógica de negócio permanece a mesma
  const handleLogin = async () => {
    if (!email || !senha) {
      alert('Erro: Por favor, preencha o e-mail e a senha.'); // Usamos alert no lugar de Alert.alert
      return;
    }

    setIsSubmitting(true);
    const apiUrl = 'http://127.0.0.1:8000/api/login';

    try {
      const response = await axios.post(apiUrl, {
        email: email,
        senha: senha,
      });

      alert('Sucesso! Login realizado com sucesso!');
      
      // Na web, não podemos navegar para uma tela nativa.
      // Apenas informamos que a navegação aconteceria.
      console.log("Navegação para 'aguinha' ocorreria aqui.");
      // window.location.href = '/aguinha'; // Se fosse um site real

    } catch (error) {
      console.error('--- ERRO NO LOGIN ---');
      if (error.response) {
        console.error('Dados do erro:', error.response.data);
        alert(`Erro no Login: ${error.response.data.message || 'Credenciais inválidas.'}`);
      } else if (error.request) {
        console.error('Erro de rede:', error.request);
        alert('Erro de Conexão: Não foi possível se comunicar com o servidor.');
      } else {
        console.error('Erro desconhecido:', error.message);
        alert('Erro: Ocorreu um erro inesperado.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // O JSX foi convertido de componentes React Native para HTML padrão
  return (
    <>
      <style>{`
        .container {
          display: flex;
          flex: 1;
          background-color: #F0F4F8;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          font-family: sans-serif;
          padding: 20px;
        }
        .card {
          background-color: #FFFFFF;
          border-radius: 20px;
          padding: 25px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 400px;
        }
        .title {
          font-size: 28px;
          font-weight: bold;
          color: #1A2E44;
          text-align: center;
          margin-bottom: 10px;
        }
        .subtitle {
          font-size: 16px;
          color: #5A6A7D;
          text-align: center;
          margin-bottom: 30px;
        }
        .label {
          font-size: 14px;
          color: #1A2E44;
          margin-bottom: 8px;
          margin-top: 15px;
          font-weight: 500;
          display: block;
        }
        .input {
          background-color: #F7F8FA;
          border-radius: 10px;
          padding: 0 15px;
          height: 48px;
          font-size: 16px;
          border: 1px solid #E0E7EE;
          color: #1A2E44;
          width: 100%;
          box-sizing: border-box; /* Para o padding não aumentar o tamanho */
        }
        .button {
          background-color: #2A72E6;
          padding: 15px;
          border-radius: 10px;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-top: 30px;
          color: #FFFFFF;
          font-size: 18px;
          font-weight: bold;
          border: none;
          cursor: pointer;
          width: 100%;
        }
        .button:disabled {
          background-color: #A9C4F5;
          cursor: not-allowed;
        }
        .registerLinkContainer {
          margin-top: 25px;
          text-align: center;
        }
        .registerLinkText {
          font-size: 14px;
          color: #5A6A7D;
          cursor: pointer;
        }
        .registerLinkTextBold {
          font-weight: bold;
          color: #2A72E6;
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
      <div className="container">
        <div className="card">
          <p className="title">Bem-vindo de volta!</p>
          <p className="subtitle">Faça login para continuar.</p>

          <label className="label">E-mail</label>
          <input
            className="input"
            placeholder="exemplo@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />

          <label className="label">Senha</label>
          <input
            className="input"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            type="password"
          />

          <button
            className="button"
            onClick={handleLogin}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <LoaderIcon />
            ) : (
              'Entrar'
            )}
          </button>
          
          <div className="registerLinkContainer">
            <p className="registerLinkText">
              Não tem uma conta? <span className="registerLinkTextBold">Cadastre-se</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
