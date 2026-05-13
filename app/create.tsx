import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ScrollView,
} from "react-native";

import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";

import { router } from "expo-router";

import MapView, { Marker } from "react-native-maps";

import { createPlan } from "../services/database";

import { colors } from "../theme/colors";

export default function CreatePlan() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [image, setImage] = useState("");

  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const [locationText, setLocationText] = useState("");

  async function handlePickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permiso requerido", "Necesitamos acceso a tus fotos");

      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  }

  async function handleGetLocation() {
    const permission = await Location.requestForegroundPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permiso requerido", "Necesitamos acceso a la ubicación");

      return;
    }

    const currentLocation = await Location.getCurrentPositionAsync();

    setLocation({
      latitude: currentLocation.coords.latitude,

      longitude: currentLocation.coords.longitude,
    });
  }

  function handleSavePlan() {
    if (!title.trim()) {
      Alert.alert("Error", "Ingresá un título");

      return;
    }

    createPlan({
      title,
      description,
      image,
      locationText: locationText,
      latitude: location?.latitude || 0,
      longitude: location?.longitude || 0,
    });

    router.back();
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Nuevo plan 🎉</Text>

      <TextInput
        placeholder="Título"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        placeholder="Descripción"
        style={[styles.input, styles.textArea]}
        multiline
        value={description}
        onChangeText={setDescription}
      />

      <TextInput
        placeholder="Lugar o dirección (opcional)"
        style={styles.input}
        value={locationText}
        onChangeText={setLocationText}
      />

      <View style={styles.optionalContainer}>
        <Text style={styles.sectionTitle}>Datos opcionales</Text>

        <View style={styles.optionalGrid}>
          <View style={styles.optionalItem}>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handlePickImage}
            >
              <Text style={styles.buttonText}>Foto</Text>
            </TouchableOpacity>

            {image ? (
              <Image source={{ uri: image }} style={styles.preview} />
            ) : null}
          </View>

          <View style={styles.optionalItem}>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handleGetLocation}
            >
              <Text style={styles.buttonText}>Ubicación</Text>
            </TouchableOpacity>

            {location ? (
              <MapView
                style={styles.preview}
                initialRegion={{
                  latitude: location.latitude,
                  longitude: location.longitude,
                  latitudeDelta: 0.02,
                  longitudeDelta: 0.02,
                }}
              >
                <Marker coordinate={location} />
              </MapView>
            ) : null}
          </View>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={[styles.button, styles.cancelButton]}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelButtonText}>Cancelar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.saveButton]}
          onPress={handleSavePlan}
        >
          <Text style={styles.buttonText}>Guardar plan</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#F5F5F5",
    flexGrow: 1,
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 20,
  },

  input: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    fontSize: 16,
  },

  textArea: {
    height: 120,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: colors.black,
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    flex: 1,
  },

  saveButton: {
    backgroundColor: colors.primary,
  },

  buttonText: {
    color: colors.white,
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },

  image: {
    width: "100%",
    height: 220,
    borderRadius: 16,
    marginBottom: 16,
  },

  previewMap: {
    width: "100%",
    height: 180,
    borderRadius: 16,
    marginBottom: 16,
  },
  optionalContainer: {
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 16,
    color: colors.black,
  },

  optionalGrid: {
    flexDirection: "row",
    gap: 12,
  },

  optionalItem: {
    flex: 1,
  },

  secondaryButton: {
    backgroundColor: colors.black,
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 12,
  },

  preview: {
    width: "100%",
    height: 140,
    borderRadius: 14,
  },
  actionsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  cancelButton: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  cancelButtonText: {
    color: colors.black,
    textAlign: "center",
    fontWeight: "600",
  },
});
