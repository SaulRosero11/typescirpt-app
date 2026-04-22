import { Text, View } from "react-native";

export const TransfomracionPrecios = () => {
  const precios: number[] = [10, 25, 40, 15, 60, 30, 5, 80, 20, 50];
  const tasaCambio = 0.93;

  const convertirPrecios = (listaPrecios: number[], tasa: number) => {
    return listaPrecios.map((precio) => (precio * tasa).toFixed(2));
  };

  return (
    <View style={{ marginTop: 20, gap: 10 }}>
      <View style={{ marginLeft: 10, gap: 10 }}>
        <Text style={{ fontWeight: 700 }}>
          Ejercicio 3. Transformación de precios con map
        </Text>
        <Text>
          Dado el siguiente arreglo de precios en dólares: const precios = [10,
          25, 40, 15, 60, 30, 5, 80, 20, 50]; Usando la función map, desarrolle
          una función que reciba el arreglo y una tasa de cambio, y retorne un
          nuevo arreglo con cada precio convertido a la moneda local. Pruebe la
          función con una tasa de cambio de 0.93 e imprima el arreglo original y
          el arreglo convertido. Recomendación: Emplee la función map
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
        <Text>Arreglo Original: [{precios.join(",")}]</Text>
        <Text>
          Arreglo Final: [{convertirPrecios(precios, tasaCambio).join(",")}]
        </Text>
      </View>
    </View>
  );
};
