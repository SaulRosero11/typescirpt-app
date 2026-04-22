import { ScrollView, Text, View } from "react-native";
import { Descuento } from "../ejercicios/Descuento";
import { Promedio } from "../ejercicios/Promedio";
import { TransfomracionPrecios } from "../ejercicios/TransfomracionPrecios";
import { PromedioCalificaciones } from "../ejercicios/PromedioCalificaciones";
import { FiltradoProductos } from "../ejercicios/FiltradoProductos";
import { BusquedaProducto } from "../ejercicios/BusquedaProducto";
import { TipadoObjetos } from "../ejercicios/TipadoObjetos";
import { FuncionParametrosOpcionales } from "../ejercicios/FuncionParametrosOpcionales";
import { ContadorEstadisticas } from "../ejercicios/ContadorEstadisticas";
import { OrdenamientoProductos } from "../ejercicios/OrdenamientoProductos";

export const Ejercicios = () => {
  return (
    <View style={{ flex: 1 }}>
      <View style={{ marginTop: 60, alignItems: "center" }}>
        <Text style={{ fontSize: 20, fontWeight: 700 }}>Actividad 1</Text>
        <View style={{ borderTopWidth: 1, width: 500, marginTop: 8 }}></View>
        <Text
          style={{
            fontSize: 13,
            marginTop: 8,
            color: "#fff",
            paddingVertical: 5,
            backgroundColor: "#9d34f2",
            paddingInline: 20,
            borderRadius: 20,
          }}
        >
          Ejercicios Typescript
        </Text>
      </View>
      <ScrollView
        contentContainerStyle={{ margin: 5, gap: 10, paddingBottom: 200 }}
      >
        <Descuento />
        <Promedio />
        <TransfomracionPrecios />
        <PromedioCalificaciones />
        <FiltradoProductos />
        <BusquedaProducto />
        <TipadoObjetos />
        <FuncionParametrosOpcionales />
        <ContadorEstadisticas />
        <OrdenamientoProductos />
      </ScrollView>
    </View>
  );
};
