import { Text, View } from "react-native";

interface Dispositivo {
  nombre: string;
  marca: string;
  precio: number;
  disponible: boolean;
}

export const TipadoObjetos = () => {
  const inventario: Dispositivo[] = [
    { nombre: "Laptop", marca: "Dell", precio: 1200, disponible: true },
    { nombre: "Mouse", marca: "Logitech", precio: 25, disponible: false },
    { nombre: "Monitor", marca: "Samsung", precio: 300, disponible: true },
    { nombre: "Teclado", marca: "Razer", precio: 80, disponible: true },
  ];

  const disponibles = inventario.filter((d) => d.disponible);

  return (
    <View style={{ marginTop: 20, gap: 10 }}>
      <View style={{ marginLeft: 10, gap: 10 }}>
        <Text style={{ fontWeight: "700" }}>
          Ejercicio 7. Tipado de objetos con interfaces
        </Text>
        <Text>Lista de dispositivos disponibles en stock:</Text>
      </View>

      <View
        style={{
          backgroundColor: "#e0e0e0",
          margin: 8,
          borderRadius: 8,
          padding: 10,
        }}
      >
        <Text style={{ fontWeight: 700, marginBottom: 10 }}>Resultado: </Text>
        {disponibles.map((item, index) => (
          <Text key={index} style={{ marginBottom: 5 }}>
            • {item.nombre}: ${item.precio.toFixed(2)}
          </Text>
        ))}
      </View>
    </View>
  );
};
