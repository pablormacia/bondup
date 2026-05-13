import { useCallback, useState } from "react";

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  Image,
  StyleSheet,
} from "react-native";

import { router, useFocusEffect } from "expo-router";

import { getPlans, deletePlan, initDatabase } from "../services/database";

export default function Home() {
  const [plans, setPlans] = useState<any[]>([]);

  function handleDelete(id: number) {
    Alert.alert("Eliminar plan", "¿Querés eliminar este plan?", [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => {
          deletePlan(id);
          loadPlans();
        },
      },
    ]);
  }

  function loadPlans() {
    const data = getPlans();
    setPlans(data);
  }

  useFocusEffect(
    useCallback(() => {
      initDatabase();
      loadPlans();
    }, []),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BondUp 🚀</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/create")}
      >
        <Text style={styles.buttonText}>Crear plan</Text>
      </TouchableOpacity>

      <FlatList
        data={plans}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => router.push(`/plan/${item.id}`)}
          >
            <View style={styles.card}>
              {item.image ? (
                <Image source={{ uri: item.image }} style={styles.cardImage} />
              ) : null}

              <Text style={styles.cardTitle}>{item.title}</Text>

              <Text style={styles.cardDescription}>{item.description}</Text>

              {item.latitude ? (
                <Text style={styles.location}>
                  📍 {Number(item.latitude).toFixed(4)}
                  {" - "}
                  {Number(item.longitude).toFixed(4)}
                </Text>
              ) : null}

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(item.id)}
              >
                <Text style={styles.deleteButtonText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#111",
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
  },

  buttonText: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },

  cardDescription: {
    color: "#666",
    lineHeight: 22,
  },
  deleteButton: {
    marginTop: 14,
    backgroundColor: "#FF3B30",
    padding: 12,
    borderRadius: 12,
  },

  deleteButtonText: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "600",
  },
  cardImage: {
    width: "100%",
    height: 180,
    borderRadius: 14,
    marginBottom: 14,
  },

  location: {
    marginTop: 10,
    color: "#666",
    fontSize: 14,
  },
});
