import { Text, View } from "react-native";

export const ContadorEstadisticas = () => {
  const edades: number[] = [17, 23, 15, 30, 25, 19, 28, 16, 22, 35, 18, 29];

  const contarElementos = (arreglo: number[]): number => arreglo.length;

  const contarMayoresDeEdad = (edades: number[]): number =>
    edades.filter((edad) => edad >= 18).length;

  const contarMenoresDeEdad = (edades: number[]): number =>
    edades.filter((edad) => edad < 18).length;

  return (
    <View style={{ marginTop: 20, gap: 10 }}>
      <View style={{ marginLeft: 10, gap: 10 }}>
        <Text style={{ fontWeight: "700" }}>
          Ejercicio 9. Contador y estadísticas
        </Text>
        <Text>Estadísticas basadas en el arreglo de edades proporcionado.</Text>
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
        <Text>• Total usuarios: {contarElementos(edades)}</Text>
        <Text>• Mayores de edad: {contarMayoresDeEdad(edades)}</Text>
        <Text>• Menores de edad: {contarMenoresDeEdad(edades)}</Text>
      </View>
    </View>
  );
};
