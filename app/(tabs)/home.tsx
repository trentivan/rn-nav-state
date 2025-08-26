import { View, Text } from "@/components/Themed";
import { useCounterStore } from "@/lib/store";
import { useRouter } from "expo-router";
import { Button } from "react-native";


// export default function Home () {
//     const { count, inc, reset } = useCounterStore();

//     return (
//         <View>
//             <Text>Count: {count}</Text>
//             <Button title="Increment" onPress={inc} />
//             <Button title="Reset" onPress={reset} />
//         </View>
//     )
// }

const items = [
  { id: "1", name: "Elemento Uno" },
  { id: "2", name: "Elemento Dos" },
];

export default function Home() {
    const { count, inc, reset } = useCounterStore();
    const router = useRouter();

    return (
        <View>
      <Text>Count: {count}</Text>
      <Button title="Increment" onPress={inc} />
      <Button title="Reset" onPress={reset} />
      <Text style={{ marginTop: 20, fontWeight: "bold" }}>Lista de elementos:</Text>
      {items.map((item) => (
        <Button
          key={item.id}
          title={`Ver detalles de ${item.name}`}
          onPress={() => router.push(`/details/${item.id}`)}
        />
      ))}
    </View>
    )
}