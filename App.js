import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  ActivityIndicator
} from "react-native";
import { Provider as PaperProvider, Card, Button } from "react-native-paper";

const PASSEIOS = [
  {
    id: "1",
    titulo: "Parque das Mangabeiras",
    categoria: "Natureza",
    duracao: "2h",
    preco: 0,
    imagem: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  {
    id: "2",
    titulo: "Praca da Liberdade",
    categoria: "Cultura",
    duracao: "2h",
    preco: 15,
    imagem: "https://images.unsplash.com/photo-1544986581-efac024faf62"
  },
  {
    id: "3",
    titulo: "Cafe Mineiro",
    categoria: "Gastronomia",
    duracao: "1h",
    preco: 25,
    imagem: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
  }
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [orcamento, setOrcamento] = useState(20);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Carregando...</Text>
      </View>
    );
  }

  const filtrados = PASSEIOS.filter(function (p) {
    return p.preco <= orcamento;
  });

  return (
    <PaperProvider>
      <View style={styles.container}>
        <Text style={styles.title}>Microviagens</Text>
        <Text style={styles.subtitle}>Belo Horizonte - MG</Text>

        <View style={styles.buttons}>
          <Button onPress={() => setOrcamento(0)}>Gratis</Button>
          <Button onPress={() => setOrcamento(20)}>Ate 20</Button>
          <Button onPress={() => setOrcamento(50)}>Ate 50</Button>
        </View>

        <FlatList
          data={filtrados}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <Image source={{ uri: item.imagem }} style={styles.image} />
              <Card.Content>
                <Text style={styles.cardTitle}>{item.titulo}</Text>
                <Text>{item.categoria} - {item.duracao}</Text>
                <Text>
                  {item.preco === 0 ? "Gratis" : "R$ " + item.preco}
                </Text>
              </Card.Content>
            </Card>
          )}
        />
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#eeeeee"
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  title: {
    fontSize: 24,
    fontWeight: "bold"
  },
  subtitle: {
    marginBottom: 12
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12
  },
  card: {
    marginBottom: 12
  },
  image: {
    height: 140,
    width: "100%"
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold"
  }
});
