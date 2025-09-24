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
  const [isLoading, setIsLoading] = useState(false); 
  
  const numeroInputRef = useRef(null);

  const limparCamposEndereco = async () => {
    setLogradouro('');
    setBairro('');
    setCidade('');
    setUf('');
  };

  const buscarEnderecoPorCep = async () => {
    const cepLimpo = cep.replace(/\D/g, ''); 

    if (cepLimpo.length !== 8) { 
      if(cepLimpo.length > 0) { 
          Alert.alert('Erro', 'O CEP deve conter 8 dígitos.');
      }
      return;
    }

    setIsLoading(true); 
    try {
      const response = await axios.get(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = response.data;

      if (data.erro) {
        Alert.alert('CEP não encontrado', 'Por favor, verifique o CEP digitado.');
        limparCamposEndereco();
      } else {
        setLogradouro(data.logradouro);
        setBairro(data.bairro);
        setCidade(data.localidade);
        setUf(data.uf);
        
        numeroInputRef.current.focus();
      }
    } catch (error) {
      console.error('Erro ao buscar o CEP:', error);
      Alert.alert('Erro na busca', 'Não foi possível buscar o CEP. Verifique sua conexão ou tente novamente.');
    } finally {
      setIsLoading(false); 
    }
  };
  
  const handleCadastro = async () => {

    const apiUrl = 'http://127.0.0.1:8000/api/cadastro';

    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Por favor, preencha os campos obrigatórios: Nome, E-mail e Senha.');
      return;
    }

    const dados = {
      nome,
      email,
      senha,
      data_nascimento: dataNascimento,
      cep,
      logradouro,
      numero,
      bairro,
      cidade,
      uf,
    };

    try {
      const response = await axios.post(apiUrl, dados);
      
      // Condição de sucesso flexível (qualquer status 2xx)
      if (response.status >= 200 && response.status < 300) {
        Alert.alert(
            'Sucesso!', 
            'Cadastro realizado com sucesso!',
            [
              { text: 'OK', onPress: () => navigation.replace('login') }
            ]
        );
      }
    } catch (error) {
        console.error('--- ERRO NO CADASTRO ---');
        if (error.response) {
            console.error('Status do erro:', error.response.status);
            console.error('Dados do erro:', error.response.data);
            if (error.response.status === 422) {
                const validationErrors = error.response.data;
                const firstError = Object.values(validationErrors.errors || validationErrors)[0][0];
                Alert.alert('Erro de Validação', firstError);
            } else {
                Alert.alert('Erro no Servidor', `Ocorreu um erro: ${error.response.data.message || 'Tente novamente.'}`);
            }
        } else if (error.request) {
            console.error('Erro de rede:', error.request);
            Alert.alert('Erro de Conexão', 'Não foi possível se comunicar com o servidor. Verifique sua conexão e o endereço da API.');
        } else {
            console.error('Erro desconhecido:', error.message);
            Alert.alert('Erro', 'Ocorreu um erro inesperado ao tentar realizar o cadastro.');
        }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollView}>
        <View style={styles.card}>
          <Text style={styles.title}>Crie sua Conta</Text>
          <Text style={styles.subtitle}>
            Comece a cuidar da sua saúde hoje mesmo.
          </Text>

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
            {isLoading && <ActivityIndicator size="small" color="#2A72E6" />}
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

          <TouchableOpacity style={styles.button} onPress={handleCadastro}>
            <Text style={styles.buttonText}>Cadastrar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.loginLinkContainer} onPress={() => navigation.navigate('login')}>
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
