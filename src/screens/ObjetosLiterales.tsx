import { View, Text, StyleSheet } from "react-native";

interface PersonaInterface {
  nombre: string;
  edad: number;
  direccion: DireccionInterface;
}

interface DireccionInterface {
  pais: string;
  casaNumero: number;
}

export const ObjetosLiterales = () => {
  const persona: PersonaInterface = {
    nombre: "Anthony",
    edad: 62,
    direccion: {
      pais: "Ecuador",
      casaNumero: 32,
    },
  };

  return (
    <View style={{ marginTop: 80, alignItems: "center" }}>
      <Text style={{ fontSize: 19, fontWeight: "bold" }}>
        Objetos Literales
      </Text>
      <Text style={{ textAlign: "center" }}>{JSON.stringify(persona)}</Text>

      <View style={styles.cloudContainer}>
        <View
          style={[styles.circle, { width: 60, height: 60, top: -20, left: 10 }]}
        />
        <View
          style={[styles.circle, { width: 80, height: 80, top: -40, left: 30 }]}
        />
        <View
          style={[styles.circle, { width: 60, height: 60, top: -20, left: 70 }]}
        />
        <View style={styles.base} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cloudContainer: {top: 100, width: 150, height: 60, position: 'relative' },
  circle: { position: 'absolute', backgroundColor: 'black', borderRadius: 50},
  base: { position: 'absolute', bottom: 0, width: 150, height: 40, backgroundColor: 'black', borderRadius: 20 }
});