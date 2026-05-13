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

// @ts-expect-error
import Ionicons from "@expo/vector-icons/Ionicons";

import PlanCard from "../components/PlanCard";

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
          <PlanCard plan={item} onDelete={handleDelete} />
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
  deleteButton: {
    alignSelf: "flex-end",
    marginTop: 12,
  },
  location: {
    marginTop: 10,
    color: "#666",
    fontSize: 14,
  },
});
