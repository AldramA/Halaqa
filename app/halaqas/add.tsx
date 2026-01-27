import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { Colors } from "../../constants/Colors";
import { useHalaqa } from "../../context/HalaqaContext";

export default function AddHalaqaScreen() {
  const { addNewHalaqa } = useHalaqa();
  const router = useRouter();

  const [name, setName] = useState("");
  const [level, setLevel] = useState("");
  const [description, setDescription] = useState("");

  const handleSave = () => {
    if (!name || !level) {
      Alert.alert("تنبيه", "يرجى إدخال اسم الحلقة والمستوى");
      return;
    }

    addNewHalaqa(name, level, description);
    router.back();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>اسم الحلقة *</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="مثال: فقه العبادات، شرح الأربعين النووية"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>المستوى / المنهج *</Text>
          <TextInput
            style={styles.input}
            value={level}
            onChangeText={setLevel}
            placeholder="مثال: المستوى الأول، كتاب الطهارة"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>وصف / ملاحظات</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="أيام الانعقاد، مكان الحلقة..."
            multiline
            numberOfLines={4}
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>حفظ الحلقة</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  form: {
    padding: 24,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: 10,
    textAlign: "right",
    lineHeight: 22,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    textAlign: "right",
    lineHeight: 22,
  },
  textArea: {
    height: 120,
    textAlignVertical: "top",
    paddingTop: 16,
  },
  saveButton: {
    backgroundColor: Colors.secondary,
    borderRadius: 14,
    padding: 20,
    alignItems: "center",
    marginTop: 32,
    elevation: 3,
    shadowColor: Colors.secondary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    lineHeight: 24,
  },
});
