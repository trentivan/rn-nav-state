import { useLocalSearchParams } from "expo-router";
import { View, Text, Button, StyleSheet } from "react-native";
import { useCounterStore } from "@/lib/store";

const items = [
    { id: "1", name: "Elemento Uno", description: "Este es el primer elemento." },
    { id: "2", name: "Elemento Dos", description: "Este es el segundo elemento." },
];

export default function Details() {
    const { id } = useLocalSearchParams<{ id?: string }>();
    const { count, inc: increment } = useCounterStore();

    // Busca el elemento por id
    const item = items.find((el) => el.id === id);

    return (
        <View style={s.container}>
            <Text style={s.title}>Detalle</Text>
            <Text>ID recibido por URL: {id}</Text>
            <Text>Valor actual del contador global: {count}</Text>
            <Button title="Sumar +1" onPress={increment} />
        </View>
    );
}

const s = StyleSheet.create({
    container: { flex: 1, gap: 12, padding: 24, justifyContent: "center" },
    title: { fontSize: 20, fontWeight: "600" },
});