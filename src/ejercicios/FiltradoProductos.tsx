import { Text, View } from "react-native";

export const FiltradoProductos = () => {
  const precios: number[] = [5, 120, 35, 200, 18, 75, 9, 140, 55, 300];
  const precioMaximo: number = 100;

  const filtrarPorPrecio = (lista: number[], max: number) => {
    return lista.filter((precio) => precio < max);
  };

  return (
    <View style={{ marginTop: 20, gap: 10 }}>
      <View style={{ marginLeft: 10, gap: 10 }}>
        <Text style={{ fontWeight: 700 }}>
          Ejercicio 5. Filtrado de productos por precio
        </Text>
        <Text>
          Dado el siguiente arreglo de precios: const precios = [5, 120, 35,
          200, 18, 75, 9, 140, 55, 300]; Crear una función que reciba el arreglo
          y un precio máximo, y retorne un nuevo arreglo únicamente con los
          precios que estén por debajo del máximo indicado. Pruebe la función
          con un precio máximo de 100 e imprima cuántos productos quedaron
          dentro del rango y cuáles son sus valores. Recomendación: Usar filter.
        </Text>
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
        <Text>
          Productos encontrados dentro del rango (menores a {precioMaximo}):{" "}
        </Text>
        <Text
          style={{ backgroundColor: "#fff", borderRadius: 10, paddingLeft: 8 }}
        >
          {filtrarPorPrecio(precios, precioMaximo).join(" | ")}{" "}
        </Text>
        <Text>
          Total Productos: {filtrarPorPrecio(precios, precioMaximo).length}
        </Text>
      </View>
    </View>
  );
};
