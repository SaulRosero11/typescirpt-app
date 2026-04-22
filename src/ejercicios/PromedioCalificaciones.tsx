import { Text, View } from "react-native";

interface Estudiante {
  nombre: string;
  edad: number;
  calificacion: number;
}

export const PromedioCalificaciones = () => {
  const estudiantes: Estudiante[] = [
    { nombre: "Carlos", edad: 20, calificacion: 9 },
    { nombre: "María", edad: 19, calificacion: 7 },
    { nombre: "Luis", edad: 21, calificacion: 8 },
    { nombre: "Ana", edad: 18, calificacion: 10 },
    { nombre: "Pedro", edad: 22, calificacion: 6 },
  ];

  const calcularPromedio = (lista: Estudiante[]) => {
    if (lista.length === 0) return 0;

    const suma = lista.reduce(
      (acumulador, est) => acumulador + est.calificacion,
      0
    );

    return suma / lista.length;
  };

  return (
    <View style={{ marginTop: 20, gap: 10 }}>
      <View style={{ marginLeft: 10, gap: 10 }}>
        <Text style={{ fontWeight: 700 }}>
          Ejercicio 4. Promedio de calificaciones de estudiantes
        </Text>
        <Text>
          Crear un arreglo de objetos llamado estudiantes con las propiedades:
          nombre (string), edad (number) y calificacion (number). const Escriba
          una función calcularPromedio que reciba el arreglo y retorne el
          promedio de las calificaciones. Luego imprima el resultado indicando
          si el grupo aprobó (promedio mayor o igual a 7) o necesita refuerzo.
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
        <Text>Promedio del Grupo: {calcularPromedio(estudiantes)}</Text>
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
          }}
        >
          <Text>Estado: </Text>
          <Text
            style={{
              fontWeight: "700",
              padding: 5,
              paddingInline: 10,
              textAlign: "center",
              color: "#fff",
              borderRadius: 10,
              overflow: "hidden",
              backgroundColor:
                calcularPromedio(estudiantes) >= 7 ? "#28a745" : "#dc3545",
            }}
          >
            {calcularPromedio(estudiantes) >= 7 ? "Aprobó" : "No Aprobó"}
          </Text>
        </View>
      </View>
    </View>
  );
};
