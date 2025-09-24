import React, { useState, useRef } from 'react';
import axios from 'axios';

// ============================================================================
// Componente: Buscador de Calorias
// ============================================================================
function CalorieFinder() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const FATSECRET_CLIENT_ID = 'SEU_CLIENT_ID_AQUI';
  const FATSECRET_CLIENT_SECRET = 'SEU_CLIENT_SECRET_AQUI';

  const accessToken = useRef(null);
  const tokenExpiry = useRef(0);

  const getFatSecretToken = async () => {
    if (accessToken.current && Date.now() < tokenExpiry.current) {
      return accessToken.current;
    }
    const credentials = `${FATSECRET_CLIENT_ID}:${FATSECRET_CLIENT_SECRET}`;
    const encodedCredentials = btoa(credentials);
    try {
      const response = await fetch('https://oauth.fatsecret.com/connect/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Authorization': `Basic ${encodedCredentials}` },
        body: 'grant_type=client_credentials&scope=basic',
      });
      if (!response.ok) throw new Error('Falha ao obter o token de autenticação.');
      const data = await response.json();
      accessToken.current = data.access_token;
      tokenExpiry.current = Date.now() + (data.expires_in - 60) * 1000;
      return accessToken.current;
    } catch (authError) {
      console.error("Erro de autenticação:", authError);
      setError('Erro de autenticação com a API. Verifique suas credenciais.');
      return null;
    }
  };

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (!query) {
      setError('Por favor, digite um alimento para buscar.');
      return;
    }
    if (FATSECRET_CLIENT_ID === 'SEU_CLIENT_ID_AQUI' || FATSECRET_CLIENT_SECRET === 'SEU_CLIENT_SECRET_AQUI') {
      setError('Credenciais da API não configuradas. Edite o código para adicionar seu Client ID e Secret.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResults([]);
    try {
      const token = await getFatSecretToken();
      if (!token) throw new Error("Token de acesso inválido.");
      const searchParams = new URLSearchParams({ method: 'foods.search', search_expression: query, format: 'json' });
      const proxyUrl = 'https://cors-anywhere.herokuapp.com/';
      const apiUrl = 'https://platform.fatsecret.com/rest/server.api';
      const response = await fetch(proxyUrl + apiUrl, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/x-www-form-urlencoded' },
        body: searchParams
      });
      if (!response.ok) throw new Error(`Erro na API: ${response.statusText}`);
      const data = await response.json();
      setResults(data.foods.food || []);
    } catch (searchError) {
      console.error("Erro ao buscar dados:", searchError);
      setError(`Não foi possível buscar os dados. ${searchError.message}`);
    } finally {
      setIsLoading(false);
    }
  };
  
  const parseDescription = (description) => {
    const nutrients = { calories: 'N/A', fat: 'N/A', carbs: 'N/A', protein: 'N/A', serving: 'N/A' };
    const servingMatch = description.match(/Per (.*?)\s-/);
    if (servingMatch) nutrients.serving = servingMatch[1];
    const caloriesMatch = description.match(/Calories: ([\d.]+)kcal/);
    if (caloriesMatch) nutrients.calories = parseFloat(caloriesMatch[1]).toFixed(1);
    const fatMatch = description.match(/Fat: ([\d.]+)g/);
    if (fatMatch) nutrients.fat = parseFloat(fatMatch[1]).toFixed(1);
    const carbsMatch = description.match(/Carbs: ([\d.]+)g/);
    if (carbsMatch) nutrients.carbs = parseFloat(carbsMatch[1]).toFixed(1);
    const proteinMatch = description.match(/Protein: ([\d.]+)g/);
    if (proteinMatch) nutrients.protein = parseFloat(proteinMatch[1]).toFixed(1);
    return nutrients;
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center font-sans p-4">
      {/* ... JSX do CalorieFinder ... */}
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-1">Calculadora de Nutrientes</h1>
        <p className="text-sm text-gray-500 text-center mb-6">Powered by FatSecret API</p>

        <form onSubmit={handleSearch} className="mb-5">
          <input
            type="text"
            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Digite um alimento (ex: 'maçã')"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            className={`w-full text-white p-3 rounded-lg font-semibold flex items-center justify-center transition-colors ${isLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <span>Buscar</span>
            )}
          </button>
        </form>

        <div className="mt-4 space-y-4">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">
              <strong className="font-bold">Ocorreu um Erro: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {results.length > 0 && results.map((item, index) => {
            const nutrients = parseDescription(item.food_description);
            return (
              <div key={item.food_id + index} className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">{item.food_name}</h2>
                <p className="text-sm text-gray-500 mb-3">Valores por: <span className="font-medium">{nutrients.serving}</span></p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-white p-3 rounded-md shadow-sm text-center"><span className="text-xs text-gray-500">Calorias</span><p className="text-lg font-bold text-blue-600">{nutrients.calories} kcal</p></div>
                  <div className="bg-white p-3 rounded-md shadow-sm text-center"><span className="text-xs text-gray-500">Proteínas</span><p className="text-lg font-bold text-green-600">{nutrients.protein} g</p></div>
                  <div className="bg-white p-3 rounded-md shadow-sm text-center"><span className="text-xs text-gray-500">Gorduras</span><p className="text-lg font-bold text-orange-600">{nutrients.fat} g</p></div>
                  <div className="bg-white p-3 rounded-md shadow-sm text-center"><span className="text-xs text-gray-500">Carbs</span><p className="text-lg font-bold text-purple-600">{nutrients.carbs} g</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// Componente: Login
// ============================================================================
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

function Login({ onLoginSuccess }) { // Recebe a função onLoginSuccess como prop
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault(); // Previne o recarregamento do formulário
    if (!email || !senha) {
      alert('Erro: Por favor, preencha o e-mail e a senha.');
      return;
    }
    setIsSubmitting(true);
    const apiUrl = 'http://127.0.0.1:8000/api/login';

    try {
      const response = await axios.post(apiUrl, { email, senha });
      alert('Sucesso! Login realizado com sucesso!');
      onLoginSuccess(); // Chama a função do componente pai para mudar a tela
    } catch (error) {
      console.error('--- ERRO NO LOGIN ---', error);
      if (error.response) {
        alert(`Erro no Login: ${error.response.data.message || 'Credenciais inválidas.'}`);
      } else if (error.request) {
        alert('Erro de Conexão: Não foi possível se comunicar com o servidor.');
      } else {
        alert('Erro: Ocorreu um erro inesperado.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100 justify-center items-center p-4 font-sans">
        {/* ... JSX do Login ... */}
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">Bem-vindo!</h1>
        <p className="text-gray-500 text-center mb-8">Faça login para continuar.</p>
        
        <form onSubmit={handleLogin}>
          <label className="block text-sm font-medium text-gray-700 mb-2">E-mail</label>
          <input
            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="exemplo@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />
          <label className="block text-sm font-medium text-gray-700 mb-2">Senha</label>
          <input
            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            type="password"
          />
          <button
            type="submit"
            className={`w-full text-white p-3 mt-4 rounded-lg font-semibold flex items-center justify-center transition-colors ${isSubmitting ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? <LoaderIcon /> : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// Componente Principal: App (Gerenciador de Telas)
// ============================================================================
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Se o usuário estiver logado, mostra o CalorieFinder.
  // Senão, mostra a tela de Login.
  if (isLoggedIn) {
    return <CalorieFinder />;
  }

  return <Login onLoginSuccess={() => setIsLoggedIn(true)} />;
}

