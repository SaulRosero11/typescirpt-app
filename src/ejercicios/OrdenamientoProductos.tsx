import { Text, View } from "react-native";

interface Producto {
  nombre: string;
  precio: number;
}

export const OrdenamientoProductos = () => {
  const productos: Producto[] = [
    { nombre: "Audífonos", precio: 45 },
    { nombre: "Laptop", precio: 1200 },
    { nombre: "Mouse", precio: 25 },
    { nombre: "Monitor", precio: 350 },
    { nombre: "Teclado", precio: 60 },
    { nombre: "Cargador", precio: 15 },
  ];

  const ordenarAscendente = (lista: Producto[]): Producto[] =>
    [...lista].sort((a, b) => a.precio - b.precio);

  const ordenarDescendente = (lista: Producto[]): Producto[] =>
    [...lista].sort((a, b) => b.precio - a.precio);

  return (
    <View style={{ marginTop: 20, gap: 10 }}>
      <View style={{ marginLeft: 10, gap: 10 }}>
        <Text style={{ fontWeight: "700" }}>
          Ejercicio 10. Ordenamiento de productos
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#e0e0e0",
          margin: 8,
          borderRadius: 8,
          padding: 10,
          gap: 15,
        }}
      >
        <View>
          <Text style={{ fontWeight: "700" }}>Menor a mayor:</Text>
          {ordenarAscendente(productos).map((p, i) => (
            <Text key={i}>
              • {p.nombre}: ${p.precio}
            </Text>
          ))}
        </View>

        <View>
          <Text style={{ fontWeight: "700" }}>Mayor a menor:</Text>
          {ordenarDescendente(productos).map((p, i) => (
            <Text key={i}>
              • {p.nombre}: ${p.precio}
            </Text>
          ))}
        </View>
      </View>
    </View>
  );
};
