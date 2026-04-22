import { Text, View } from "react-native";

export const FuncionParametrosOpcionales = () => {
  const describirProducto = (
    nombre: string,
    precio?: number,
    categoria?: string
  ) => {
    let mensaje = `Producto: ${nombre}`;

    if (precio !== undefined) {
      mensaje += ` — Precio: $${precio.toFixed(2)}`;
    }

    if (categoria !== undefined) {
      mensaje += ` — Categoría: ${categoria}`;
    }

    return mensaje;
  };

  return (
    <View style={{ marginTop: 20, gap: 10 }}>
      <View style={{ marginLeft: 10, gap: 10 }}>
        <Text style={{ fontWeight: "700" }}>
          Ejercicio 8. Función con parámetros opcionales
        </Text>
        <Text>
          Crear una función que reciba el nombre del producto y opcionalmente su
          precio y categoría.
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#e0e0e0",
          margin: 8,
          borderRadius: 8,
          padding: 10,
          gap: 5,
        }}
      >
        <Text style={{ fontWeight: "700", marginBottom: 5 }}>Resultado:</Text>

        <Text>• {describirProducto("Audífonos")}</Text>
        <Text>• {describirProducto("Audífonos", 45)}</Text>
        <Text>• {describirProducto("Audífonos", 45, "Electrónico")}</Text>
      </View>
    </View>
  );
};
