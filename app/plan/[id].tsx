import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
} from "react-native";

import { useLocalSearchParams } from "expo-router";

import { getPlanById } from "../../services/database";

import { colors } from "../../theme/colors";

export default function PlanDetails() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const plan = getPlanById(Number(id));

  if (!plan) {
    return (
      <View style={styles.center}>
        <Text>Plan no encontrado</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {plan.image ? (
        <Image
          source={{ uri: plan.image }}
          style={styles.image}
        />
      ) : null}

      <View style={styles.content}>
        <Text style={styles.title}>
          {plan.title}
        </Text>

        {plan.date ? (
          <Text style={styles.date}>
            📅{" "}
            {new Date(plan.date).toLocaleDateString()}{" "}
            •{" "}
            {new Date(plan.date).toLocaleTimeString(
              [],
              {
                hour: "2-digit",
                minute: "2-digit",
              }
            )}
          </Text>
        ) : null}

        {plan.locationText ? (
          <Text style={styles.location}>
            📍 {plan.locationText}
          </Text>
        ) : null}

        {plan.description ? (
          <Text style={styles.description}>
            {plan.description}
          </Text>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "100%",
    height: 260,
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 12,
    color: colors.black,
  },

  date: {
    fontSize: 15,
    color: colors.primary,
    marginBottom: 14,
    fontWeight: "600",
  },

  location: {
    fontSize: 15,
    color: "#666",
    marginBottom: 20,
  },

  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555",
  },
});