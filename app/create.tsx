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

import DateTimePicker from "@react-native-community/datetimepicker";

import { router } from "expo-router";

import { createPlan } from "../services/database";

import { colors } from "../theme/colors";

export default function CreatePlan() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [locationText, setLocationText] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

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

  function handleSavePlan() {
    if (!title.trim()) {
      Alert.alert("Error", "Ingresá un título");

      return;
    }

    createPlan({
      title,
      description,
      image,
      locationText,
      date: date ? date.toISOString() : null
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
        placeholder="Lugar"
        style={styles.input}
        value={locationText}
        onChangeText={setLocationText}
      />

      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={styles.dateButtonText}>
          {date ? `📅 ${date.toLocaleDateString()}` : "Seleccionar fecha"}
        </Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={date || new Date()}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);

            if (selectedDate) {
              setDate(selectedDate);
            }
          }}
        />
      )}

        <View style={styles.optionalItem}>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handlePickImage}
          >
            <Text style={styles.buttonText}>Seleccionar foto</Text>
          </TouchableOpacity>

          {image ? (
            <Image source={{ uri: image }} style={styles.preview} />
          ) : null}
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

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 16,
    color: colors.black,
  },

  optionalItem: {
    width: "100%",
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
    height: 180,
    borderRadius: 16,
  },

  actionsContainer: {
    flexDirection: "row",
    gap: 12,
    marginTop: 12,
  },

  button: {
    padding: 16,
    borderRadius: 14,
    flex: 1,
  },

  saveButton: {
    backgroundColor: colors.primary,
  },

  cancelButton: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.secondary,
  },

  buttonText: {
    color: colors.white,
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },

  cancelButtonText: {
    color: colors.black,
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },
  dateButton: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
  },

  dateButtonText: {
    fontSize: 16,
    color: colors.black,
    fontWeight: "500",
  },
});
