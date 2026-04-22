import { StatusBar } from "expo-status-bar";
import { Text, View, StyleSheet } from "react-native";
import { TiposBasicos } from "./src/screens/TiposBasicos";
import { ObjetosLiterales } from "./src/screens/ObjetosLiterales";
import { Funciones } from "./src/screens/Funciones";
import { Ejercicios } from "./src/screens/Ejercicios";

const App = () => {
  return (
    <>
      {/* <TiposBasicos text={"TIPOS BÁSICOS"} /> */}
      {/* <ObjetosLiterales />
      <Funciones /> */}
      <Ejercicios />
    </>
  );
};

export default App;
