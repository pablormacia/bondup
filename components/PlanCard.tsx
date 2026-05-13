import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

// @ts-expect-error
import { Ionicons } from "@expo/vector-icons";

import { router } from "expo-router";

import { Plan } from "../services/database";

type Props = {
  plan: Plan;
  onDelete: (id: number) => void;
};

export default function PlanCard({ plan, onDelete }: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => router.push(`/plan/${plan.id}`)}
    >
      <View style={styles.card}>
        {plan.image ? (
          <Image source={{ uri: plan.image }} style={styles.cardImage} />
        ) : null}

        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{plan.title}</Text>

          <Text style={styles.cardDescription}>{plan.description}</Text>

          <Text style={styles.location}>
            📍 {plan.locationText || "Sin ubicación"}
          </Text>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => onDelete(plan.id)}
          >
            <Ionicons name="trash-outline" size={22} color="#FF3B30" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 14,
    
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,

    elevation: 2,
  },

  cardImage: {
    width: "100%",
    height: 180,
  },

  cardContent: {
    padding: 16,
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

  location: {
    marginTop: 10,
    color: "#666",
    fontSize: 14,
  },

  deleteButton: {
    alignSelf: "flex-end",
    marginTop: 12,
  },
});
