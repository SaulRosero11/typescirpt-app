import { Text, View } from "react-native";

export const BusquedaProducto = () => {
  const catalogo: string[] = [
    "Audífonos",
    "Cargador",
    "Funda",
    "Teclado",
    "Mouse",
    "Monitor",
  ];

  const buscarProducto = (lista: string[], nombre: string) => {
    return lista.includes(nombre)
      ? `El producto "${nombre}" sí existe.`
      : `El producto "${nombre}" no existe.`;
  };

  return (
    <View style={{ marginTop: 20, gap: 10 }}>
      <View style={{ marginLeft: 10, gap: 10 }}>
        <Text style={{ fontWeight: 700 }}>
          Ejercicio 6. Búsqueda de producto en un arreglo
        </Text>
        <Text>
          Crear una función que reciba un arreglo de nombres de productos y un
          nombre a buscar. La función debe retornar un mensaje indicando si el
          producto existe o no en el catálogo. const catalogo = ["Audífonos",
          "Cargador", "Funda", "Teclado", "Mouse", "Monitor"]; Pruebe la función
          con un producto que exista y uno que no exista en el arreglo.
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
        <Text>{buscarProducto(catalogo, "Teclado")}</Text>
        <Text>{buscarProducto(catalogo, "Cámara")}</Text>
      </View>
    </View>
  );
};
