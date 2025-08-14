import { View, Text, Button, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Produtos () {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bem vindo a página Produtos</Text>
            <Link href="/" asChild>
                <Button title="Voltar para Home" />
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
});