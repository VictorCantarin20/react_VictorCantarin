import { View, Text, Button, TextInput } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { produtos } from '../../data/produtos';
import { useContext, useRef } from 'react';
import { CartContext } from '../../context/CartContext';

export default function ProdutoDetalhe() {
  const { id } = useLocalSearchParams();
  const { addToCart } = useContext(CartContext);

  const inputRef = useRef<any>(null);

  const produto = produtos.find((p) => p.id === id);

  if (!produto) {
    return <Text>Produto não encontrado</Text>;
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>{produto.name}</Text>
      <Text>Preço: R$ {produto.preco}</Text>

      <TextInput
        ref={inputRef}
        placeholder="Observação"
        style={{ borderWidth: 1, marginVertical: 10 }}
      />

      <Button
        title="Adicionar ao carrinho"
        onPress={() => {
          addToCart(produto);
          inputRef.current?.focus();
        }}
      />
    </View>
  );
}
