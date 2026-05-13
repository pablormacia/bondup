import { View, Text, Image, StyleSheet, ScrollView } from "react-native";

import MapView, { Marker } from "react-native-maps";

import { useLocalSearchParams } from "expo-router";

import { getPlanById, Plan } from "../../services/database";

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
        <Image source={{ uri: plan.image }} style={styles.image} />
      ) : null}

      <View style={styles.content}>
        <Text style={styles.title}>{plan.title}</Text>

        <Text style={styles.description}>{plan.description}</Text>

        <Text style={styles.location}>
          📍 {plan.locationText || "Sin ubicación"}
        </Text>

        {plan.latitude && plan.longitude ? (
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: plan.latitude,
              longitude: plan.longitude,
              latitudeDelta: 0.02,
              longitudeDelta: 0.02,
            }}
          >
            <Marker
              coordinate={{
                latitude: plan.latitude,
                longitude: plan.longitude,
              }}
            />
          </MapView>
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
  },

  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555",
    marginBottom: 20,
  },

  location: {
    marginBottom: 20,
    fontSize: 15,
    color: "#666",
  },

  map: {
    width: "100%",
    height: 250,
    borderRadius: 18,
  },
});
