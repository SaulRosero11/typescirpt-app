import { Text, View } from "react-native";

interface Product {
  price: number;
  discount: number;
}

export const Descuento = () => {
  const productList: Product[] = [
    {
      price: 80.0,
      discount: 10,
    },
    {
      price: 150.0,
      discount: 25,
    },
    {
      price: 45.0,
      discount: 5,
    },
  ];

  const calculateDiscount = (price: number, discount: number): string => {
    return (price - price * (discount / 100)).toFixed(2);
  };

  return (
    <View style={{ marginTop: 20, gap: 10 }}>
      <View style={{ marginLeft: 10, gap: 10 }}>
        <Text style={{ fontWeight: 700 }}>
          Ejercicio 1. Cálculo de descuento en una tienda
        </Text>
        <Text>
          Crear una función que reciba el precio original de un producto y el
          porcentaje de descuento a aplicar. La función debe retornar el precio
          final después del descuento.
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
        {productList.map((product) => (
          <Text>
            Precio original: ${product.price.toFixed(2)} — Precio final: $
            {calculateDiscount(product.price, product.discount)}
          </Text>
        ))}
      </View>
    </View>
  );
};
