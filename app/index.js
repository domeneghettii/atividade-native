import { View, Text, Button, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Home () {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>🏡Bem vindo a página Home</Text>

             <Link href="/produtos" asChild>
                <Button title="Ir para Produtos" />
            </Link>

             <Link href="/contato" asChild>
                <Button title="Ir para Contato" />
            </Link>

             <Link href="/sobre" asChild>
                <Button title="Ir para Sobre" />
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
});