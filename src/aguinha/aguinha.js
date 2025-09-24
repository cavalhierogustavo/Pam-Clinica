import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

// Exemplo de tela Aguinha para seu app funcionar
export default function aguinha({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Tela Principal (Aguinha)</Text>
        <Text style={styles.subtitle}>Login realizado com sucesso!</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F4F8',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1A2E44',
    },
    subtitle: {
        fontSize: 18,
        color: '#5A6A7D',
        marginTop: 10,
    }
});
