import { Text, View } from "react-native";

export const Promedio = () => {
  const notas: number[] = [8, 7, 9, 6, 10, 8, 7, 9, 5, 8];

  const sumarNotas = (notas: number[]) => {
    let suma = 0;

    notas.forEach((nota) => (suma += nota));

    return suma;
  };

  const promedioNotas = (notas: number[]) => {
    const suma: number = sumarNotas(notas);

    return suma / notas.length;
  };

  return (
    <View style={{ marginTop: 20, gap: 10 }}>
      <View style={{ marginLeft: 10, gap: 10 }}>
        <Text style={{ fontWeight: 700 }}>
          Ejercicio 2. Suma y promedio de un arreglo de notas
        </Text>
        <Text>
          Dado el siguiente arreglo de calificaciones: const notas = [8, 7, 9,
          6, 10, 8, 7, 9, 5, 8]; Desarrolle dos funciones: • sumarNotas(notas:
          number[]): number — retorna la suma total de todas las calificaciones.
          • promedioNotas(notas: number[]): number — retorna el promedio
          redondeado a dos decimales. Imprima ambos resultados en consola con un
          mensaje descriptivo.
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
        <Text>Arreglo: [{notas.join(",")}]</Text>
        <Text>Suma: {sumarNotas(notas)}</Text>
        <Text>Promedio: {promedioNotas(notas)}</Text>
      </View>
    </View>
  );
};
