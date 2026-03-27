import { View, Text, Button } from 'react-native';
import { Link } from 'expo-router';
import { produtos } from '../data/produtos';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export default function Home() {
  const { total } = useContext(CartContext);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Lista de Produtos</Text>

      {produtos.map((p) => (
        <View key={p.id} style={{ marginVertical: 10 }}>
          <Text>{p.name} - R$ {p.preco}</Text>
          <Link href={`/produto/${p.id}`} asChild>
            <Button title="Ver detalhes" />
          </Link>
        </View>
      ))}

      <Text style={{ marginTop: 20 }}>Total do Carrinho: R$ {total}</Text>
    </View>
  );
}
