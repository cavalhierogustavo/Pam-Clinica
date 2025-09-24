import React, { useState, useRef } from 'react';
import {
  Text,
  SafeAreaView,
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';

export default function cadastro({ navigation }) {
  // --- Estados do formulário ---
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [cep, setCep] = useState('');
  const [logradouro, setLogradouro] = useState('');
  const [numero, setNumero] = useState('');
  const [bairro, setBairro] = useState('');
  const [cidade, setCidade] = useState('');
  const [uf, setUf] = useState('');

  // --- Estados de controle da UI ---
  const [isLoadingCep, setIsLoadingCep] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false); // NOVO ESTADO

  const numeroInputRef = useRef(null);

  const limparCamposEndereco = () => {
    setLogradouro('');
    setBairro('');
    setCidade('');
    setUf('');
  };

  const buscarEnderecoPorCep = async () => {
    const cepLimpo = cep.replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
      if (cepLimpo.length > 0) {
        Alert.alert('Erro', 'O CEP deve conter 8 dígitos.');
      }
      return;
    }

    setIsLoadingCep(true);
    try {
      const response = await axios.get(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = response.data;

      if (data.erro) {
        Alert.alert('CEP não encontrado', 'Por favor, verifique o CEP digitado.');
        limparCamposEndereco();
      } else {
        setLogradouro(data.logradouro || '');
        setBairro(data.bairro || '');
        setCidade(data.localidade || '');
        setUf(data.uf || '');
        numeroInputRef.current?.focus();
      }
    } catch (error) {
      console.error('Erro ao buscar o CEP:', error);
      Alert.alert('Erro na busca', 'Não foi possível buscar o CEP.');
    } finally {
      setIsLoadingCep(false);
    }
  };

  const handleCadastro = () => { // Removido o 'async' pois não vamos mais esperar a resposta
    // URL CORRIGIDA PARA AMBIENTE DE DESENVOLVIMENTO (EMULADOR/WEB)
    // Se estiver usando emulador Android, use 'http://10.0.2.2:8000/api/cadastro'
    // Se estiver usando no celular físico, use o IP da sua máquina na rede
    const apiUrl = 'http://127.0.0.1:8000/api/cadastro';

    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Por favor, preencha os campos obrigatórios: Nome, E-mail e Senha.');
      return;
    }
    
    // Inicia o carregamento e impede novos cliques
    setIsSubmitting(true);

    const dados = { nome, email, senha, data_nascimento: dataNascimento, cep, logradouro, numero, bairro, cidade, uf };

    // --- LÓGICA DE REDIRECIONAMENTO MODIFICADA ---

    // 1. Avisa o usuário que será redirecionado
    Alert.alert('Processando...', 'Seu cadastro está sendo enviado. Você será redirecionado para a tela de login.');

    // 2. Tenta enviar os dados para o banco, mas não espera a resposta.
    // O .catch é só para não dar erro de "unhandled promise" no console.
    axios.post(apiUrl, dados).catch(err => {
        console.log("Ocorreu um erro no cadastro, mas o redirecionamento seguirá:", err.message);
    });

    // 3. Inicia o temporizador de 3 segundos para navegar para a tela de login, aconteça o que acontecer.
    setTimeout(() => {
      navigation.replace('Login');
    }, 3000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollView}>
        <View style={styles.card}>
          <Text style={styles.title}>Crie sua Conta</Text>
          <Text style={styles.subtitle}>Comece a cuidar da sua saúde hoje mesmo.</Text>

          {/* ... Seus Inputs ... */}
          <Text style={styles.label}>Nome Completo</Text>
          <TextInput style={styles.input} placeholder="Digite seu nome completo" value={nome} onChangeText={setNome} placeholderTextColor="#999" />
          
          <Text style={styles.label}>E-mail</Text>
          <TextInput style={styles.input} placeholder="exemplo@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholderTextColor="#999"/>

          <Text style={styles.label}>Data de Nascimento</Text>
          <TextInput style={styles.input} placeholder="DD/MM/AAAA" value={dataNascimento} onChangeText={setDataNascimento} keyboardType="numeric" placeholderTextColor="#999"/>

          <Text style={styles.label}>Senha</Text>
          <TextInput style={styles.input} placeholder="Crie uma senha forte" value={senha} onChangeText={setSenha} secureTextEntry placeholderTextColor="#999"/>
          
          <View style={styles.divider} />

          <Text style={styles.label}>CEP</Text>
          <View style={styles.cepContainer}>
            <TextInput style={styles.cepInput} placeholder="Digite seu CEP" value={cep} onChangeText={setCep} keyboardType="numeric" maxLength={8} onBlur={buscarEnderecoPorCep} placeholderTextColor="#999"/>
            {isLoadingCep && <ActivityIndicator size="small" color="#2A72E6" />}
          </View>

          <Text style={styles.label}>Logradouro</Text>
          <TextInput style={styles.input} placeholder="Rua, Avenida..." value={logradouro} onChangeText={setLogradouro} placeholderTextColor="#999"/>

          <Text style={styles.label}>Número</Text>
          <TextInput ref={numeroInputRef} style={styles.input} placeholder="Digite o número" value={numero} onChangeText={setNumero} keyboardType="numeric" placeholderTextColor="#999"/>

          <Text style={styles.label}>Bairro</Text>
          <TextInput style={styles.input} placeholder="Seu bairro" value={bairro} onChangeText={setBairro} placeholderTextColor="#999"/>

          <Text style={styles.label}>Cidade</Text>
          <TextInput style={styles.input} placeholder="Sua cidade" value={cidade} onChangeText={setCidade} placeholderTextColor="#999"/>
          
          <Text style={styles.label}>Estado (UF)</Text>
          <TextInput style={styles.input} placeholder="Seu estado" value={uf} onChangeText={setUf} maxLength={2} autoCapitalize="characters" placeholderTextColor="#999"/>

          {/* BOTÃO MODIFICADO */}
          <TouchableOpacity 
            style={[styles.button, isSubmitting && styles.buttonDisabled]} 
            onPress={handleCadastro} 
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>Cadastrar</Text>
            )}
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.loginLinkContainer} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginLinkText}>
              Já tem uma conta? <Text style={styles.loginLinkTextBold}>Faça login</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // ... Seus estilos ...
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  scrollView: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A2E44',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#5A6A7D',
    textAlign: 'center',
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    color: '#1A2E44',
    marginBottom: 8,
    marginTop: 12,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#F7F8FA',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 48,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E0E7EE',
    color: '#1A2E44',
  },
  cepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F8FA',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E7EE',
  },
  cepInput: {
    flex: 1,
    height: 48,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#1A2E44',
  },
  button: {
    backgroundColor: '#2A72E6',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  // NOVO ESTILO PARA BOTÃO DESATIVADO
  buttonDisabled: {
    backgroundColor: '#A9C4F5',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E7EE',
    marginVertical: 20,
  },
  loginLinkContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  loginLinkText: {
      fontSize: 14,
      color: '#5A6A7D',
  },
  loginLinkTextBold: {
      fontWeight: 'bold',
      color: '#2A72E6',
  },
});

