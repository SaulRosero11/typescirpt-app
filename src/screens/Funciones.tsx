import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export const Funciones = () => {
  const [count, setCount] = useState(0);

  const sumar = () => {
    setCount(count + 1);
  };

  const restar = () => {
    setCount(count - 1);
  };

  return (
    <View style={{ marginTop: 200, alignItems: "center" }}>
      <Text
        style={{
          paddingBlock: 20,
          paddingInline: 100,
          borderRadius: 8,
          backgroundColor: "#ADADAD",
        }}
      >
        {count}
      </Text>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <View>
          <TouchableOpacity
            onPress={() => sumar()}
            style={{
              marginTop: 20,
              paddingVertical: 10,
              paddingHorizontal: 50,
              borderRadius: 9,
              width: 150,
              alignItems: "center",
              backgroundColor: "green",
            }}
          >
            <Text style={{ color: "white" }}>+1</Text>
          </TouchableOpacity>
        </View>
        <View>
          <TouchableOpacity
            onPress={() => restar()}
            style={{
              marginTop: 20,
              paddingVertical: 10,
              paddingHorizontal: 50,
              borderRadius: 9,
              width: 150,
              alignItems: "center",
              backgroundColor: "red",
            }}
          >
            <Text style={{ color: "white" }}>-1</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => setCount(0)}
        style={{
          marginBlockStart: 20,
          paddingBlock: 10,
          paddingInline: 100,
          backgroundColor: "orange",
          borderRadius: 9,
        }}
      >
        <Text style={{ color: "white" }}>reset</Text>
      </TouchableOpacity>
    </View>
  );
};
