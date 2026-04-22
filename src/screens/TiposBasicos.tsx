import { Pressable, StyleSheet, Text, View } from "react-native";

interface Props {
  text: string;
}

export const TiposBasicos = ({ text }: Props) => {
  // Constantes
  const nombre: string = "Anthony";
  const edad: number = 123;
  const donanteOrganos: boolean = true;

  // Arrgelos
  const poderes: string[] = ["Volar", "Hipervelocidad", "Fuerza", "Invisible"];

  return (
    <View style={{ marginTop: 80, alignItems: "center" }}>
      <Text style={{ fontSize: 19, fontWeight: "bold" }}>{text}</Text>
      <Text
        style={{
          fontSize: 19,
          color: "#adadad",
          borderBottomWidth: 1,
          borderBottomColor: "#adadad",
        }}
      >
        {nombre} {edad} {donanteOrganos}
      </Text>

      {poderes.map((item) => (
        <Pressable style={[styles.item]}>
          <Text>{item}</Text>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  item: {
    padding: 15,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: "#ec0d0d",
    backgroundColor: "#adadad",
    borderRadius: 5,
  },
});
